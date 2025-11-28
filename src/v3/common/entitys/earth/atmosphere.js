/* eslint-disable no-shadow */
/*
 * 细大气边缘效果（Google Earth 风格）：
 * - 靠近地球：偏白、最亮
 * - 往外：变蓝并迅速变淡
 * - 整体是一条很细的边
 */

import { Color, ShaderMaterial, SphereGeometry, Mesh, AdditiveBlending, FrontSide } from 'three';

class AtmosphereThinRim {
  constructor() {
    // 默认配置，可以在 createAtmosphere 时覆盖
    this.baseConfig = {
      radius: 200, // 地球半径
      innerColor: '#6da1f0', // 靠近地球一侧颜色（偏白）
      outerColor: '#1d6ee9', // 往外渐变的颜色（偏蓝）
      intensity: 1, // 整体亮度
      rimPower: 10.0, // 边缘锐度（越大越细）
      cutoff: 0.2, // 丢弃阈值（越大保留区域越窄）
      scale: 1.008 // 大气壳相对地球的放大倍率（越接近1越薄）
    };
    this.inRadius = this.baseConfig.radius;
  }

  initMaterial(innerColor, outerColor, intensity, rimPower, cutoff) {
    const vertexShader = /* glsl */ `
      varying vec3 vWorldPosition;
      varying vec3 vWorldNormal;

      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPos.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `;

    const fragmentShader = /* glsl */ `
      uniform vec3 innerColor;   // 靠近地球一侧（偏白）
      uniform vec3 outerColor;   // 往外一丢丢（偏蓝）
      uniform float intensity;   // 整体亮度
      uniform float rimPower;    // 边缘锐度，越大越细
      uniform float cutoff;      // 丢弃阈值，控制带宽

      varying vec3 vWorldPosition;
      varying vec3 vWorldNormal;

      void main() {
        vec3 viewDir = normalize(cameraPosition - vWorldPosition);
        vec3 normal = normalize(vWorldNormal);

        // 轮廓线处 rim 最大（法线与视线垂直）
        float ndotv = max(dot(normal, viewDir), 0.0);
        float rim = 1.0 - ndotv;

        // 把能量集中到一条很细的边
        float r = pow(rim, rimPower);

        // 小于 cutoff 的全部丢弃，避免大面积雾
        if (r < cutoff) {
          discard;
        }

        // 把 [cutoff, 1.0] 映射到 [0, 1]
        // f = 0 -> 靠内（贴着地球）
        // f = 1 -> 靠外（靠太空）
        float f = (r - cutoff) / (1.0 - cutoff);
        f = clamp(f, 0.0, 1.0);

        // 颜色：内白 → 外蓝
        // 靠内（f=0）：innerColor（白）
        // 靠外（f=1）：outerColor（蓝）
        vec3 color = mix(innerColor, outerColor, f);

        // 透明度：内强 → 外弱
        // 靠内（f=0）：alpha 最大
        // 靠外（f=1）：alpha 接近 0
        float alpha = (1.0 - f) * intensity;

        gl_FragColor = vec4(color, alpha);
      }
    `;

    this.material = new ShaderMaterial({
      uniforms: {
        innerColor: { value: new Color(innerColor) },
        outerColor: { value: new Color(outerColor) },
        intensity: { value: intensity },
        rimPower: { value: rimPower },
        cutoff: { value: cutoff }
      },
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false, // 不写深度，避免挡住星空等背景
      depthTest: true,
      blending: AdditiveBlending, // 只加亮，不压暗背景 → 不会有黑边
      side: FrontSide // 相机在球外，渲染正面
    });
  }

  /**
   * 创建大气细边 Mesh
   * @param {Object} option
   *  - radius     行星半径
   *  - innerColor 靠地球一侧颜色（建议偏白）
   *  - outerColor 往外渐变的颜色（偏蓝）
   *  - intensity  整体亮度
   *  - rimPower   边缘锐度（越大越细）
   *  - cutoff     丢弃阈值（越大带越窄）
   *  - scale      大气壳相对半径倍率（>1 越大壳越厚）
   */
  createAtmosphere(option) {
    const opt = { ...this.baseConfig, ...option };
    this.inRadius = opt.radius;

    this.initMaterial(opt.innerColor, opt.outerColor, opt.intensity, opt.rimPower, opt.cutoff);

    const geometry = new SphereGeometry(opt.radius * opt.scale, 96, 96);
    const glowMesh = new Mesh(geometry, this.material);
    glowMesh.name = 'atmosphereThinRim';
    glowMesh.frustumCulled = true;

    return [glowMesh];
  }
}

export default AtmosphereThinRim;
