import * as THREE from 'three';
import type { Data3DTexture } from 'three';
import type { MeshStandardMaterial, Object3D } from 'three';
import { Material } from 'three';
import { WebGLProgramParametersWithUniforms } from 'three';

import type { AerialPerspectiveEffect } from '@takram/three-atmosphere';
import { SkyHdrRenderer } from './skyHdrRenderer';

// 着色器辅助函数常量
export const CLOUD_SHADOW_SHADER_HELPERS = `
// saturate 函数
#ifndef saturate
#define saturate(a) clamp(a, 0.0, 1.0)
#endif

// remapClamped - 带限制的重映射函数
float remapClamped(float value, float inMin, float inMax, float outMin, float outMax) {
  float t = saturate((value - inMin) / (inMax - inMin));
  return mix(outMin, outMax, t);
}

// interleavedGradientNoise - 交错梯度噪声
float interleavedGradientNoise(const vec2 coord) {
  const vec3 magic = vec3(0.06711056, 0.00583715, 52.9829189);
  return fract(magic.z * fract(dot(coord, magic.xy)));
}

// vogelDisk - Vogel磁盘采样
vec2 vogelDisk(const int index, const int sampleCount, const float phi) {
  const float goldenAngle = 2.39996322972865332;
  float r = sqrt(float(index) + 0.5) / sqrt(float(sampleCount));
  float theta = float(index) * goldenAngle + phi;
  return r * vec2(cos(theta), sin(theta));
}

// raySphereSecondIntersection - 射线球体第二次交点
float raySphereSecondIntersection(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const float radius
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  float c = dot(a, a) - radius * radius;
  float discriminant = b * b - 4.0 * c;
  return discriminant < 0.0
    ? -1.0
    : (-b + sqrt(discriminant)) * 0.5;
}

// getCascadeIndex - 获取级联索引
int getCascadeIndex(
  const mat4 viewMatrix,
  const vec3 worldPosition,
  const vec2 intervals[SHADOW_CASCADE_COUNT],
  const float near,
  const float far
) {
  vec4 viewPosition = viewMatrix * vec4(worldPosition, 1.0);
  float depth = viewZToOrthographicDepth(viewPosition.z, near, far);
  vec2 interval;
  for (int i = 0; i < SHADOW_CASCADE_COUNT; ++i) {
    interval = intervals[i];
    if (depth >= interval.x && depth < interval.y) {
      return i;
    }
  }
  return SHADOW_CASCADE_COUNT - 1;
}

// getFadedCascadeIndex - 获取渐变的级联索引
int getFadedCascadeIndex(
  const mat4 viewMatrix,
  const vec3 worldPosition,
  const vec2 intervals[SHADOW_CASCADE_COUNT],
  const float near,
  const float far,
  const float jitter
) {
  vec4 viewPosition = viewMatrix * vec4(worldPosition, 1.0);
  float depth = viewZToOrthographicDepth(viewPosition.z, near, far);

  vec2 interval;
  float intervalCenter;
  float closestEdge;
  float margin;
  int nextIndex = -1;
  int prevIndex = -1;
  float alpha;

  for (int i = 0; i < SHADOW_CASCADE_COUNT; ++i) {
    interval = intervals[i];
    intervalCenter = (interval.x + interval.y) * 0.5;
    closestEdge = depth < intervalCenter ? interval.x : interval.y;
    margin = closestEdge * closestEdge * 0.5;
    interval += margin * vec2(-0.5, 0.5);

    if (i < SHADOW_CASCADE_COUNT - 1) {
      if (depth >= interval.x && depth < interval.y) {
        prevIndex = nextIndex;
        nextIndex = i;
        alpha = saturate(min(depth - interval.x, interval.y - depth) / margin);
      }
    } else {
      // Don't fade out the last cascade.
      if (depth >= interval.x) {
        prevIndex = nextIndex;
        nextIndex = i;
        alpha = saturate((depth - interval.x) / margin);
      }
    }
  }

  return jitter <= alpha
    ? nextIndex
    : prevIndex;
}

// getShadowUv - 获取阴影UV坐标
vec2 getShadowUv(const vec3 worldPosition, const int cascadeIndex) {
  vec4 clip = shadowMatrices[cascadeIndex] * vec4(worldPosition, 1.0);
  clip /= clip.w;
  return clip.xy * 0.5 + 0.5;
}

// getDistanceToShadowTop - 计算到阴影顶部的距离
float getDistanceToShadowTop(const vec3 positionECEF) {
  // Distance to the top of the shadows along the sun direction - 参考 aerialPerspectiveEffect.frag:166-167
  return raySphereSecondIntersection(
    positionECEF / METER_TO_LENGTH_UNIT, // TODO: Make units consistent
    sunDirection,
    vec3(0.0),
    bottomRadius + shadowTopHeight
  );
}

// readShadowOpticalDepth - 读取阴影光学深度
float readShadowOpticalDepth(const vec2 uv, const float distanceToTop, const int cascadeIndex) {
  // r: frontDepth, g: meanExtinction, b: maxOpticalDepth, a: maxOpticalDepthTail
  vec4 shadow = texture(shadowBuffer, vec3(uv, float(cascadeIndex)));
  // Omit adding maxOpticalDepthTail to avoid pronounced aliasing.
  return min(shadow.b, shadow.g * max(0.0, distanceToTop - shadow.r));
}

// sampleShadowOpticalDepthPCF - PCF采样阴影光学深度
float sampleShadowOpticalDepthPCF(
  const vec3 worldPosition,
  const float distanceToTop,
  const float radius,
  const int cascadeIndex
) {
  vec2 uv = getShadowUv(worldPosition, cascadeIndex);
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
    return 0.0;
  }

  vec2 texelSize = vec2(1.0) / vec2(textureSize(shadowBuffer, 0).xy);
  float sum = 0.0;
  vec2 offset;

  for (int i = 0; i < SHADOW_SAMPLE_COUNT; ++i) {
    offset = vogelDisk(
      i,
      SHADOW_SAMPLE_COUNT,
      interleavedGradientNoise(gl_FragCoord.xy) * PI2
    ) * texelSize * radius;
    sum += readShadowOpticalDepth(uv + offset, distanceToTop, cascadeIndex);
  }

  return sum / float(SHADOW_SAMPLE_COUNT);
}

// getShadowRadius - 动态计算阴影半径，参考 aerialPerspectiveEffect.frag:234-264
float getShadowRadius(const vec3 worldPosition) {
  vec4 clip = shadowMatrices[0] * vec4(worldPosition, 1.0);
  clip /= clip.w;

  // Offset by 1px in each direction in shadow's clip coordinates.
  vec2 shadowSize = vec2(textureSize(shadowBuffer, 0));
  vec3 offset = vec3(2.0 / shadowSize, 0.0);
  vec4 clipX = clip + offset.xzzz;
  vec4 clipY = clip + offset.zyzz;

  // Convert back to world space.
  vec4 worldX = inverseShadowMatrices[0] * clipX;
  vec4 worldY = inverseShadowMatrices[0] * clipY;

  // Project into the main camera's clip space.
  mat4 viewProjectionMatrix = projectionMatrix * viewMatrix;
  vec4 projected = viewProjectionMatrix * vec4(worldPosition, 1.0);
  vec4 projectedX = viewProjectionMatrix * worldX;
  vec4 projectedY = viewProjectionMatrix * worldY;
  projected /= projected.w;
  projectedX /= projectedX.w;
  projectedY /= projectedY.w;

  // Take the mean of pixel sizes.
  vec2 center = (projected.xy * 0.5 + 0.5) * resolution;
  vec2 offsetX = (projectedX.xy * 0.5 + 0.5) * resolution;
  vec2 offsetY = (projectedY.xy * 0.5 + 0.5) * resolution;
  float size = max(length(offsetX - center), length(offsetY - center));

  // 使用来自 uniform 的 shadowRadius 值，与 aerialPerspectiveEffect 同步
  return remapClamped(size, 10.0, 50.0, 0.0, shadowRadius);
}

// sampleShadowOpticalDepth - 主采样函数
float sampleShadowOpticalDepth(
  const vec3 worldPosition,
  const vec3 positionECEF,
  const float radius,
  const float jitter
) {
  float distanceToTop = getDistanceToShadowTop(positionECEF);
  if (distanceToTop <= 0.0) {
    return 0.0;
  }

  int cascadeIndex = getFadedCascadeIndex(
    viewMatrix,
    worldPosition,
    shadowIntervals,
    cameraNear,
    shadowFar,
    jitter
  );

  return cascadeIndex >= 0
    ? sampleShadowOpticalDepthPCF(worldPosition, distanceToTop, radius, cascadeIndex)
    : 0.0;
}

// getSTBN - 获取时空蓝噪声值，参考 aerialPerspectiveEffect.frag:151-155
float getSTBN() {
  ivec3 size = textureSize(stbnTexture, 0);
  vec3 scale = 1.0 / vec3(size);
  return texture(stbnTexture, vec3(gl_FragCoord.xy, float(frame % size.z)) * scale).r;
}



vec2 getCloudsShadow(float minIndirect){
  #if !defined( USE_CLOUDS_SHADOW )
    return vec2(1.0, 1.0);
  #endif

  vec3 positionECEF = (worldToECEFMatrix * vec4(vWorldPosition, 1.0)).xyz;
  positionECEF = positionECEF * METER_TO_LENGTH_UNIT + altitudeCorrection * METER_TO_LENGTH_UNIT;
  float stbn = getSTBN();
  float radius = getShadowRadius(vWorldPosition);
  float opticalDepth = sampleShadowOpticalDepth(
    vWorldPosition,
    positionECEF,
    radius,
    stbn
  );
  float sunVis = exp(-opticalDepth);

  float indirectVis = mix(minIndirect, 1.0, sunVis);
  return vec2(sunVis, indirectVis);
}

vec2 getCloudsShadow(){
  return getCloudsShadow(0.1);
}
`;

// 着色器参数常量 - 不再包含 define，使用 THREE.js 的 defines
export const CLOUD_SHADOW_SHADER_UNIFORMS = `
// ↓↓↓ 云影阴影相关 ↓↓↓
#if defined( USE_CLOUDS_SHADOW )
// Uniform 变量
uniform vec3 color;
uniform sampler2DArray shadowBuffer;
uniform vec2 shadowIntervals[SHADOW_CASCADE_COUNT];
uniform mat4 shadowMatrices[SHADOW_CASCADE_COUNT];
uniform mat4 inverseShadowMatrices[SHADOW_CASCADE_COUNT];
uniform float shadowFar;
uniform vec2 resolution;
uniform float cameraNear;
uniform float bottomRadius;
uniform float shadowTopHeight;
uniform float shadowRadius;
uniform mat4 worldToECEFMatrix;
uniform vec3 sunDirection;
uniform sampler3D stbnTexture;
uniform vec3 altitudeCorrection;
uniform int frame;
#endif
// ↑↑↑ 云影阴影相关 ↑↑↑
`;

interface EventMap {
  onMaterialPatched: (mat: THREE.Material) => void;
}

let _instance: CloudShadowReceiver;

// CloudShadowReceiver 类
export class CloudShadowReceiver extends THREE.EventDispatcher<EventMap> {
  static get instance(): CloudShadowReceiver {
    if (!_instance) {
      _instance = new CloudShadowReceiver();
    }
    return _instance;
  }

  private _patchedMaterials = new Set<MeshStandardMaterial>();
  private defines = new Map<string, string>([
    ['SHADOW_CASCADE_COUNT', '3'],
    ['SHADOW_SAMPLE_COUNT', '8'],
    ['METER_TO_LENGTH_UNIT', '0.001']
  ]);
  private uniforms = {
    // ECEF 转换
    worldToECEFMatrix: { value: new THREE.Matrix4() },
    altitudeCorrection: { value: new THREE.Vector3() },

    shadowBuffer: { value: null as THREE.Texture | null },
    shadowIntervals: {
      value: Array(4)
        .fill(0)
        .map(() => new THREE.Vector2())
    },
    shadowMatrices: {
      value: Array(4)
        .fill(0)
        .map(() => new THREE.Matrix4())
    },
    inverseShadowMatrices: {
      value: Array(4)
        .fill(0)
        .map(() => new THREE.Matrix4())
    },
    shadowFar: { value: 1000.0 },
    shadowTopHeight: { value: 200.0 },
    shadowRadius: { value: 3.0 },

    // 相机相关 - 带默认值
    resolution: { value: new THREE.Vector2(1024, 1024) },
    cameraNear: { value: 0.1 },
    cameraFar: { value: 1000 },

    // 大气参数 - 带默认值
    bottomRadius: { value: 6360010.0 },
    sunDirection: { value: new THREE.Vector3(0, 1, 0) },

    // STBN 相关
    stbnTexture: { value: null as Data3DTexture | null },
    frame: { value: 0 }
  };


  public skyHdr = new SkyHdrRenderer();

  // 统一的更新函数
  updateUniforms(params: {
    renderer?: THREE.WebGLRenderer;
    camera?: THREE.PerspectiveCamera | THREE.OrthographicCamera;
    aerialPerspective?: AerialPerspectiveEffect;
  }): void {
    if (params.aerialPerspective) {
      this._updateShadowUniform(params.aerialPerspective);
      this._updateFromAerialPerspective(params.aerialPerspective);
    }
    if (params.camera) {
      this._updateFromCamera(params.camera);
    }
    if (params.renderer) {
      this._updateFromRenderer(params.renderer);
    }
  }

  // 获取 uniforms 对象
  getUniforms() {
    return this.uniforms;
  }

  // 私有方法：从 AerialPerspectiveEffect 同步 shadow 相关常量
  private _updateShadowUniform(aerialPerspective: AerialPerspectiveEffect): void {
    const aerialUniforms = aerialPerspective.uniforms;
    const aerialDefines = aerialPerspective.defines;

    const preveDefines = {
      HAS_SHADOW: this.defines.has('HAS_SHADOW'),
      SHADOW_CASCADE_COUNT: this.defines.get('SHADOW_CASCADE_COUNT') || 3,
      SHADOW_SAMPLE_COUNT: this.defines.get('SHADOW_SAMPLE_COUNT') || 8,
      METER_TO_LENGTH_UNIT: this.defines.get('METER_TO_LENGTH_UNIT')
    };

    const nowDefines = {
      HAS_SHADOW: !!aerialPerspective.shadow,
      SHADOW_CASCADE_COUNT: aerialDefines.get('SHADOW_CASCADE_COUNT') || 3,
      SHADOW_SAMPLE_COUNT: aerialDefines.get('SHADOW_SAMPLE_COUNT') || 8,
      METER_TO_LENGTH_UNIT: aerialDefines.get('METER_TO_LENGTH_UNIT')
    };

    const definesUpdated =
      false ||
      preveDefines.HAS_SHADOW !== nowDefines.HAS_SHADOW ||
      preveDefines.SHADOW_CASCADE_COUNT !== nowDefines.SHADOW_CASCADE_COUNT ||
      preveDefines.SHADOW_SAMPLE_COUNT !== nowDefines.SHADOW_SAMPLE_COUNT ||
      preveDefines.METER_TO_LENGTH_UNIT !== nowDefines.METER_TO_LENGTH_UNIT;

    if (aerialPerspective.shadow) {
      // prettier-ignore
      this.uniforms.shadowTopHeight.value = aerialPerspective.shadow.topHeight || 200.0
      this.uniforms.shadowRadius.value = aerialUniforms.get('shadowRadius').value || 3.0;
      this.uniforms.shadowBuffer.value = aerialPerspective.shadow.map;
      this.uniforms.shadowFar.value = aerialPerspective.shadow.far || 1000.0;
      this.uniforms.shadowIntervals.value = aerialPerspective.shadow.intervals;
      this.uniforms.shadowMatrices.value = aerialPerspective.shadow.matrices;
      this.uniforms.inverseShadowMatrices.value = aerialPerspective.shadow.inverseMatrices;
    }

    if (definesUpdated) {
      nowDefines.HAS_SHADOW && this.defines.set('HAS_SHADOW', '1');
      nowDefines.HAS_SHADOW || this.defines.delete('HAS_SHADOW');

      this.defines.set('SHADOW_CASCADE_COUNT', String(nowDefines.SHADOW_CASCADE_COUNT));
      this.defines.set('SHADOW_SAMPLE_COUNT', String(nowDefines.SHADOW_SAMPLE_COUNT));
      this.defines.set('METER_TO_LENGTH_UNIT', String(nowDefines.METER_TO_LENGTH_UNIT));

      this._patchedMaterials.forEach((material) => {
        material.needsUpdate = true;
      });
    }
  }

  patchMaterial(material: MeshStandardMaterial): void {
    material.userData.cloudsShadowOptions ??= {};
    material.needsUpdate = true;
    material.customProgramCacheKey = this._cacheKeyFunc;

    // Guard
    if (this._patchedMaterials.has(material)) {
      return;
    }
    this._patchedMaterials.add(material);
    // Guard end

    const options = material.userData.cloudsShadowOptions;
    options.sourceOnBeforeCompile = material.onBeforeCompile;
    material.onBeforeCompile = (shader) => {
      this.patchShaderLib(shader);
      this.patchShaderLight(shader);
      options.sourceOnBeforeCompile?.(shader);
    };
  }

  patchMaterialPrototype(cls: typeof Material): void {
    cls.prototype.onBeforeCompile = (shader) => {
      this.patchShaderLib(shader);
      this.patchShaderLight(shader);
    };
  }

  _cacheKeyFunc = () => {
    return Array.from(this.defines.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, value]) => `${key}=${value}`)
      .join('|');
  };

  /** 应用云影计算到光照上 */
  patchShaderLight(shader: WebGLProgramParametersWithUniforms) {
    // #include <aomap_fragment>
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <aomap_fragment>',
      `#include <aomap_fragment>
      vec2 cloudsShadow = getCloudsShadow(0.3); // x: sunVis 太阳光滤过率, y: indirectVis 间接光滤过率
      reflectedLight.directDiffuse *= cloudsShadow.x;
      reflectedLight.indirectDiffuse *= cloudsShadow.y;
      reflectedLight.directSpecular  *= cloudsShadow.x;
      reflectedLight.indirectSpecular *= cloudsShadow.y;
`
    );
  }

  /** 为 shader 注入云影相关的定义,uniform和函数 */
  patchShaderLib(shader: WebGLProgramParametersWithUniforms) {
    shader.defines = { ...shader.defines };
    shader.defines.USE_CLOUDS_SHADOW = '1';
    this.defines.forEach((value, key) => {
      if (value && value !== '') {
        shader.defines![key] = value;
      }
    });

    shader.uniforms = {
      ...shader.uniforms,
      ...this.uniforms
    };

    // 注入世界位置
    shader.vertexShader = shader.vertexShader.replace(
      `#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif`,
      `#if defined( USE_TRANSMISSION ) || defined( USE_CLOUDS_SHADOW ) // ← changed
  varying vec3 vWorldPosition;
#endif`
    );

    // 注入uniforms
    shader.vertexShader = shader.vertexShader.replace(
      '#include <common>',
      `#include <common>
${CLOUD_SHADOW_SHADER_UNIFORMS}
`
    );

    // 注入世界创建
    shader.vertexShader = shader.vertexShader.replace(
      '#include <worldpos_vertex>',
      `
#include <worldpos_vertex>
// 为了兼容后续有人想使用 <worldpos_vertex> 注入点, 这里只在没有其他要求worldPosition时才展开worldpos_vertex
#if !( defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0 ) && defined( USE_CLOUDS_SHADOW )
  vec4 worldPosition = vec4( transformed, 1.0 );
  #ifdef USE_BATCHING
    worldPosition = batchingMatrix * worldPosition;
  #endif
  #ifdef USE_INSTANCING
    worldPosition = instanceMatrix * worldPosition;
  #endif
  worldPosition = modelMatrix * worldPosition;
#endif
`
    );

    // 扩展vWorldPosition赋值条件
    shader.vertexShader = shader.vertexShader.replace(
      `
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif`,
      `
#if defined( USE_TRANSMISSION ) || defined( USE_CLOUDS_SHADOW ) // ← changed
  vWorldPosition = worldPosition.xyz;
#endif`
    );

    // 注入片元 uniforms
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <common>',
      `#include <common>
${CLOUD_SHADOW_SHADER_UNIFORMS}
`
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <transmission_pars_fragment>',
      `
#ifdef USE_TRANSMISSION
  #include <transmission_pars_fragment>
#elif defined( USE_CLOUDS_SHADOW )
  uniform mat4 modelMatrix;
  uniform mat4 projectionMatrix;
  varying vec3 vWorldPosition;
#endif
`
    );
    // 注入片元辅助函数
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <shadowmap_pars_fragment>',
      `#include <shadowmap_pars_fragment>
${CLOUD_SHADOW_SHADER_HELPERS}
`
    );
  }

  resetMaterial(material: MeshStandardMaterial): void {
    if (!this._patchedMaterials.has(material)) {
      return;
    }

    // 移除onBeforeCompile回调，THREE.js会在下次渲染时重新编译着色器
    (material as any).onBeforeCompile =
      material.userData?.cloudsShadowOptions?.sourceOnBeforeCompile;

    // 标记材质需要更新
    material.needsUpdate = true;

    // 从追踪集合中移除
    this._patchedMaterials.delete(material);
  }

  dispose(): void {
    // 重置所有已patch的材质
    const materials = Array.from(this._patchedMaterials);
    materials.forEach((material) => this.resetMaterial(material));

    // 清空追踪集合
    this._patchedMaterials.clear();
  }

  // 为场景中的所有材质注入云阴影功能
  patchScene(rootObject: Object3D): void {
    rootObject.traverse((child: any) => {
      if (child.isMesh && child.material?.isMeshStandardMaterial) {
        this.patchMaterial(child.material);
      }
    });
  }

  // 私有方法：从 AerialPerspectiveEffect 同步 uniform 值
  private _updateFromAerialPerspective(aerialPerspective: AerialPerspectiveEffect): void {
    if (!aerialPerspective?.uniforms) return;

    const aerialUniforms = aerialPerspective.uniforms;
    const missingUniforms: string[] = [];

    // 复制 ECEF 转换矩阵
    const worldToECEF = aerialUniforms.get('worldToECEFMatrix')?.value;
    if (worldToECEF) {
      this.uniforms.worldToECEFMatrix.value.copy(worldToECEF);
    } else {
      missingUniforms.push('worldToECEFMatrix');
    }

    const altitudeCorrection = aerialUniforms.get('altitudeCorrection')?.value;
    if (altitudeCorrection) {
      this.uniforms.altitudeCorrection.value.copy(altitudeCorrection);
    } else {
      missingUniforms.push('altitudeCorrection');
    }

    // 复制太阳方向
    const sunDirection = aerialUniforms.get('sunDirection')?.value;
    if (sunDirection) {
      this.uniforms.sunDirection.value.copy(sunDirection);
    } else {
      missingUniforms.push('sunDirection');
    }

    // 复制大气参数
    const bottomRadius = aerialUniforms.get('bottomRadius')?.value;
    if (bottomRadius !== undefined) {
      this.uniforms.bottomRadius.value = bottomRadius;
    } else {
      missingUniforms.push('bottomRadius');
    }

    // 复制阴影相关参数
    const shadowBuffer = aerialUniforms.get('shadowBuffer')?.value;
    if (shadowBuffer) {
      // @ts-ignore
      this.uniforms.shadowBuffer.value = shadowBuffer;
    } else {
      missingUniforms.push('shadowBuffer');
    }

    const shadowIntervals = aerialUniforms.get('shadowIntervals')?.value;
    if (shadowIntervals?.length > 0) {
      this.uniforms.shadowIntervals.value = shadowIntervals;
    } else {
      missingUniforms.push('shadowIntervals');
    }

    const shadowMatrices = aerialUniforms.get('shadowMatrices')?.value;
    if (shadowMatrices?.length > 0) {
      this.uniforms.shadowMatrices.value = shadowMatrices;
    } else {
      missingUniforms.push('shadowMatrices');
    }

    const inverseShadowMatrices = aerialUniforms.get('inverseShadowMatrices')?.value;
    if (inverseShadowMatrices?.length > 0) {
      this.uniforms.inverseShadowMatrices.value = inverseShadowMatrices;
    } else {
      missingUniforms.push('inverseShadowMatrices');
    }

    const shadowFar = aerialUniforms.get('shadowFar')?.value;
    if (shadowFar !== undefined) {
      this.uniforms.shadowFar.value = shadowFar;
    } else {
      missingUniforms.push('shadowFar');
    }

    const shadowTopHeight = aerialUniforms.get('shadowTopHeight')?.value;
    if (shadowTopHeight !== undefined) {
      this.uniforms.shadowTopHeight.value = shadowTopHeight;
    } else {
      missingUniforms.push('shadowTopHeight');
    }

    const shadowRadius = aerialUniforms.get('shadowRadius')?.value;
    if (shadowRadius !== undefined) {
      this.uniforms.shadowRadius.value = shadowRadius;
    } else {
      missingUniforms.push('shadowRadius');
    }

    // 复制 STBN 纹理
    const stbnTexture = aerialUniforms.get('stbnTexture')?.value;
    if (stbnTexture) {
      this.uniforms.stbnTexture.value = stbnTexture;
    } else {
      missingUniforms.push('stbnTexture');
    }

    const frame = aerialUniforms.get('frame')?.value;
    if (frame !== undefined) {
      this.uniforms.frame.value = frame;
    } else {
      missingUniforms.push('frame');
    }

    // 一次性打印所有错误
    if (missingUniforms.length > 0) {
      console.warn('⚠ 未找到 uniform:', missingUniforms.join(', '));
    } else {
      console.log('✓ 所有 uniform 同步成功');
    }
  }

  // 私有方法：从相机复制参数
  private _updateFromCamera(camera: THREE.PerspectiveCamera | THREE.OrthographicCamera): void {
    this.uniforms.cameraNear.value = camera.near;
    this.uniforms.cameraFar.value = camera.far;
  }

  // 私有方法：从渲染器复制参数
  private _updateFromRenderer(renderer: THREE.WebGLRenderer): void {
    renderer.getDrawingBufferSize(this.uniforms.resolution.value);
  }
}
