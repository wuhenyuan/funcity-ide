import { Entity } from '../../core/entity';
import { setClassName } from '../../core/classDB';
import { resourceLoader } from '../../core/resource/resourceLoader';
import { getClassnameByType } from '../../utils/index';
import {
  Mesh,
  Group,
  SphereGeometry,
  Texture,
  RepeatWrapping,
  MeshLambertMaterial,
  Vector3
} from 'three';
import { TextureRes } from '../../core/resource/definitions/textureRes.js';
import { useLoadingTrackerService, LoadingTrackerService } from '../../core/plugins/loadingTracker';
import { sunDirFromDayOfYearAndBJ } from '../../utils/mathUtils';

type CloudOptions = {
  height: number; // km or m（沿用你原逻辑：<=10 就当 km）
  speed: number;
  direction: number; // deg
  opacity: number;

  urlA: string;
  urlB: string;

  blendDuration?: number; // default 10
  blendOffset?: number; // default 0 (seconds)

  // 新增：云的昼夜过渡宽度（建议 0.18~0.30，云比地表更柔）
  cloudDayTransition?: number; // default 0.22
};

export class EarthCloudLayer extends Entity {
  public jsonData!: any;

  mesh!: Mesh | Group;
  loadingTracker: LoadingTrackerService;

  texA!: Texture;
  texB!: Texture;

  private _t = 0;

  private _uMix: { value: number } | null = null;
  private _uMapB: { value: Texture | null } | null = null;

  // 新增：昼夜门控 uniform（对象空间）
  private _uSunDirObj: { value: Vector3 } | null = null;
  private _uCloudDayTransition: { value: number } | null = null;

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

    const { rightSideOptions } = jsonData as { rightSideOptions: CloudOptions };
    await this._addCloud(rightSideOptions);

    this.loadingTracker.reportProgress(this.jsonData.id, 100, 100);
  }

  /** --------------------------
   *  Getter / Setter
   *  ------------------------- */

  get height() {
    return (this.jsonData.rightSideOptions as CloudOptions).height;
  }
  set height(v: number) {
    if (v <= 10) v *= 1000;
    (this.jsonData.rightSideOptions as CloudOptions).height = v;
    if (this.mesh) {
      const geo = new SphereGeometry(v + 150000, 64, 64);
      (this.mesh as Mesh).geometry.dispose();
      (this.mesh as Mesh).geometry = geo;
    }
  }

  get speed() {
    return (this.jsonData.rightSideOptions as CloudOptions).speed;
  }
  set speed(v: number) {
    (this.jsonData.rightSideOptions as CloudOptions).speed = v;
  }

  get direction() {
    return (this.jsonData.rightSideOptions as CloudOptions).direction;
  }
  set direction(v: number) {
    (this.jsonData.rightSideOptions as CloudOptions).direction = v;
  }

  get opacity() {
    return (this.jsonData.rightSideOptions as CloudOptions).opacity;
  }
  set opacity(v: number) {
    (this.jsonData.rightSideOptions as CloudOptions).opacity = v;
    const m = this._mat();
    if (m && m.transparent) {
      m.opacity = v;
      m.needsUpdate = true;
    }
  }

  get urlA() {
    return (this.jsonData.rightSideOptions as CloudOptions).urlA;
  }
  set urlA(u: string) {
    (this.jsonData.rightSideOptions as CloudOptions).urlA = u;
    this._reloadTextureA(u);
  }

  get urlB() {
    return (this.jsonData.rightSideOptions as CloudOptions).urlB;
  }
  set urlB(u: string) {
    (this.jsonData.rightSideOptions as CloudOptions).urlB = u;
    this._reloadTextureB(u);
  }

  get blendDuration() {
    return (this.jsonData.rightSideOptions as CloudOptions).blendDuration ?? 2000;
  }
  set blendDuration(v: number) {
    (this.jsonData.rightSideOptions as CloudOptions).blendDuration = Math.max(0.1, v);
  }

  get blendOffset() {
    return (this.jsonData.rightSideOptions as CloudOptions).blendOffset ?? 0;
  }
  set blendOffset(v: number) {
    (this.jsonData.rightSideOptions as CloudOptions).blendOffset = v;
  }

  get cloudDayTransition() {
    return (this.jsonData.rightSideOptions as CloudOptions).cloudDayTransition ?? 0.22;
  }
  set cloudDayTransition(v: number) {
    const vv = Math.max(0.001, v);
    (this.jsonData.rightSideOptions as CloudOptions).cloudDayTransition = vv;
    if (this._uCloudDayTransition) this._uCloudDayTransition.value = vv;
  }

  /**
   * 外部调用：同步太阳方向（对象空间）
   * 你地表如果也是用 normalize(position) 做 N，就把同一个 uSunDirObj 传进来即可
   */
  setDayAndTime(dayOfYear, timeBJ) {
    const dir = sunDirFromDayOfYearAndBJ(dayOfYear, timeBJ).multiplyScalar(-1);
    if (this._uSunDirObj) this._uSunDirObj.value.copy(dir);
  }

  /** --------------------------
   *  初始化云层
   *  ------------------------- */
  private async _addCloud(opts: CloudOptions) {
    // 1) load 两张贴图（用 opts.urlA / opts.urlB）
    this.texA = await resourceLoader.load('/src/assets/texture/cloud.png', TextureRes).instance();
    this.texB = await resourceLoader.load('/src/assets/texture/cloud.jpg', TextureRes).instance();

    this._setupTex(this.texA);
    this._setupTex(this.texB);

    // 2) base material 用 map=A
    const material = new MeshLambertMaterial({
      map: this.texA,
      transparent: true,
      opacity: opts.opacity,
      depthWrite: false
    });

    // 3) 注入：两贴图混合 + 昼夜门控（夜晚 alpha=0）
    this._patchLambertForTwoMapsWithDayGate(material, this.texB, opts.cloudDayTransition ?? 0.22);

    // 4) geometry + mesh
    const h = opts.height <= 10 ? opts.height * 1000 : opts.height;
    const geometry = new SphereGeometry(h + 150000, 64, 64);
    const mesh = new Mesh(geometry, material);

    this.add(mesh);
    this.mesh = mesh;
  }

  private _setupTex(tex: Texture) {
    tex.wrapS = RepeatWrapping;
    tex.wrapT = RepeatWrapping;
    tex.needsUpdate = true;
  }

  private _mat(): MeshLambertMaterial | null {
    if (!this.mesh) return null;
    const m = (this.mesh as Mesh).material;
    return m as any as MeshLambertMaterial;
  }

  /**
   * 在 Lambert 里混合两张贴图，并且在 fragment 里用 dayW 门控 alpha：
   * - N = normalize(position)（对象空间球面法线方向）
   * - L = uSunDirObj（对象空间太阳方向）
   * - dayW = smoothstep(-transition, transition, dot(N,L))
   * - texelColor.a *= dayW  => 夜晚完全透明
   */
  private _patchLambertForTwoMapsWithDayGate(
    mat: MeshLambertMaterial,
    mapB: Texture,
    cloudDayTransition: number
  ) {
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uMapB = { value: mapB };
      shader.uniforms.uMix = { value: 0.0 };

      // ✅ 对象空间太阳方向（要从外部 setSunDirObj 同步进来）
      shader.uniforms.uSunDirObj = { value: new Vector3(1, 0, 0) };
      shader.uniforms.uCloudDayTransition = { value: cloudDayTransition };

      this._uMapB = shader.uniforms.uMapB;
      this._uMix = shader.uniforms.uMix;
      this._uSunDirObj = shader.uniforms.uSunDirObj;
      this._uCloudDayTransition = shader.uniforms.uCloudDayTransition;

      // ============ 1) Vertex: 注入 varying vObjNormal ============
      shader.vertexShader = shader.vertexShader.replace(
        '#include <common>',
        `
#include <common>
varying vec3 vObjNormal;
`
      );

      // begin_vertex 一定存在，放这里最稳
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
#include <begin_vertex>
// 对球体：position 方向就是法线方向（对象空间）
vObjNormal = normalize(position);
`
      );

      // ============ 2) Fragment: 声明 varying + uniforms ============
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <map_pars_fragment>',
        `
#include <map_pars_fragment>
uniform sampler2D uMapB;
uniform float uMix;

uniform vec3 uSunDirObj;
uniform float uCloudDayTransition;

varying vec3 vObjNormal;
`
      );

      // ============ 3) 替换 map_fragment：混合两贴图 + alpha 昼夜门控 ============
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
#ifdef USE_MAP
  vec4 texA = texture2D(map, vMapUv);
  vec4 texB = texture2D(uMapB, vMapUv);

  // 你原本的语义：alpha 用 R（如果你云图确实是灰度密度图，这样OK）
  vec4 acolor = vec4(texA.rgb, texA.r);
  vec4 bcolor = vec4(texB.rgb, texB.r);

  vec4 texelColor = mix(acolor, bcolor, clamp(uMix, 0.0, 1.0));

  // ✅ 昼夜门控（对象空间）
  vec3 N = normalize(vObjNormal);
  vec3 L = normalize(uSunDirObj);
  float ndl = dot(L, N);
  float dayW = smoothstep(-uCloudDayTransition, uCloudDayTransition, ndl);

  // 夜晚云完全不可见
  texelColor.a *= dayW;

  diffuseColor *= texelColor;
#endif
`
      );
    };

    mat.needsUpdate = true;
  }

  /** 重新加载贴图 A（map） */
  private async _reloadTextureA(url: string) {
    const mat = this._mat();
    if (!mat) return;

    const newTex = await resourceLoader.load(url, TextureRes).instance();
    this._setupTex(newTex);

    if (mat.map) mat.map.dispose();
    mat.map = newTex;
    this.texA = newTex;

    mat.needsUpdate = true;
  }

  /** 重新加载贴图 B（uniform uMapB） */
  private async _reloadTextureB(url: string) {
    const mat = this._mat();
    if (!mat) return;

    const newTex = await resourceLoader.load(url, TextureRes).instance();
    this._setupTex(newTex);

    if (this.texB) this.texB.dispose();
    this.texB = newTex;

    if (this._uMapB) this._uMapB.value = newTex;

    mat.needsUpdate = true;
  }

  onStart() {}

  /** --------------------------
   *  云层偏移动画 + 两贴图交叉缓动
   *  ------------------------- */
  onTick(deltaTime: number) {
    const mat = this._mat();
    const mesh = this.mesh as Mesh;
    if (!mesh || !mat || !mat.map) return;

    // 1) 两张贴图都滚动 offset（保持形态一致）
    const dirDeg = (this.jsonData.rightSideOptions as CloudOptions).direction;
    const directionRad = (dirDeg * Math.PI) / 180;

    const k = 0.0000002 * this.speed * deltaTime;
    const offsetX = Math.cos(directionRad) * k;
    const offsetY = Math.sin(directionRad) * k;

    mat.map.offset.x += offsetX;
    mat.map.offset.y += offsetY;

    if (this.texB) {
      this.texB.offset.x += offsetX;
      this.texB.offset.y += offsetY;
    }

    // 2) 交叉淡入淡出（0→1→0），并且 smoothstep 缓动
    this._t += deltaTime;

    const duration = Math.max(0.1, this.blendDuration);
    const t = (this._t + this.blendOffset) / duration;

    const tri = 1.0 - Math.abs((t % 2.0) - 1.0); // [0,1]
    const mix = tri * tri * (3.0 - 2.0 * tri);

    if (this._uMix) this._uMix.value = mix;
  }

  onDispose() {
    if (this.mesh) this.remove(this.mesh);

    const mat = this._mat();
    if (mat?.map) mat.map.dispose();
    if (this.texB) this.texB.dispose();
  }

  onSave() {}
}
