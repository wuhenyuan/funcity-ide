/* eslint-disable no-param-reassign */

// MaskMixStandardMaterial.js
import * as THREE from 'three';

export default class MaskMixStandardMaterial extends THREE.MeshStandardMaterial {
  /**
   * @param {Object} params
   * @param {THREE.Texture} [params.maskMap]        黑白遮罩贴图（使用 vMapUv）
   * @param {'r'|'g'|'b'|'a'} [params.maskChannel='r'] 遮罩通道
   * @param {number} [params.threshold=0.5]         黑白分界（0..1）
   * @param {number} [params.softness=0.02]         过渡宽度（0=硬切）
   * @param {boolean} [params.invert=false]         是否反相遮罩
   *
   * @param {THREE.Texture} [params.blackMap]       黑侧贴图（可空）
   * @param {THREE.Color|number|string} [params.blackColor=0x000000] 黑侧颜色（当无贴图时用）
   * @param {number} [params.blackOpacity=1]        黑侧透明度
   * @param {boolean} [params.blackSRGB=true]       黑侧贴图是否为 sRGB 颜色
   *
   * @param {THREE.Texture} [params.whiteMap]       白侧贴图（可空）
   * @param {THREE.Color|number|string} [params.whiteColor=0xffffff] 白侧颜色（当无贴图时用）
   * @param {number} [params.whiteOpacity=1]        白侧透明度
   * @param {boolean} [params.whiteSRGB=true]       白侧贴图是否为 sRGB 颜色
   *
   * 其余标准材质参数同 MeshStandardMaterial
   */
  // eslint-disable-next-line sonarjs/cognitive-complexity
  constructor(params = {}) {
    super(params);

    // 确保走 USE_MAP 分支（我们在 map_fragment 里接管）
    if (!this.map) {
      const dummy = new THREE.Texture();
      dummy.needsUpdate = true;
      this.map = dummy;
    }

    // —— 状态与默认值 ——
    this._maskMap = params.maskMap ?? null;
    this.maskChannel = { r: 0, g: 1, b: 2, a: 3 }[params.maskChannel ?? 'r'] ?? 0;
    this.threshold = params.threshold ?? 0.5;
    this.softness = params.softness ?? 0.02;
    this.invert = !!params.invert;

    this._blackMap = params.blackMap ?? null;
    this.blackColor = new THREE.Color(params.blackColor ?? 0x000000);
    this.blackOpacity = params.blackOpacity && params.blackOpacity !== 0 ? params.blackOpacity : 1;
    this.blackSRGB = params.blackSRGB ?? true;

    this._whiteMap = params.whiteMap ?? null;
    this.whiteColor = new THREE.Color(params.whiteColor ?? 0xffffff);
    this.whiteOpacity = params.whiteOpacity && params.whiteOpacity !== 0 ? params.whiteOpacity : 1;
    this.whiteSRGB = params.whiteSRGB ?? true;

    // uniforms 容器
    this.userData._u = {
      uMaskMap: { value: this._maskMap },
      uMaskChannel: { value: this.maskChannel },
      uThreshold: { value: this.threshold },
      uSoftness: { value: this.softness },
      uInvert: { value: this.invert ? 1 : 0 },

      uBlackMap: { value: this._blackMap },
      uBlackColor: { value: this.blackColor.clone() },
      uBlackOpacity: { value: this.blackOpacity },
      uBlackSRGB: { value: this.blackSRGB ? 1 : 0 },

      uWhiteMap: { value: this._whiteMap },
      uWhiteColor: { value: this.whiteColor.clone() },
      uWhiteOpacity: { value: this.whiteOpacity },
      uWhiteSRGB: { value: this.whiteSRGB ? 1 : 0 }
    };

    // defines：根据是否有贴图来切换路径
    this._syncDefines();
  }

  // —— 属性访问器（修改后自动同步 uniform/define） ——
  get maskMap() {
    return this._maskMap;
  }

  set maskMap(tex) {
    this._maskMap = tex;
    if (this.userData._u) this.userData._u.uMaskMap.value = tex;
    this._syncDefines();
  }

  get blackMap() {
    return this._blackMap;
  }

  set blackMap(tex) {
    this._blackMap = tex;
    if (this.userData._u) this.userData._u.uBlackMap.value = tex;
    this._syncDefines();
  }

  get whiteMap() {
    return this._whiteMap;
  }

  set whiteMap(tex) {
    this._whiteMap = tex;
    if (this.userData._u) this.userData._u.uWhiteMap.value = tex;
    this._syncDefines();
  }

  setMaskChannel(ch = 'r') {
    this.maskChannel = Math.floor({ r: 0, g: 1, b: 2, a: 3 }[ch] ?? 0);
    if (this.userData._u) this.userData._u.uMaskChannel.value = this.maskChannel;
  }

  setThreshold(v) {
    this.threshold = v;
    if (this.userData._u) this.userData._u.uThreshold.value = v;
  }

  setSoftness(v) {
    this.softness = v;
    if (this.userData._u) this.userData._u.uSoftness.value = v;
  }

  setInvert(flag) {
    this.invert = !!flag;
    if (this.userData._u) this.userData._u.uInvert.value = this.invert ? 1 : 0;
  }

  setBlackColor(c) {
    this.blackColor.set(c);
    if (this.userData._u) this.userData._u.uBlackColor.value.copy(this.blackColor);
  }

  setBlackOpacity(o) {
    this.blackOpacity = o;
    if (this.userData._u) this.userData._u.uBlackOpacity.value = this.blackOpacity;
  }

  setBlackSRGB(flag) {
    this.blackSRGB = !!flag;
    if (this.userData._u) this.userData._u.uBlackSRGB.value = this.blackSRGB ? 1 : 0;
  }

  setWhiteColor(c) {
    this.whiteColor.set(c);
    if (this.userData._u) this.userData._u.uWhiteColor.value.copy(this.whiteColor);
  }

  setWhiteOpacity(o) {
    this.whiteOpacity = o;
    if (this.userData._u) this.userData._u.uWhiteOpacity.value = this.whiteOpacity;
  }

  setWhiteSRGB(flag) {
    this.whiteSRGB = !!flag;
    if (this.userData._u) this.userData._u.uWhiteSRGB.value = this.whiteSRGB ? 1 : 0;
  }

  _syncDefines() {
    this.defines = this.defines || {};
    this.defines.USE_MASK_MAP = !!this._maskMap;
    this.defines.USE_BLACK_TEX = !!this._blackMap;
    this.defines.USE_WHITE_TEX = !!this._whiteMap;
    this.needsUpdate = true;
  }

  // —— 着色器注入：用 mask 混合两侧颜色/贴图，接管 <map_fragment> ——
  onBeforeCompile(shader) {
    Object.assign(shader.uniforms, this.userData._u);

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
         // 遮罩/黑白侧输入
         uniform sampler2D uMaskMap;
         uniform int       uMaskChannel;
         uniform float     uThreshold;
         uniform float     uSoftness;
         uniform int       uInvert;

         uniform sampler2D uBlackMap;
         uniform vec3      uBlackColor;
         uniform float     uBlackOpacity;
         uniform int       uBlackSRGB;

         uniform sampler2D uWhiteMap;
         uniform vec3      uWhiteColor;
         uniform float     uWhiteOpacity;
         uniform int       uWhiteSRGB;

         // 简单的 sRGB→线性，若你的贴图 encoding 已在 JS 层设定，也可关掉
         vec3 toLinear(vec3 c){ return pow(max(c, vec3(0.0)), vec3(2.2)); }
        `
      )
      .replace(
        '#include <map_fragment>',
        /* glsl */ `
        #ifdef USE_MAP
          // 1) 取遮罩
          float m = 0.0;
          #if defined(USE_MASK_MAP)
            vec4 m4 = texture2D(uMaskMap, vec2(fract(vMapUv.x+0.25),vMapUv.y));
            m = (uMaskChannel==0) ? m4.r :
                (uMaskChannel==1) ? m4.g :
                (uMaskChannel==2) ? m4.b : m4.a;
          #endif
          if (uInvert==1) m = 1.0 - m;

          // 阈值/软过渡
          float edge0 = clamp(uThreshold - uSoftness, 0.0, 1.0);
          float edge1 = clamp(uThreshold + uSoftness, 0.0, 1.0);
          float t = smoothstep(edge0, edge1, m); // 0=黑侧, 1=白侧

          // 2) 黑白两侧取值（贴图优先，否则用颜色）
          vec3 blackRGB = uBlackColor;
          #if defined(USE_BLACK_TEX)
            vec3 texB = texture2D(uBlackMap, vMapUv).rgb;
            blackRGB = (uBlackSRGB==1) ? toLinear(texB) : texB;
          #endif

          vec3 whiteRGB = uWhiteColor; 
          #if defined(USE_WHITE_TEX)
            vec3 texW = texture2D(uWhiteMap, vMapUv).rgb;
            whiteRGB = (uWhiteSRGB==1) ? toLinear(texW) : texW;
          #endif

          vec4 blackColor = vec4(blackRGB, uBlackOpacity);
          vec4 whiteColor = vec4(whiteRGB, uWhiteOpacity);

          // 3) 混合
          vec4 mixedColor =  mix(blackColor, whiteColor, t);

          // 4) 应用到标准流程（乘以 baseColor）
          diffuseColor = mixedColor;
          // diffuseColor = vec4(uBlackColor,1.0);
        #endif
        `
      );

    this.userData._shader = shader;
  }

  // 保证缓存键因自定义选项而不同
  customProgramCacheKey() {
    return [
      'MaskMixStandardMaterial',
      this.defines?.USE_MASK_MAP ? 1 : 0,
      this.defines?.USE_BLACK_TEX ? 1 : 0,
      this.defines?.USE_WHITE_TEX ? 1 : 0,
      this.maskChannel,
      this.invert ? 1 : 0
    ].join('|');
  }

  copy(src) {
    super.copy(src);
    // 状态
    this.maskMap = src.maskMap;
    this.setMaskChannel(['r', 'g', 'b', 'a'][src.maskChannel] ?? 'r');
    this.setThreshold(src.threshold);
    this.setSoftness(src.softness);
    this.setInvert(src.invert);

    this.blackMap = src.blackMap;
    this.setBlackColor(src.blackColor);
    this.setBlackSRGB(src.blackSRGB);

    this.whiteMap = src.whiteMap;
    this.setWhiteColor(src.whiteColor);
    this.setWhiteSRGB(src.whiteSRGB);

    this._syncDefines();
    return this;
  }

  clone() {
    return new this.constructor().copy(this);
  }
}
