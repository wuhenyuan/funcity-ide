/* eslint-disable no-param-reassign */

// Floor3DStandardMaterial.js
import * as THREE from 'three';

/**
 * 用 3D 贴图替换 MeshStandardMaterial 的 map，并按 attribute `floors` 选片。
 * 支持：索引/归一化两种 floors 语义、UV 缩放/偏移、z 偏置/夹紧、sRGB->线性。
 */
export default class Building3DStandardMaterial extends THREE.MeshStandardMaterial {
  /**
   * @param {{
   *   map3D?: THREE.Data3DTexture,
   *   sliceCount?: number,
   *   attrName?: string,              // attribute 名，默认 'floors'
   *   uvScale?: THREE.Vector2,
   *   uvOffset?: THREE.Vector2,
   *   zMode?: 'index'|'normalized',   // floors=索引 or 归一化
   *   zBias?: number,
   *   zClamp?: boolean,
   *   srgb?: boolean,                 // 3D 贴图是否为 sRGB 颜色数据
   *   toneMapped?: boolean,
   * } & THREE.MeshStandardMaterialParameters} params
   */

  // eslint-disable-next-line sonarjs/cognitive-complexity
  constructor(params = {}) {
    super(params);

    // ---------- 配置项 ----------
    this.attrName = params.attrName ?? 'floors';
    this._map3D = params.map3D ?? null;
    this.sliceCount = params.sliceCount ?? (this._map3D ? this._map3D.depth : 1);
    this.uvScale = params.uvScale ? params.uvScale.clone() : new THREE.Vector2(1, 1);
    this.uvOffset = params.uvOffset ? params.uvOffset.clone() : new THREE.Vector2(0, 0);
    this.zMode = params.zMode === 'normalized' ? 1 : 0; // 0=index, 1=normalized
    this.zBias = params.zBias ?? 0.0;
    this.zClamp = params.zClamp ?? true ? 1 : 0;
    this.srgb = params.srgb ?? false ? 1 : 0;

    // 让标准材质走 USE_MAP 分支（必须），但真正采样由我们接管
    if (!this.map) {
      const dummy = new THREE.Texture();
      dummy.needsUpdate = true;
      this.map = dummy;
    }

    // 是否参与色调映射
    this.toneMapped = params.toneMapped ?? true;

    // uniforms 容器（在 onBeforeCompile 里挂到 shader.uniforms）
    this.userData._u = {
      uMap3D: { value: this._map3D },
      uSliceCount: { value: this.sliceCount },
      uUVScale: { value: this.uvScale },
      uUVOffset: { value: this.uvOffset },
      uZMode: { value: this.zMode },
      uZBias: { value: this.zBias },
      uZClamp: { value: this.zClamp },
      uSRGB: { value: this.srgb }
    };

    // 如果传入了 3D 贴图，做下基础包裹设置
    if (this._map3D && this._map3D.isData3DTexture) {
      this._map3D.wrapR = THREE.ClampToEdgeWrapping;
      this._map3D.wrapS = THREE.RepeatWrapping;
      this._map3D.wrapT = THREE.RepeatWrapping;
      this._map3D.needsUpdate = true;
    }
  }

  // --------- 可读写属性（便于外部热更新） ---------
  get map3D() {
    return this._map3D;
  }

  set map3D(tex) {
    this._map3D = tex;
    if (this.userData._u) this.userData._u.uMap3D.value = tex;
    if (tex && tex.isData3DTexture) {
      this.sliceCount = tex.depth;
      if (this.userData._u) this.userData._u.uSliceCount.value = this.sliceCount;
      tex.wrapR = THREE.ClampToEdgeWrapping;
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.needsUpdate = true;
    }
  }

  set3DUV(scale = new THREE.Vector2(1, 1), offset = new THREE.Vector2(0, 0)) {
    this.uvScale.copy(scale);
    this.uvOffset.copy(offset);
    const u = this.userData._u;
    if (u) {
      u.uUVScale.value = this.uvScale;
      u.uUVOffset.value = this.uvOffset;
    }
  }

  set3DZ({ mode = 'index', bias = 0.0, clamp = true } = {}) {
    this.zMode = mode === 'normalized' ? 1 : 0;
    this.zBias = bias;
    this.zClamp = clamp ? 1 : 0;
    const u = this.userData._u;
    if (u) {
      u.uZMode.value = this.zMode;
      u.uZBias.value = this.zBias;
      u.uZClamp.value = this.zClamp;
    }
  }

  set3DSRGB(flag) {
    this.srgb = flag ? 1 : 0;
    const u = this.userData._u;
    if (u) u.uSRGB.value = this.srgb;
  }

  // --------- 着色器注入 ----------
  onBeforeCompile(shader) {
    // 1) 合并 uniforms
    Object.assign(shader.uniforms, this.userData._u);

    // 2) 片元着色器最顶部插入宏/扩展（一定要在任何代码之前）
    const header = `
  #ifdef GL_ES
  precision highp float;
  precision highp sampler3D;
  #endif
  
  // WebGL2 (GLSL 300 es) 用 texture()
  // WebGL1 + OES_texture_3D 用 texture3D()
  #if __VERSION__ >= 300
    #define TEX3D texture
  #else
    #ifdef GL_OES_texture_3D
      #extension GL_OES_texture_3D : enable
      #define TEX3D texture3D
    #else
      #error "3D textures require WebGL2 or GL_OES_texture_3D"
    #endif
  #endif
  
  // 避免自定义函数带来的兼容问题
  #define SATURATE(x) clamp((x), 0.0, 1.0)
  `;
    shader.fragmentShader = header + shader.fragmentShader;

    // 3) 顶点：声明 attribute + 传递
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         attribute float ${this.attrName};
         varying float vFloor;
        `
      )
      .replace(
        '#include <uv_vertex>',
        `#include <uv_vertex>
         vFloor = ${this.attrName};
        `
      );

    // 4) 片元：声明 3D 纹理与工具（去掉 saturate 函数，改用宏）
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
         uniform sampler3D uMap3D;
         uniform float uSliceCount;
         uniform vec2  uUVScale;
         uniform vec2  uUVOffset;
         uniform int   uZMode;   // 0=index, 1=normalized
         uniform float uZBias;
         uniform int   uZClamp;  // bool
         uniform int   uSRGB;    // bool
         varying float vFloor;
         // sRGB -> 线性（仅颜色体时启用）
         vec3 toLinear(vec3 c){ return pow(c, vec3(2.2)); }
        `
      )
      .replace(
        '#include <map_fragment>',
        /* glsl */ `
        #ifdef USE_MAP
          // 基础 UV（tile/offset）
          vec2 uv2d = vMapUv * uUVScale + uUVOffset;
  
          // 计算 z：索引 or 归一化
          float z;
          if (uZMode == 0) {
            float idx = vFloor + 0.5 + uZBias;   // 索引 +0.5 取层中心
            z = idx / max(uSliceCount, 1.0);
          } else {
            z = vFloor + uZBias;                 // 已经 0..1
          }
          if (uZClamp == 1) z = SATURATE(z);
  
          // 3D 采样（统一用 TEX3D 宏）
          vec4 sampledDiffuseColor = TEX3D(uMap3D, vec3(uv2d, z));
  
          // 如为 sRGB，转线性以契合 PBR 流程
          if (uSRGB == 1) sampledDiffuseColor.rgb = toLinear(sampledDiffuseColor.rgb);
  
          diffuseColor *= sampledDiffuseColor;
        #endif
        `
      );

    // 5) 保存引用
    this.userData._shader = shader;
  }

  // 确保 Program 缓存区分不同自定义参数（避免错复用）
  customProgramCacheKey() {
    return [
      'Floor3DStandardMaterial',
      this.attrName,
      this.zMode,
      this.zClamp,
      this.srgb,
      this.sliceCount,
      // 版本变化时可手动 bump
      'v1'
    ].join('|');
  }

  // ------- clone/copy 支持（重要：three 会用到） -------
  copy(source) {
    super.copy(source);
    this.attrName = source.attrName;
    this.sliceCount = source.sliceCount;
    this.uvScale.copy(source.uvScale);
    this.uvOffset.copy(source.uvOffset);
    this.zMode = source.zMode;
    this.zBias = source.zBias;
    this.zClamp = source.zClamp;
    this.srgb = source.srgb;
    this.map3D = source.map3D; // 触发 setter，更新 uniforms
    return this;
  }

  clone() {
    return new this.constructor().copy(this);
  }

  // 可选：导出到 JSON（简化示例）
  toJSON(meta) {
    const data = super.toJSON(meta);
    data.object.attrName = this.attrName;
    data.object.sliceCount = this.sliceCount;
    data.object.uvScale = this.uvScale.toArray();
    data.object.uvOffset = this.uvOffset.toArray();
    data.object.zMode = this.zMode;
    data.object.zBias = this.zBias;
    data.object.zClamp = this.zClamp;
    data.object.srgb = this.srgb;
    // map3D 的二进制通常不直写 JSON，这里只做占位
    return data;
  }
}
