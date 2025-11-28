import { Entity } from '../../core/entity';
import { setClassName } from '../../core/classDB';
import { resourceLoader } from '../../core/resource/resourceLoader';
import { getClassnameByType } from '../../utils/index';
import { Mesh, Group, SphereGeometry, Texture, RepeatWrapping, MeshLambertMaterial } from 'three';
import { TextureRes } from '../../core/resource/definitions/textureRes.js';
import { useLoadingTrackerService, LoadingTrackerService } from '../../core/plugins/loadingTracker';

export class EarthCloudLayer extends Entity {
  public jsonData!: any;
  texture: Texture;
  mesh: Mesh | Group;
  loadingTracker: LoadingTrackerService;

  constructor() {
    super();
    this.loadingTracker = useLoadingTrackerService();
  }

  static {
    setClassName(this, getClassnameByType('earthLayer', 'cloud'));
  }

  async onInit(jsonData: any) {
    this.jsonData = jsonData;
    this.loadingTracker.reportProgress(this.jsonData.id, 10, 100);

    const { rightSideOptions } = jsonData;
    await this._addCloud(rightSideOptions);
  }

  /** --------------------------
   *  Getter / Setter
   *  ------------------------- */

  // 1. 高度 height
  get height() {
    return this.jsonData.rightSideOptions.height;
  }

  set height(v: number) {
    if (v <= 10)  v *= 1000;
    this.jsonData.rightSideOptions.height = v;
    if (this.mesh) {
      const geo = new SphereGeometry(v + 150000, 64, 64);
      this.mesh.geometry.dispose();
      this.mesh.geometry = geo;
    }
  }

  // 2. 云移动速度 speed
  get speed() {
    return this.jsonData.rightSideOptions.speed;
  }

  set speed(v: number) {
    this.jsonData.rightSideOptions.speed = v;
  }

  // 3. 云移动方向 direction
  get direction() {
    return this.jsonData.rightSideOptions.direction;
  }

  set direction(v: number) {
    this.jsonData.rightSideOptions.direction = v;
  }

  get opacity() {
    return this.jsonData.rightSideOptions.opacity;
  }

  set opacity(v: number) {
    this.jsonData.rightSideOptions.opacity = v;
    if (this.mesh && (this.mesh.material as MeshLambertMaterial).transparent) {
      (this.mesh.material as MeshLambertMaterial).opacity = v;
      (this.mesh.material as MeshLambertMaterial).needsUpdate = true;
    }
  }

  // 4. 贴图 url（重新加载）
  get url() {
    return this.jsonData.rightSideOptions.url;
  }

  set url(newUrl: string) {
    this.jsonData.rightSideOptions.url = newUrl;
    this._reloadTexture(newUrl);
  }

  /** 重新加载纹理 */
  private async _reloadTexture(url: string) {
    if (!this.mesh) return;

    const newTex = await resourceLoader.load(url, TextureRes).instance();
    newTex.wrapS = RepeatWrapping;
    newTex.wrapT = RepeatWrapping;

    const mat = this.mesh.material as MeshLambertMaterial;
    if (mat.map) mat.map.dispose();
    mat.map = newTex;

    this.texture = newTex;
  }

  /** --------------------------
   *  初始化云层
   *  ------------------------- */
  private async _addCloud(rightSideOptions: any) {
    this.texture = await resourceLoader.load(rightSideOptions.url, TextureRes).instance();
    this.texture.wrapS = RepeatWrapping;
    this.texture.wrapT = RepeatWrapping;

    const material = new MeshLambertMaterial({
      map: this.texture,
      transparent: true,
      opacity: rightSideOptions.opacity,
      depthWrite: false
    });

    material.formerOpacity = rightSideOptions.opacity;

    const geometry = new SphereGeometry(rightSideOptions.height * 1000 + 150000, 64, 64);
    const mesh = new Mesh(geometry, material);

    this.add(mesh);
    this.mesh = mesh;
    this.loadingTracker.reportProgress(this.jsonData.id, 100, 100);
  }

  onStart() {
  }

  /** --------------------------
   *  云层偏移动画
   *  ------------------------- */
  onTick(deltaTime: number) {
    if (this.mesh && this.mesh.material.map) {
      const directionRad = (this.jsonData.rightSideOptions.direction * Math.PI) / 180;
      const offsetX = Math.cos(directionRad) * 0.00002 * this.speed * deltaTime;
      const offsetY = Math.sin(directionRad) * 0.00002 * this.speed * deltaTime;

      this.mesh.material.map.offset.x += offsetX;
      this.mesh.material.map.offset.y += offsetY;
    }
  }

  onDispose() {
    this.remove(this.mesh);
  }

  onSave() {
  }
}
