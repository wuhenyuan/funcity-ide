/* eslint-disable */

import {
  ShaderMaterial,
  FrontSide,
  Vector2,
  Texture,
  UniformsLib,
  UniformsUtils,
  AdditiveBlending,
  Color,
  Vector3,
  DoubleSide,
  NormalBlending
} from 'three';

import vertex from '../shaders/rainMeshBasicMaterialShader/vertex.glsl';
import fragment from '../shaders/rainMeshBasicMaterialShader/fragment.glsl';

// eslint-disable-next-line import/prefer-default-export
export class MeshBasicMaterial extends ShaderMaterial {
  // 1. 构造函数，接收一个纹理参数
  constructor(texture) {
    // 2. 计算纹理的宽高比
    const aspectRatio = texture.image.width / texture.image.height;
    // 3. 定义 uniform 变量（着色器中使用的全局变量）
    const uniforms = UniformsUtils.merge([
      {
        tPosition: { value: null }, // 位置纹理
        tVelocity: { value: null }, // 速度纹理
        tSpawn: { value: null }, // 生成纹理
        uTime: { value: new Vector2() }, // 时间
        tDiffuse: { value: null }, // 漫反射纹理
        map: { value: texture }, // 主纹理
        aspectRatio: { value: aspectRatio }, // 宽高比
        dColor: { value: new Color(32, 36, 48) }, // 颜色
        opacityFactor: { value: 0.2 }, // 透明度因子
        worldOffset: { value: new Vector3(0, 0, 0) }, // 世界偏移
        rainStrength: { value: 0.5 } // 雨强度
      },
      UniformsLib.lights // 合并 Three.js 标准光照 uniform
    ]);

    // 4. 调用父类构造函数，设置材质属性
    super({
      uniforms, // uniform变量
      vertexShader: vertex, // 顶点着色器代码
      fragmentShader: fragment, // 片段着色器代码
      blending: AdditiveBlending, // 混合模式
      depthTest: true, // 深度测试
      depthWrite: false, // 深度写入
      transparent: true, // 透明
      opacity: 0.1, // 透明度
      side: DoubleSide // 双面渲染
    });
    // 5. 保存 uniforms 引用
    this.uniforms = uniforms;
  }

  // 6. 提供更新材质属性的方法
  updateTextures(tPosition, tVelocity, tSpawn) {
    this.uniforms.tPosition.value = tPosition;
    this.uniforms.tVelocity.value = tVelocity;
    this.uniforms.tSpawn.value = tSpawn;
  }

  updateWorldOffset(offset) {
    this.uniforms.worldOffset.value.copy(offset);
  }

  updateColor(color) {
    this.uniforms.dColor.value.copy(color);
  }

  updateOpacity(opacity) {
    this.uniforms.opacityFactor.value = opacity;
  }
}
