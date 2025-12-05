// TextureArrayToDataArray_FitOrColor.js
import * as THREE from 'three';

export default class TextureArrayToDataArray {
  /**
   * @param {{width:number,height:number, fit?:'cover'|'containEdge'|'stretch', storeSRGB?:boolean}} opts
   */
  constructor({ width, height, fit = 'cover', storeSRGB = true }) {
    this.W = width;
    this.H = height;
    this.fit = fit;
    this.storeSRGB = storeSRGB;

    // 使用原生 Canvas 做缩放
    this.canvas = document.createElement('canvas');
    this.canvas.width = this.W;
    this.canvas.height = this.H;
    this.ctx = this.canvas.getContext('2d');

    // 预分配切片 buffer（每层 W*H*4）
    this.sliceBuffer = new Uint8Array(this.W * this.H * 4);
  }

  /**
   * @param {THREE.Texture[]|string[]|number[]|THREE.Color[]} inputs - 可以是纹理数组，或颜色字符串数组
   * @returns {{volume: THREE.DataArrayTexture, data: Uint8Array}}
   */
  // eslint-disable-next-line sonarjs/cognitive-complexity
  build(inputs) {
    const D = inputs.length;
    const data = new Uint8Array(this.W * this.H * D * 4);

    // 检测是不是颜色数组（第一个是字符串/数字/Color 就认为是颜色）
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
        for (let i = 0; i < sliceSize; i += 4) {
          const idx = z * sliceSize + i;
          data[idx + 0] = r;
          data[idx + 1] = g;
          data[idx + 2] = b;
          data[idx + 3] = a;
        }
      }
    } else {
      // -------- 纹理模式：2D Texture 用 canvas 缩放，1x1 DataTexture 直接按颜色填 --------
      const sliceSize = this.W * this.H * 4;

      for (let z = 0; z < D; z += 1) {
        const tex = inputs[z];
        // eslint-disable-next-line no-continue
        if (!tex) continue;

        // 情况 A：DataTexture（包括你说的“纯白 DataTexture”）
        if (tex.isDataTexture && tex.image && tex.image.data) {
          const img = tex.image;
          const w = img.width || 1;
          const h = img.height || 1;
          const src = img.data;

          // 重点：兼容 1x1 纯色 DataTexture —— 整层填充这个颜色
          if (w === 1 && h === 1 && src.length >= 3) {
            const r = src[0];
            const g = src[1];
            const b = src[2];
            const a = src.length >= 4 ? src[3] : 255;

            for (let i = 0; i < sliceSize; i += 4) {
              const idx = z * sliceSize + i;
              data[idx + 0] = r;
              data[idx + 1] = g;
              data[idx + 2] = b;
              data[idx + 3] = a;
            }
            // eslint-disable-next-line no-continue
            continue;
          }

          // 如果以后你有更大尺寸的 DataTexture，可以在这里加 CPU 版缩放逻辑
          console.warn(
            '[TextureArrayToDataArray] slice',
            z,
            '是非 1x1 的 DataTexture，目前未实现插值缩放，先当 1x1 处理。'
          );

          const r = src[0] ?? 255;
          const g = src[1] ?? 255;
          const b = src[2] ?? 255;
          const a = src[3] ?? 255;
          for (let i = 0; i < sliceSize; i += 4) {
            const idx = z * sliceSize + i;
            data[idx + 0] = r;
            data[idx + 1] = g;
            data[idx + 2] = b;
            data[idx + 3] = a;
          }
          // eslint-disable-next-line no-continue
          continue;
        }

        // 情况 B：标准 2D Texture（TextureLoader 加载的，有 image）
        let img = null;

        if (tex.isTexture && tex.image) {
          img = tex.image;
        } else if (
          (typeof HTMLImageElement !== 'undefined' && tex instanceof HTMLImageElement) ||
          (typeof HTMLCanvasElement !== 'undefined' && tex instanceof HTMLCanvasElement) ||
          (typeof ImageBitmap !== 'undefined' && tex instanceof ImageBitmap) ||
          (typeof OffscreenCanvas !== 'undefined' && tex instanceof OffscreenCanvas)
        ) {
          img = tex;
        }

        if (!img) {
          console.warn(
            '[TextureArrayToDataArray] slice',
            z,
            '既不是可用的 2D Texture，也不是 DataTexture/原生图片，跳过：',
            tex
          );
          // eslint-disable-next-line no-continue
          continue;
        }

        const iw = img.width || this.W;
        const ih = img.height || this.H;

        // 每层前清空画布
        this.canvas.width = this.W;
        this.canvas.height = this.H;
        const { ctx } = this;
        ctx.clearRect(0, 0, this.W, this.H);

        // 缩放模式：stretch / cover / containEdge
        if (this.fit === 'stretch') {
          ctx.drawImage(img, 0, 0, this.W, this.H);
        } else {
          const rW = this.W / iw;
          const rH = this.H / ih;
          const scale = this.fit === 'cover' ? Math.max(rW, rH) : Math.min(rW, rH);
          const drawW = iw * scale;
          const drawH = ih * scale;
          const dx = (this.W - drawW) / 2;
          const dy = (this.H - drawH) / 2;
          ctx.drawImage(img, dx, dy, drawW, drawH);
        }

        const imageData = ctx.getImageData(0, 0, this.W, this.H);
        const src = imageData.data;
        data.set(src, z * sliceSize);
      }

      // 和你之前一样：用完就释放原来的贴图（如果不想销毁，这里可以去掉）
      inputs.forEach((tex) => {
        if (tex && tex.dispose) {
          tex.dispose();
        }
      });
    }

    // -------- 输出 DataArrayTexture --------
    const volume = new THREE.DataArrayTexture(data, this.W, this.H, inputs.length);
    if (volume.colorSpace !== undefined && this.storeSRGB) {
      volume.colorSpace = THREE.SRGBColorSpace;
    }
    volume.format = THREE.RGBAFormat;
    volume.type = THREE.UnsignedByteType;
    volume.unpackAlignment = 1;
    volume.wrapS = THREE.RepeatWrapping;
    volume.wrapT = THREE.RepeatWrapping;
    volume.minFilter = THREE.LinearFilter;
    volume.magFilter = THREE.LinearFilter;
    volume.needsUpdate = true;

    return { volume, data };
  }

  dispose() {
    // 现在没有 RT/Scene/Material，可以简单释放引用
    this.canvas = null;
    this.ctx = null;
  }
}
