import { Entity } from '../../../core/entity';
import { setClassName } from '../../../core/classDB';
import { getClassnameByType } from '../../../utils/index';
import {
  AdditiveBlending,
  BackSide,
  DoubleSide,
  Camera,
  Color,
  Mesh,
  ShaderMaterial,
  MeshLambertMaterial,
  SphereGeometry,
  Vector3
} from 'three';
import {
  useLoadingTrackerService,
  LoadingTrackerService
} from '../../../core/plugins/loadingTracker';
import { useMaptalks } from '../../../core/plugins';
import { sunDirFromDayOfYearAndBJ } from '../../../utils/mathUtils';
import { color, vec3 } from 'maptalks-gl';

export type AtmosphereScatterOptions = {
  /** 地球半径 */
  innerRadius: number;

  /** 大气外壳半径 = innerRadius + thickness */
  thickness: number;

  /** mesh 分段 */
  widthSegments?: number; // default 64
  heightSegments?: number; // default 64

  /** 积分步数（编译期常量：改它需要重建材质） */
  inScatterSteps?: number; // default 48 (建议 32/48/64)
  outScatterSteps?: number; // default 8  (建议 6/8/10)

  /** 是否启用地球遮挡太阳（夜侧更干净，推荐 true） */
  groundOcclusion?: boolean; // default true

  /** 曝光（整体亮度） */
  exposure?: number; // default 10.0

  /** Rayleigh / Mie 的尺度高度（越小越贴地） */
  rayleighScaleHeight?: number; // default 0.25 * thickness
  mieScaleHeight?: number; // default 0.12 * thickness

  /** Rayleigh 系数（RGB，不同波长） */
  kRay?: [number, number, number]; // default [3.8, 13.5, 33.1]

  /** Mie 系数（灰白雾感） */
  kMie?: number; // default 21.0

  /** Mie 消光额外系数（让雾更厚/更薄） */
  mieExtinction?: number; // default 1.1

  /** Mie 各向异性 g（建议 0.75~0.9，越大太阳附近越“泛白”） */
  mieG?: number; // default 0.78

  /** 可选：整体色调叠加（美术向） */
  tint?: string; // default '#ffffff'

  /** gamma（一般 2.2） */
  gamma?: number; // default 2.2
};

export class EarthAtmosphereLayer extends Entity {
  public jsonData!: any;
  map: any;
  dir: Vector3;
  mesh!: Mesh;
  loadingTracker: LoadingTrackerService;

  private _mat!: ShaderMaterial;
  private _camera: Camera | null = null;

  // uniforms handle
  private _uCameraPos: { value: Vector3 } | null = null;
  private _uSunDirWorld: { value: Vector3 } | null = null;
  private _uCenterWorld: { value: Vector3 } | null = null;

  constructor() {
    super();
    this.loadingTracker = useLoadingTrackerService();
    this.map = useMaptalks();
  }

  static {
    setClassName(this, getClassnameByType('earthLayer', 'atmosphere_scatter'));
  }

  async onInit(jsonData: any) {
    this.jsonData = jsonData;
    this.loadingTracker.reportProgress(this.jsonData.id, 10, 100);

    const { rightSideOptions } = jsonData as { rightSideOptions: AtmosphereScatterOptions };
    this._addAtmosphere(rightSideOptions);

    this.loadingTracker.reportProgress(this.jsonData.id, 100, 100);
  }

  // ---------------- external hooks ----------------

  setCamera(camera: Camera) {
    this._camera = camera;
    if (this._uCameraPos) this._uCameraPos.value.copy(camera.position);
  }

  /** 世界空间太阳方向（强烈推荐用 world，避免错位） */
  setDayAndTime(dayOfYear, timeBJ, quaternion) {
    const dir = sunDirFromDayOfYearAndBJ(dayOfYear, timeBJ).multiplyScalar(-1);
    this.dir = dir;
    const redir = dir.clone().applyQuaternion(quaternion).normalize();
    if (this._uSunDirWorld) this._uSunDirWorld.value.copy(redir).normalize();
  }

  setEarthQuaternion(quaternion) {
    if (this._uSunDirWorld && this.dir) {
      const dir = this.dir;
      const redir = dir.clone().applyQuaternion(quaternion).normalize();
      this._uSunDirWorld.value.copy(redir).normalize();
    }
  }

  /** 地球中心世界坐标（默认就是 mesh 的世界位置） */
  setCenterWorld(center: Vector3) {
    if (this._uCenterWorld) this._uCenterWorld.value.copy(center);
  }

  // ---------------- getters ----------------

  get innerRadius() {
    return (this.jsonData.rightSideOptions as AtmosphereScatterOptions).innerRadius;
  }
  get thickness() {
    return (this.jsonData.rightSideOptions as AtmosphereScatterOptions).thickness;
  }
  get outerRadius() {
    return this.innerRadius + this.thickness;
  }

  // ---------------- build ----------------

  private _addAtmosphere(opts: AtmosphereScatterOptions) {
    // const innerR = opts.innerRadius;
    // const outerR = innerR + Math.max(0.0, opts.thickness);

    const innerR = 150000;
    const outerR = innerR + Math.max(0.0, 5000);

    const wSeg = opts.widthSegments ?? 64;
    const hSeg = opts.heightSegments ?? 64;

    const inSteps = this._clampInt(opts.inScatterSteps ?? 48, 8, 160);
    const outSteps = this._clampInt(opts.outScatterSteps ?? 8, 4, 32);

    const groundOcc = opts.groundOcclusion ?? false;

    // 参数默认值（沿用你贴的 ShaderToy 风格）
    const exposure = opts.exposure ?? 20.0;
    const kRay = opts.kRay ?? [6.0e-6, 14.0e-6, 30.0e-6];
    const kMie = opts.kMie ?? 10.0e-6;
    const mieExt = opts.mieExtinction ?? 0.9;
    const mieG = opts.mieG ?? 0.72;

    // 尺度高度：用 thickness 的比例更好调
    const phRay = opts.rayleighScaleHeight ?? 5000 * 0.35;
    const phMie = opts.mieScaleHeight ?? 5000 * 0.1;

    const tint = new Color(opts.tint ?? '#1fcdf8ff');
    const gamma = opts.gamma ?? 2.2;

    const geo = new SphereGeometry(outerR, wSeg, hSeg);

    const { vertexShader, fragmentShader } = this._buildScatterShaders({
      inSteps,
      outSteps,
      groundOcc
    });

    const mat = new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      side: DoubleSide,
      uniforms: {
        uCameraPos: { value: new Vector3(0, 0, 0) },
        uSunDirWorld: { value: new Vector3(1, 0, 0) },
        uCenterWorld: { value: new Vector3(0, 0, 0) },

        uInnerRadius: { value: innerR },
        uOuterRadius: { value: outerR },

        uPhRay: { value: phRay },
        uPhMie: { value: phMie },

        uKRay: { value: new Vector3(kRay[0], kRay[1], kRay[2]) },
        uKMie: { value: new Vector3(kMie, kMie, kMie) },
        uMieExt: { value: mieExt },

        uMieG: { value: mieG },
        uExposure: { value: exposure },

        uTint: { value: tint },
        uGamma: { value: gamma }
      },
      vertexShader,
      fragmentShader
    });

    const mesh = new Mesh(geo, mat);
    this.add(mesh);

    this.mesh = mesh;
    this._mat = mat;

    this._uCameraPos = mat.uniforms.uCameraPos;
    this._uSunDirWorld = mat.uniforms.uSunDirWorld;
    this._uCenterWorld = mat.uniforms.uCenterWorld;

    // 默认中心为 mesh 的 world pos（如果你的地球中心不是(0,0,0)，外部再 setCenterWorld）
    mesh.updateMatrixWorld(true);
    const center = new Vector3();
    mesh.getWorldPosition(center);
    this._uCenterWorld.value.copy(center);
  }

  private _buildScatterShaders(params: { inSteps: number; outSteps: number; groundOcc: boolean }) {
    const { inSteps, outSteps, groundOcc } = params;

    const vertexShader = `
      varying vec3 vWorldPos;

      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `;

    // 说明：循环步数必须是编译期常量，所以这里用 #define 写死
    const fragmentShader = `
      precision highp float;

      const float PI  = 3.14159265359;
      const float MAXT = 1e20;

      #define NUM_IN_SCATTER ${inSteps}
      #define NUM_OUT_SCATTER ${outSteps}

      uniform vec3 uCameraPos;
      uniform vec3 uSunDirWorld;
      uniform vec3 uCenterWorld;

      uniform float uInnerRadius;
      uniform float uOuterRadius;

      uniform float uPhRay;
      uniform float uPhMie;

      uniform vec3  uKRay;
      uniform vec3  uKMie;
      uniform float uMieExt;

      uniform float uMieG;
      uniform float uExposure;

      uniform vec3  uTint;
      uniform float uGamma;

      varying vec3 vWorldPos;

      vec2 ray_vs_sphere(vec3 p, vec3 dir, float r) {
        float b = dot(p, dir);
        float c = dot(p, p) - r * r;
        float d = b * b - c;
        if (d < 0.0) return vec2(MAXT, -MAXT);
        d = sqrt(d);
        return vec2(-b - d, -b + d);
      }

      float phase_ray(float cc) {
        return (3.0 / (16.0 * PI)) * (1.0 + cc);
      }

      float phase_mie(float g, float c, float cc) {
        float gg = g * g;
        float a = (1.0 - gg) * (1.0 + cc);
        float b = 1.0 + gg - 2.0 * g * c;
        b *= sqrt(b);
        b *= 2.0 + gg;
        return (3.0 / (8.0 * PI)) * a / b;
      }

      float density(vec3 p, float innerR, float ph) {
        // p 是相对地心坐标
        float h = max(length(p) - innerR, 0.0);
        return exp(-h / max(ph, 1e-6));
      }

      float optic(vec3 p, vec3 q, float innerR, float ph) {
        vec3 s = (q - p) / float(NUM_OUT_SCATTER);
        vec3 v = p + s * 0.5;
        float sum = 0.0;
        for (int i = 0; i < NUM_OUT_SCATTER; i++) {
          sum += density(v, innerR, ph);
          v += s;
        }
        sum *= length(s);
        return sum;
      }

      vec3 in_scatter(vec3 o, vec3 dir, vec2 e, vec3 l) {
        vec3 sum_ray = vec3(0.0);
        vec3 sum_mie = vec3(0.0);

        float n_ray0 = 0.0;
        float n_mie0 = 0.0;

        float len = (e.y - e.x) / float(NUM_IN_SCATTER);
        vec3  s   = dir * len;
        vec3  v   = o + dir * (e.x + len * 0.5);

        for (int i = 0; i < NUM_IN_SCATTER; i++, v += s) {
          float d_ray = density(v, uInnerRadius, uPhRay) * len;
          float d_mie = density(v, uInnerRadius, uPhMie) * len;

          n_ray0 += d_ray;
          n_mie0 += d_mie;

          ${
            groundOcc
              ? `
          // 地球遮挡：如果从 v 朝太阳方向会穿过地球，说明这个点拿不到太阳光（夜侧更干净）
          vec2 occ = ray_vs_sphere(v, l, uInnerRadius);
          if (occ.x < occ.y) {
            continue;
          }
          `
              : ``
          }

          vec2 f = ray_vs_sphere(v, l, uOuterRadius);
          vec3 u = v + l * f.y;

          float n_ray1 = optic(v, u, uInnerRadius, uPhRay);
          float n_mie1 = optic(v, u, uInnerRadius, uPhMie);

          vec3 att = exp(-(n_ray0 + n_ray1) * uKRay
                         -(n_mie0 + n_mie1) * uKMie * uMieExt);

          sum_ray += d_ray * att;
          sum_mie += d_mie * att;
        }

        // 观察角与太阳角：用和你那段一样的约定
        float c  = dot(dir, -l);
        float cc = c * c;

        vec3 scatter =
          sum_ray * uKRay * phase_ray(cc) +
          sum_mie * uKMie * phase_mie(uMieG, c, cc);

        return uExposure * scatter;
      }

      void main() {
        // 相对地心坐标
        vec3 center = uCenterWorld;
        vec3 eye = uCameraPos - center;
        vec3 pos = vWorldPos - center;

        // 视线方向：从相机指向当前像素对应的球壳表面点
        vec3 dir = normalize(pos - eye);

        // 与大气外壳求交
        vec2 e = ray_vs_sphere(eye, dir, uOuterRadius);
        if (e.x > e.y) discard;

        // 从相机出发，进入大气从 max(e.x,0) 开始（相机可能在壳内）
        e.x = max(e.x, 0.0);

        // 与地球内球求交：如果会撞地面，把积分段截断到入地表前
        vec2 f = ray_vs_sphere(eye, dir, uInnerRadius);
        if (f.x < f.y) {
          e.y = min(e.y, f.x);
        }

        if (e.x >= e.y) discard;

        vec3 L = normalize(uSunDirWorld);

        vec3 I = in_scatter(eye, dir, e, L);
        I *= uTint;

        // Reinhard tone map（最简单的HDR压缩）
        I = I / (I + vec3(1.0));

        // gamma
        float invGamma = 1.0 / max(uGamma, 1e-6);
        I = pow(max(I, vec3(0.0)), vec3(invGamma));

        float a = clamp(max(max(I.r, I.g), I.b), 0.0, 1.0);
        gl_FragColor = vec4(I, a);
      }
    `;

    return { vertexShader, fragmentShader };
  }

  private _clampInt(v: number, lo: number, hi: number) {
    const x = Math.floor(v);
    return Math.max(lo, Math.min(hi, x));
  }

  // ---------------- lifecycle ----------------

  onStart() {}

  onTick(_deltaTime: number) {
    if (this.map && this._uCameraPos) {
      this._uCameraPos.value.copy(new Vector3().fromArray(this.map.cameraPosition));
    }
  }

  onDispose() {
    if (this.mesh) {
      this.remove(this.mesh);
      this.mesh.geometry.dispose();
      (this.mesh.material as ShaderMaterial).dispose();
    }
  }

  onSave() {}
}
