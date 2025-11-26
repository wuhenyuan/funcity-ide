import { Entity } from '../../core/entity';
import { setClassName } from '../../core/classDB';
import { resourceLoader } from '../../core/resource/resourceLoader';
import { getClassnameByType } from '../../utils/index';
import {
  Mesh,
  Group,
  BufferGeometry,
  Texture,
  Float32BufferAttribute,
  RepeatWrapping,
  Vector2,
  Vector3,
  Color
} from 'three';
import { JsonRes } from '../../core/resource/definitions/builtinResources';
import { EncryptedGeoJsonRes } from '../../core/resource/definitions/encryptedGeoJsonRes';
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils.js';
// import * as maptalks from 'maptalks-gl';
import * as meshline from '../components/LineComponent/meshline/main';
import { TextureRes } from '../../core/resource/definitions/textureRes.js';
import { GeoUtil } from '../components/LineComponent/lineUtils/GeoUtil';
import { useLoadingTrackerService, LoadingTrackerService } from '../../core/plugins/loadingTracker';

export class EarthLineLayer extends Entity {
  public jsonData!: any;
  texture: Texture;
  mesh: Mesh | Group;
  jsonRes?: any;
  geoutil: GeoUtil;
  loadingTracker: LoadingTrackerService;

  // ======== 这里自动绑定配置项的内部存储 ========
  private _lineWidth = 4;
  private _color = '#0fffff';
  private _speed = 0.4;
  private _opacity = 1;
  private _fill = '';
  private _height = 200;

  constructor() {
    super();
    this.geoutil = new GeoUtil();
    this.loadingTracker = useLoadingTrackerService();
  }

  /** ========== GET / SET 区域（这里是你要的核心） ========== */

  get lineWidth() {
    return this._lineWidth;
  }
  set lineWidth(v: number) {
    this._lineWidth = v;
    if (this.mesh) {
      this.mesh.material.uniforms.lineWidth.value = v;
    }
  }

  get color() {
    return this._color;
  }
  set color(v: string) {
    this._color = v;
    const setcolor = new Color(v);
    if (this.mesh) {
      this.mesh.material.uniforms.color.value.set(setcolor);
    }
  }

  get speed() {
    return this._speed;
  }
  set speed(v: number) {
    this._speed = v;
  }

  get opacity() {
    return this._opacity;
  }
  set opacity(v: number) {
    this._opacity = v;
    if (this.mesh) {
      this.mesh.material.opacity = v;
      this.mesh.material.transparent = v < 1;
    }
  }

  get fill() {
    return this._fill;
  }
  set fill(v: string) {
    this._fill = v;
    this.updateTexture(v);
  }

  get height() {
    return this._height;
  }
  set height(v: number) {
    this._height = v;

    // 运行时更新几何
    if (this.mesh && this.mesh.geometry) {
      const geom = this.mesh.geometry as BufferGeometry;
      const posAttr = geom.getAttribute('position');
      if (!posAttr) return;

      const radius = 150000 + this._height;
      const tmp = new Vector3();

      for (let i = 0; i < posAttr.count; i++) {
        tmp.fromBufferAttribute(posAttr, i);
        tmp.normalize().multiplyScalar(radius);
        posAttr.setXYZ(i, tmp.x, tmp.y, tmp.z);
      }

      posAttr.needsUpdate = true;
      geom.computeBoundingSphere();
    }
  }

  /** ========== 自动应用配置到材质 ========== */
  private applyOptionsToMaterial(mat: any) {
    mat.uniforms.lineWidth.value = this._lineWidth;
    mat.uniforms.color.value.set(this._color);
    mat.opacity = this._opacity;
    mat.transparent = this._opacity < 1;
  }

  /** ========== 更新贴图 ========== */
  private async updateTexture(url: string) {
    if (!this.mesh) return;
    if (!url) {
      this.mesh.material.map = null;
      return;
    }
    const tex = await resourceLoader.load(url, TextureRes).instance();
    tex.wrapS = tex.wrapT = RepeatWrapping;
    tex.anisotropy = 16;

    this.mesh.material.map = tex;
    this.mesh.material.useMap = true;
    this.mesh.material.needsUpdate = true;
  }

  /** ========== 初始化 ========== */
  static {
    setClassName(this, getClassnameByType('earthLayer', 'line'));
  }

  onInit(jsonData: any) {
    this.jsonData = jsonData;
    this.loadingTracker.reportProgress(this.jsonData.id, 10, 100);
    const { rightSideOptions } = jsonData;

    // 从 rightSideOptions 初始化属性
    this._lineWidth = rightSideOptions.lineWidth ?? this._lineWidth;
    this._color = rightSideOptions.color ?? this._color;
    this._speed = rightSideOptions.speed ?? this._speed;
    this._fill = rightSideOptions.fill ?? this._fill;
    this._opacity = rightSideOptions.opacity ?? this._opacity;
    this._height = rightSideOptions.height ?? this._height;

    this._addLine(rightSideOptions);
  }

  /** --------------------------
   *  构建线
   *  ------------------------- */
  private async _addLine(rightSideOptions: any) {
    const url = rightSideOptions.url?.trim();
    const sourceType = url?.toLowerCase().endsWith('.ftg') ? 'minio' : 'origin';
    const ResourceCtor = sourceType === 'minio' ? EncryptedGeoJsonRes : JsonRes;
    const encRes = resourceLoader.load(url, ResourceCtor);
    this.jsonRes = encRes;
    const geojson = await this.jsonRes.instance();

    const meshes: any = [];
    geojson.features.forEach((elem: any) => {
      const { coordinates } = elem.geometry;
      coordinates.forEach((multiPolygon: any) => {
        multiPolygon.forEach((polygon: any) => {
          const positions = [];
          const percent = [];
          const linGeometry = new BufferGeometry();

          for (let i = 0; i < polygon.length; i++) {
            const pos = this.degreeToEArth([polygon[i][0], polygon[i][1]], this._height);
            positions.push(pos.x, pos.y, pos.z);
            percent.push(i / polygon.length);
          }

          linGeometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
          linGeometry.setAttribute('percent', new Float32BufferAttribute(percent, 1));

          const meshLine = new meshline.MeshLine();
          meshLine.setGeometry(linGeometry);
          meshes.push(meshLine);
        });
      });
    });

    const bufferGeometry = BufferGeometryUtils.mergeGeometries(meshes.map((g: any) => g.geometry));

    // 创建材质
    const material = await this.getNormalMaterial(rightSideOptions);

    // 应用配置（关键）
    this.applyOptionsToMaterial(material);

    const line = new Mesh(bufferGeometry, material);
    line.rotateX(Math.PI / 2);

    this.mesh = line;
    this.add(line);
    this.loadingTracker.reportProgress(this.jsonData.id, 100, 100);
  }

  async getNormalMaterial(rightSideOptions: any) {
    let texture = null;
    if (this._fill) {
      texture = await resourceLoader.load(this._fill, TextureRes).instance();
      texture.anisotropy = 16;
      texture.wrapS = RepeatWrapping;
      texture.wrapT = RepeatWrapping;
    }

    return new meshline.MeshLineMaterial({
      color: this._color,
      map: texture || undefined,
      useMap: !!texture,
      lineWidth: this._lineWidth,
      resolution: new Vector2(1920, 1080),
      sizeAttenuation: false,
      transparent: true,
      opacity: this._opacity
    });
  }

  degreeToEArth(degrees: any, height: number) {
    const earthDegree = [degrees[0], -degrees[1]];
    return this.geoutil.degreeToXYZ(earthDegree, 150000 + height);
  }

  onTick(delta: number) {
    if (this.mesh && this.mesh.material.uniforms.offset.value) {
      this.mesh.material.uniforms.offset.value.x += this._speed * delta * 0.005;
    }
  }

  onDispose() {
    this.remove(this.mesh);
  }

  onSave() {}
}
