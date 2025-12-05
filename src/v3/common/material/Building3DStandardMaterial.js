/* eslint-disable no-param-reassign */

// Floor3DStandardMaterial.js
import * as THREE from 'three';

/**
 * 用 2DArray 贴图替换 MeshStandardMaterial 的 map，并按 attribute `floors` 选片。
 * 支持：索引/归一化两种 floors 语义、UV 缩放/偏移、z 偏置/夹紧、sRGB->线性。
 * map3D / emissiveMap3D / alphaMap3D 现在使用 DataArrayTexture。
 */
export default class Building3DStandardMaterial extends THREE.MeshStandardMaterial {
  /**
   * @param {Object} params
   * @param {THREE.DataArrayTexture} [params.map3D]
   * @param {THREE.DataArrayTexture} [params.emissiveMap3D]
   * @param {THREE.DataArrayTexture} [params.alphaMap3D]
   * @param {number} [params.sliceCount]
   * @param {number} [params.wdsliceCount]
   * @param {string} [params.attrName]        // attribute 名，默认 'floors'
   * @param {string} [params.windowAttrName]  // 窗体 attribute 名，默认 'windowindex'
   * @param {THREE.Vector2} [params.uvScale]
   * @param {THREE.Vector2} [params.uvOffset]
   * @param {THREE.Vector2} [params.wuvScale]
   * @param {THREE.Vector2} [params.wuvOffset]
   * @param {'index'|'normalized'} [params.zMode]
   * @param {number} [params.zBias]
   * @param {boolean} [params.zClamp]
   * @param {boolean} [params.srgb]          // 贴图为 sRGB 颜色数据
   * @param {boolean} [params.emissiveSRGB]
   * @param {string}  [params.alphaChannel]  // 'r'|'g'|'b'|'a'
   * @param {number}  [params.alphaGamma]
   * @param {number}  [params.alphaCutoff]
   * @param {boolean} [params.toneMapped]
   * 以及任意 MeshStandardMaterial 参数
   */
  // eslint-disable-next-line sonarjs/cognitive-complexity
  constructor(params = {}) {
    super();

    // ---------- 配置项 ----------
    this.attrName = params.attrName ?? 'floors';
    this.windowAttrName = params.windowAttrName ?? 'windowindex';

    this._map3D = params.map3D ?? null; // 实际为 DataArrayTexture
    this._emissiveMap3D = params.emissiveMap3D ?? null;
    this._alphaMap3D = params.alphaMap3D ?? null;

    this.sliceCount = params.sliceCount ?? (this._map3D ? this._map3D.depth : 1);

    this.uvScale = params.uvScale ? params.uvScale.clone() : new THREE.Vector2(1, 1);
    this.uvOffset = params.uvOffset ? params.uvOffset.clone() : new THREE.Vector2(0, 0);
    this.wuvScale = params.wuvScale ? params.wuvScale.clone() : new THREE.Vector2(1, 1);
    this.wuvOffset = params.wuvOffset ? params.wuvOffset.clone() : new THREE.Vector2(0, 0);

    this.zMode = params.zMode === 'normalized' ? 1 : 0; // 0=index, 1=normalized
    this.zBias = params.zBias ?? 0.0;
    this.zClamp = params.zClamp ?? true ? 1 : 0;
    this.srgb = params.srgb ?? false ? 1 : 0;

    // ------ 发光 / 透明度配置 ------
    this.emissiveSRGB = params.emissiveSRGB ?? true ? 1 : 0;
    this.wdsliceCount =
      params.wdsliceCount ?? (this._emissiveMap3D ? this._emissiveMap3D.depth : 1);

    this.alphaChannel = Number({ r: 0, g: 1, b: 2, a: 3 }[params.alphaChannel || 'r']);
    this.alphaGamma = params.alphaGamma ?? 1.0;
    this.alphaCutoff = params.alphaCutoff ?? 0.0;

    // 让标准材质走 USE_MAP 分支（必须），但真正采样由我们接管
    const makeDummy = () => {
      const t = new THREE.Texture();
      t.needsUpdate = true;
      return t;
    };
    if (!this.map) this.map = makeDummy();
    if (this._emissiveMap3D && !this.emissiveMap) this.emissiveMap = makeDummy();
    if (this._alphaMap3D && !this.alphaMap) this.alphaMap = makeDummy();

    // 是否参与色调映射
    this.toneMapped = params.toneMapped ?? true;

    // uniforms 容器（在 onBeforeCompile 里挂到 shader.uniforms）
    this.userData._u = {
      uMap3D: { value: this._map3D }, // DataArrayTexture
      uSliceCount: { value: this.sliceCount },
      uWdSliceCount: { value: this.wdsliceCount },
      uUVScale: { value: this.uvScale },
      uUVOffset: { value: this.uvOffset },
      uwUVScale: { value: this.wuvScale },
      uwUVOffset: { value: this.wuvOffset },
      uZMode: { value: this.zMode },
      uZBias: { value: this.zBias },
      uZClamp: { value: this.zClamp },
      uSRGB: { value: this.srgb },

      // emissive
      uEmissiveMap3D: { value: this._emissiveMap3D },
      uEmissiveSRGB: { value: this.emissiveSRGB },

      // alpha
      uAlphaMap3D: { value: this._alphaMap3D },
      uAlphaChannel: { value: this.alphaChannel },
      uAlphaGamma: { value: this.alphaGamma },
      uAlphaCutoff: { value: this.alphaCutoff }
    };

    // 包裹设置（DataArrayTexture）
    const setupArrayTex = (tex) => {
      if (tex && tex.isDataArrayTexture) {
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.needsUpdate = true;
      }
    };
    setupArrayTex(this._map3D);
    setupArrayTex(this._emissiveMap3D);
    setupArrayTex(this._alphaMap3D);
  }

  // --------- 可读写属性（便于外部热更新） ---------
  get map3D() {
    return this._map3D;
  }

  set map3D(tex) {
    this._map3D = tex;
    // 根据需要你可以改成 THREE.SRGBColorSpace
    if (tex && tex.colorSpace !== undefined) tex.colorSpace = 'srgb';
    if (this.userData._u) this.userData._u.uMap3D.value = tex;

    if (tex && tex.isDataArrayTexture) {
      this.sliceCount = tex.depth;
      if (this.userData._u) this.userData._u.uSliceCount.value = this.sliceCount;
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.needsUpdate = true;
    }
  }

  get emissiveMap3D() {
    return this._emissiveMap3D;
  }

  set emissiveMap3D(tex) {
    this._emissiveMap3D = tex;
    const u = this.userData._u;
    if (u) u.uEmissiveMap3D.value = tex;
    if (tex && !this.emissiveMap) {
      const d = new THREE.Texture();
      d.needsUpdate = true;
      this.emissiveMap = d;
    }
    if (tex && tex.isDataArrayTexture) {
      this.wdsliceCount = tex.depth;
      if (this.userData._u) this.userData._u.uWdSliceCount.value = this.wdsliceCount;
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.needsUpdate = true;
    }
  }

  get alphaMap3D() {
    return this._alphaMap3D;
  }

  set alphaMap3D(tex) {
    this._alphaMap3D = tex;
    const u = this.userData._u;
    if (u) u.uAlphaMap3D.value = tex;
    if (tex && !this.alphaMap) {
      const d = new THREE.Texture();
      d.needsUpdate = true;
      this.alphaMap = d;
    }
    if (tex && tex.isDataArrayTexture) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.needsUpdate = true;
    }
  }

  set3DUV(scale = new THREE.Vector2(1, 1), offset = new THREE.Vector2(0, 0)) {
    if (scale) this.uvScale.copy(scale);
    if (offset) this.uvOffset.copy(offset);
    const u = this.userData._u;
    if (u) {
      if (scale) u.uUVScale.value = this.uvScale;
      if (offset) u.uUVOffset.value = this.uvOffset;
    }
  }

  setwind3DUV(scale = new THREE.Vector2(1, 1), offset = new THREE.Vector2(0, 0)) {
    if (scale) this.wuvScale.copy(scale);
    if (offset) this.wuvOffset.copy(offset);
    const u = this.userData._u;
    if (u) {
      if (scale) u.uwUVScale.value = this.wuvScale;
      if (offset) u.uwUVOffset.value = this.wuvOffset;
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

  setEmissiveSRGB(flag) {
    this.emissiveSRGB = flag ? 1 : 0;
    const u = this.userData._u;
    if (u) u.uEmissiveSRGB.value = this.emissiveSRGB;
  }

  setAlphaParams({ channel = 'r', gamma = 1.0, cutoff = 0.0 } = {}) {
    this.alphaChannel = Math.floor({ r: 0, g: 1, b: 2, a: 3 }[channel]);
    this.alphaGamma = gamma;
    this.alphaCutoff = cutoff;
    const u = this.userData._u;
    if (u) {
      u.uAlphaChannel.value = this.alphaChannel;
      u.uAlphaGamma.value = this.alphaGamma;
      u.uAlphaCutoff.value = this.alphaCutoff;
    }
  }

  // --------- 着色器注入 ----------
  onBeforeCompile(shader) {
    super.onBeforeCompile(shader);
    // 1) 合并 uniforms
    Object.assign(shader.uniforms, this.userData._u);

    // 2) 片元着色器最顶部插入宏/扩展（一定要在任何代码之前）
    const header = `
  #ifdef GL_ES
    precision highp float;
    precision highp sampler2DArray;
  #endif

  #if __VERSION__ >= 300
    #define TEX2DARRAY texture
  #else
    #error "Texture2DArray requires WebGL2 / GLSL ES 3.00"
  #endif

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
         attribute float ${this.windowAttrName};
         varying float vWindowFloor;
        `
      )
      .replace(
        '#include <uv_vertex>',
        `#include <uv_vertex>
         vFloor = ${this.attrName};
         vWindowFloor = ${this.windowAttrName};
        `
      );

    // 工具：计算 layer & 2D UV
    const sliceCode = `
    vec2 uv2d = vMapUv * uUVScale + uUVOffset;
    vec2 wuv2d = vMapUv * uwUVScale + uwUVOffset;
    float layer;
    float wLayer;

    if (uZMode == 0) {
      // floors 作为层索引使用（0 ~ sliceCount-1），可加 bias
      layer  = vFloor       + uZBias;
      wLayer = vWindowFloor + uZBias;
    } else {
      // floors 归一化 [0,1]，映射到 [0, sliceCount-1]
      float maxIdx    = max(uSliceCount    - 1.0, 0.0);
      float maxWdIdx  = max(uWdSliceCount  - 1.0, 0.0);
      layer  = vFloor       * maxIdx   + uZBias;
      wLayer = vWindowFloor * maxWdIdx + uZBias;
    }

    if (uZClamp == 1) {
      float maxIdx    = max(uSliceCount    - 1.0, 0.0);
      float maxWdIdx  = max(uWdSliceCount  - 1.0, 0.0);
      layer  = clamp(layer,  0.0, maxIdx);
      wLayer = clamp(wLayer, 0.0, maxWdIdx);
    }
  `;

    // 4) 片元：声明 2DArray 纹理与工具
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
         uniform sampler2DArray uMap3D;
         uniform float uSliceCount;
         uniform float uWdSliceCount;
         uniform vec2  uUVScale;
         uniform vec2  uUVOffset;
         uniform vec2  uwUVScale;
         uniform vec2  uwUVOffset;
         uniform int   uZMode;   // 0=index, 1=normalized
         uniform float uZBias;
         uniform int   uZClamp;  // bool
         uniform int   uSRGB;    // bool
         varying float vFloor;
         varying float vWindowFloor;

         // sRGB -> 线性（仅颜色体时启用）
         vec3 toLinear(vec3 c){ return pow(c, vec3(2.2)); }

         // emissive
         uniform sampler2DArray uEmissiveMap3D;
         uniform int           uEmissiveSRGB; // bool

         // alpha
         uniform sampler2DArray uAlphaMap3D;
         uniform int            uAlphaChannel;
         uniform float          uAlphaGamma;
         uniform float          uAlphaCutoff;
        `
      )
      .replace(
        '#include <map_fragment>',
        /* glsl */ `
        #ifdef USE_MAP
          ${sliceCode}
          // 2DArray 采样（第三个分量为层 index）
          vec4 sampledDiffuseColor = TEX2DARRAY(uMap3D, vec3(uv2d, layer));
  
          // 如为 sRGB，转线性以契合 PBR 流程
          if (uSRGB == 1) sampledDiffuseColor.rgb = toLinear(sampledDiffuseColor.rgb);
  
          diffuseColor *= sampledDiffuseColor;
        #endif
        `
      );

    // emissive：使用同一套 uv2d/wuv2d & layer/wLayer
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <emissivemap_fragment>',
      /* glsl */ `
      #ifdef USE_EMISSIVEMAP
        // 使用之前在 map_fragment 中计算过的 wuv2d / wLayer
        vec3 e = TEX2DARRAY(uEmissiveMap3D, vec3(wuv2d, wLayer)).rgb;
        if (uEmissiveSRGB == 1) e = toLinear(e);
        totalEmissiveRadiance *= e;
      #endif
      `
    );

    // alpha：采样 uAlphaMap3D 的同层
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <alphamap_fragment>',
      /* glsl */ `
      #ifdef USE_ALPHAMAP
        vec4 a4 = TEX2DARRAY(uAlphaMap3D, vec3(uv2d, layer));
        float a = a4[uAlphaChannel];       // 选通道
        a = pow(a, uAlphaGamma);           // 幂曲线
        a = smoothstep(uAlphaCutoff, 1.0, a);
        diffuseColor.a *= a;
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
      'useDataArrayTexture',
      'v2'
    ].join('|');
  }

  // ------- clone/copy 支持 -------
  copy(source) {
    super.copy(source);
    this.attrName = source.attrName;
    this.windowAttrName = source.windowAttrName;
    this.sliceCount = source.sliceCount;
    this.uvScale.copy(source.uvScale);
    this.uvOffset.copy(source.uvOffset);
    this.wuvScale.copy(source.wuvScale);
    this.wuvOffset.copy(source.wuvOffset);
    this.zMode = source.zMode;
    this.zBias = source.zBias;
    this.zClamp = source.zClamp;
    this.srgb = source.srgb;

    this.emissiveSRGB = source.emissiveSRGB;
    this.alphaChannel = source.alphaChannel;
    this.alphaGamma = source.alphaGamma;
    this.alphaCutoff = source.alphaCutoff;

    this.map3D = source.map3D;
    this.emissiveMap3D = source.emissiveMap3D;
    this.alphaMap3D = source.alphaMap3D;
    return this;
  }

  clone() {
    return new this.constructor().copy(this);
  }

  toJSON(meta) {
    const data = super.toJSON(meta);
    data.object.attrName = this.attrName;
    data.object.windowAttrName = this.windowAttrName;
    data.object.sliceCount = this.sliceCount;
    data.object.uvScale = this.uvScale.toArray();
    data.object.uvOffset = this.uvOffset.toArray();
    data.object.wuvScale = this.wuvScale.toArray();
    data.object.wuvOffset = this.wuvOffset.toArray();
    data.object.zMode = this.zMode;
    data.object.zBias = this.zBias;
    data.object.zClamp = this.zClamp;
    data.object.srgb = this.srgb;

    data.object.emissiveSRGB = this.emissiveSRGB;
    data.object.alphaChannel = this.alphaChannel;
    data.object.alphaGamma = this.alphaGamma;
    data.object.alphaCutoff = this.alphaCutoff;

    return data;
  }
}
