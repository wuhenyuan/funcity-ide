// TextureArrayToData3D_FitOrColor.js
import * as THREE from 'three';

export default class TextureArrayToData3D {
  /**
   * @param {THREE.WebGLRenderer} renderer
   * @param {{width:number,height:number, fit?:'cover'|'containEdge'|'stretch', storeSRGB?:boolean}} opts
   */
  constructor(renderer, { width, height, fit = 'cover', storeSRGB = true }) {
    this.renderer = renderer;
    this.W = width;
    this.H = height;
    this.fit = fit;
    this.storeSRGB = storeSRGB;

    this.rt = new THREE.WebGLRenderTarget(this.W, this.H, {
      format: THREE.RGBAFormat,
      type: THREE.UnsignedByteType,
      depthBuffer: false,
      stencilBuffer: false
    });
    if (this.rt.texture.colorSpace !== undefined && this.storeSRGB) {
      this.rt.texture.colorSpace = THREE.SRGBColorSpace;
    }

    this.scene = new THREE.Scene();
    this.camera = new THREE.OrthographicCamera(
      -this.W / 2,
      this.W / 2,
      this.H / 2,
      -this.H / 2,
      0,
      1
    );

    const geom = new THREE.PlaneGeometry(this.W, this.H);

    const vShader = `
      varying vec2 vUv;
      void main(){
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
      }
    `;
    const fShader = `
      precision highp float;
      uniform sampler2D map;
      uniform vec2  uOutToSrcScale;
      uniform int   uMode; // 0=cover 1=containEdge 2=stretch
      uniform bool  uEncodeSRGB;
      varying vec2 vUv;
      vec3 LinearToSRGB(vec3 c){ return pow(c, vec3(1.0/2.2)); }
      void main(){
        vec2 uvSrc = (vUv - 0.5) * uOutToSrcScale + 0.5;
        if (uMode==1) uvSrc = clamp(uvSrc,0.0,1.0);
        else uvSrc = clamp(uvSrc,-0.5,1.5);
        vec4 texel = texture2D(map, uvSrc);
        vec3 rgb = uEncodeSRGB ? LinearToSRGB(texel.rgb) : texel.rgb;
        gl_FragColor = vec4(rgb,1.0);
      }
    `;
    this.material = new THREE.ShaderMaterial({
      uniforms: {
        map: { value: null },
        uOutToSrcScale: { value: new THREE.Vector2(1, 1) },
        uMode: { value: 0 },
        uEncodeSRGB: { value: this.storeSRGB === true }
      },
      vertexShader: vShader,
      fragmentShader: fShader,
      depthTest: false,
      depthWrite: false,
      transparent: false,
      toneMapped: false
    });
    this.quad = new THREE.Mesh(geom, this.material);
    this.scene.add(this.quad);

    this.sliceBuffer = new Uint8Array(this.W * this.H * 4);
  }

  /**
   * @param {THREE.Texture[]|string[]} inputs - 可以是纹理数组，或颜色字符串数组
   * @returns {{volume: THREE.Data3DTexture, data: Uint8Array}}
   */

  // eslint-disable-next-line sonarjs/cognitive-complexity
  build(inputs) {
    const D = inputs.length;
    const data = new Uint8Array(this.W * this.H * D * 4);

    // 检测是不是颜色数组（第一个是字符串/数字 就认为是颜色）
    const isColorArray =
      typeof inputs[0] === 'string' ||
      typeof inputs[0] === 'number' ||
      inputs[0] instanceof THREE.Color;

    if (isColorArray) {
      // -------- 颜色模式：直接填色 --------
      const color = new THREE.Color();
      const sliceSize = this.W * this.H * 4;
      for (let z = 0; z < D; z += 1) {
        color.set(inputs[z]);
        const r = Math.round(color.r * 255);
        const g = Math.round(color.g * 255);
        const b = Math.round(color.b * 255);
        const a = 255;
        console.log(r, g, b, a);
        for (let i = 0; i < sliceSize; i += 4) {
          data[z * sliceSize + i + 0] = r;
          data[z * sliceSize + i + 1] = g;
          data[z * sliceSize + i + 2] = b;
          data[z * sliceSize + i + 3] = a;
        }
      }
    } else {
      // -------- 纹理模式：按之前的逻辑 --------
      const prevTarget = this.renderer.getRenderTarget();
      const prevClearColor = new THREE.Color();
      const prevClearAlpha = this.renderer.getClearAlpha();
      this.renderer.getClearColor(prevClearColor);
      this.renderer.setClearColor(0xffffff, 1.0);

      for (let z = 0; z < D; z += 1) {
        const tex = inputs[z];
        if (tex) {
          const iw = tex.image?.width || this.W;
          const ih = tex.image?.height || this.H;
          const rW = this.W / iw;
          const rH = this.H / ih;

          if (this.fit === 'stretch') {
            this.material.uniforms.uOutToSrcScale.value.set(this.W / iw, this.H / ih);
            this.material.uniforms.uMode.value = 2;
          } else {
            const scale = this.fit === 'cover' ? Math.max(rW, rH) : Math.min(rW, rH);
            this.material.uniforms.uOutToSrcScale.value.set(
              this.W / (iw * scale),
              this.H / (ih * scale)
            );
            this.material.uniforms.uMode.value = this.fit === 'cover' ? 0 : 1;
          }
          this.material.uniforms.map.value = tex;

          this.renderer.setRenderTarget(this.rt);
          this.renderer.clear(true, false, false);
          this.renderer.render(this.scene, this.camera);
          this.renderer.readRenderTargetPixels(this.rt, 0, 0, this.W, this.H, this.sliceBuffer);
          data.set(this.sliceBuffer, z * this.sliceBuffer.length);
        }
      }
      inputs.forEach((tex) => {
        if (tex) {
          tex.dispose();
        }
      });

      this.renderer.setRenderTarget(prevTarget);
      this.renderer.setClearColor(prevClearColor, prevClearAlpha);
    }
    const volume = new THREE.Data3DTexture(data, this.W, this.H, D);
    volume.colorSpace = THREE.SRGBColorSpace;
    volume.format = THREE.RGBAFormat;
    volume.type = THREE.UnsignedByteType;
    volume.unpackAlignment = 1;
    volume.wrapS = THREE.RepeatWrapping;
    volume.wrapT = THREE.RepeatWrapping;
    volume.wrapR = THREE.ClampToEdgeWrapping;
    volume.needsUpdate = true;

    return { volume, data };
  }

  dispose() {
    this.rt.dispose();
    this.quad.geometry.dispose();
    this.material.dispose();
  }
}
