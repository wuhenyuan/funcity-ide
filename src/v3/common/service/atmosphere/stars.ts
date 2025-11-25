/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2025-09-03 11:06:26
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2025-09-03 15:33:58
 * @FilePath: \funcity-ide\src\funcity\core\renderer\Stars.ts
 * @Description: TS 版 - 三维星空渲染（@takram/three-atmosphere）
 */

import * as THREE from 'three';
import { ArrayBufferLoader } from '@takram/three-geospatial';
import {
  DEFAULT_STARS_DATA_URL,
  SKY_RENDER_ORDER,
  StarsGeometry,
  StarsMaterial,
  starsMaterialParametersDefaults
} from '@takram/three-atmosphere';

// ====== 可选的上下文/纹理/瞬态状态类型 ======
export interface AtmosphereTransientStates {
  /** 太阳方向（世界空间） */
  sunDirection: THREE.Vector3;

  moonDirection: THREE.Vector3;
  /** 惯性系 -> ECEF 旋转矩阵 */
  inertialToECEFMatrix: THREE.Matrix4;
  /** world -> ECEF 矩阵（材质需要） */
  worldToECEFMatrix: THREE.Matrix4;
}

export interface AtmosphereContext {
  // 可能包含纹理或其它传给 StarsMaterial 的键值
  textures?: Record<string, unknown>;
  transientStates?: AtmosphereTransientStates;
  // 也允许直接平铺一些材质参数
  [key: string]: unknown;
}

// StarsMaterial 的 setValues 参数缺少官方 TS 类型，这里用宽松的 Partial<Record<string, unknown>>
export type StarsMaterialParameters = Partial<Record<string, unknown>>;

export type StarsDataSource =
  | string // URL
  | ArrayBuffer // 二进制（.bin 等）
  | ArrayBufferView; // TypedArray 视图

export interface StarsOptions extends StarsMaterialParameters {
  /** 星表数据（URL 或二进制） */
  data?: StarsDataSource;
  /** 点大小（透传 StarsMaterial 参数） */
  pointSize?: number;
  /** 强度（透传 StarsMaterial 参数） */
  intensity?: number;
  /** 是否作为背景（透传 StarsMaterial 参数） */
  background?: boolean;
  /**
   * 大气上下文（textures、transientStates 等）
   * 由外部 Atmosphere 系统驱动
   */
  atmosphereContext?: AtmosphereContext;
}

/**
 * 星空点云
 * - 继承 THREE.Points，使用 StarsGeometry + StarsMaterial
 * - 支持 URL/ArrayBuffer 加载数据
 * - 通过 atmosphereContext.transientStates 同步太阳方向/坐标系旋转
 */
class Stars extends THREE.Points<THREE.BufferGeometry | StarsGeometry, StarsMaterial> {
  public material: StarsMaterial;
  public geometry: THREE.BufferGeometry | StarsGeometry;

  /** 外部传入的大气瞬态状态（可为空） */
  private _transientStates: AtmosphereTransientStates | null;

  /** 聚合后的材质参数（仅记录，实际已 setValues 到 material） */
  public readonly atmosphereParameters: StarsMaterialParameters;

  constructor({
    data = DEFAULT_STARS_DATA_URL,
    pointSize,
    intensity,
    background,
    atmosphereContext,
    ...others
  }: StarsOptions = {}) {
    // 先用占位的 geometry/material 调用父类构造，随后再替换
    super(new THREE.BufferGeometry(), new StarsMaterial());

    this.geometry = new THREE.BufferGeometry();
    this.material = new StarsMaterial();

    // 合并参数（顺序：默认 -> context.textures -> context本体 -> 显式传入 -> 其他）
    this.atmosphereParameters = {
      ...starsMaterialParametersDefaults,
      ...(atmosphereContext?.textures ?? {}),
      ...(atmosphereContext ?? {}),
      pointSize,
      intensity,
      background,
      ...others
    };

    this.material.setValues(this.atmosphereParameters);
    this.material.depthTest = true;
    this.material.depthWrite = false;

    // 星空一般不做裁剪，保证始终渲染
    this.frustumCulled = false;
    this.renderOrder = SKY_RENDER_ORDER + 1;

    this._transientStates = atmosphereContext?.transientStates ?? null;

    // 异步/同步设置几何
    if (typeof data === 'string') {
      const loader = new ArrayBufferLoader();
      loader
        .loadAsync(data)
        .then((arrayBuffer) => {
          this.setStarsGeometry(arrayBuffer);
        })
        .catch((err) => {
          // 这里保留 console.error，方便外层捕获
          // 也可以改为事件派发：this.dispatchEvent({ type: 'error', error: err });
          console.error(err);
        });
    } else {
      this.setStarsGeometry(data);
    }
  }

  /**
   * 设置星空几何体（会释放旧的几何）
   */
  public setStarsGeometry(data: StarsDataSource | null | undefined): void {
    if (!data) return;
    if (this.geometry) this.geometry.dispose();
    // StarsGeometry 一般接受 ArrayBuffer 或 TypedArray
    this.geometry = new StarsGeometry(
      data instanceof ArrayBuffer ? data : (data as ArrayBufferView).buffer
    );
    // 替换父类持有的 geometry 引用
    (this as unknown as { geometry: StarsGeometry }).geometry = this.geometry as StarsGeometry;
  }

  /**
   * 每帧更新（等价于 useFrame）
   * - 同步太阳方向、旋转与世界->ECEF 矩阵
   */
  public update(camera: THREE.Camera): void {
    if (!this._transientStates) return;

    // 仅在透视相机时更新（与原逻辑一致）
    const isPerspective = (camera as THREE.PerspectiveCamera).isPerspectiveCamera === true;
    if (!isPerspective) return;

    // 同步材质与对象旋转
    this.material.sunDirection.copy(this._transientStates.sunDirection);
    this.setRotationFromMatrix(this._transientStates.inertialToECEFMatrix);
    this.material.worldToECEFMatrix.copy(this._transientStates.worldToECEFMatrix);
  }

  /**
   * 释放资源
   */
  public dispose(): void {
    if (this.geometry) this.geometry.dispose();
    if (this.material) this.material.dispose();
  }
}

export default Stars;
