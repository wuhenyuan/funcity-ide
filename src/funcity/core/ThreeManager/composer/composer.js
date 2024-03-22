/* eslint-disable import/extensions */
/*
 * @Author: wenrongz 2920356983@qq.com
 * @Date: 2022-05-07 15:08:52
 * @LastEditors: cy
 * @LastEditTime: 2024-03-21 16:04:04
 * @FilePath: \ftthree\src\Postprocessing\composer.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */

import { EffectComposer, EffectPass, SelectiveBloomEffect, BlendFunction } from 'postprocessing';

class Composer {
  constructor(sceneObj, opts) {
    this.sceneObj = sceneObj;
    Object.assign(this, sceneObj);
    this.composer = null;
    this.setPostProcessing(opts);
  }

  setPostProcessing(opts) {
    const {
      enabled,
      bloomRadius, // 泛光半径
      bloomStrength, // 泛光强度
      bloomEnable, // 是否开启泛光
      bloomThreshold
    } = opts;
    this.composerEnabled = enabled || false;
    this.enableComposer(this.composerEnabled);
    this.enableBloom(bloomEnable, bloomRadius, bloomStrength, bloomThreshold);
  }

  /**
   * @description 是否开启后处理效果合成器
   * @param {boolean} enable
   */
  enableComposer(enable) {
    if (enable && !this.composer) {
      this.composer = new EffectComposer(this.renderer);
      this.renderPass = new EffectPass(this.camera);
      this.composer.addPass(this.renderPass);
    }
  }

  /**
   * @description 开启泛光
   * @param {boolean} bloomEnable -是否开启泛光
   * @param {number} bloomRadius - 泛光半径
   * @param {number} bloomStrength - 泛光强度
   * @param {number}  bloomThreshold - 泛光线性衰减程度
   */
  enableBloom(bloomEnable, bloomRadius, bloomStrength, bloomThreshold) {
    if (bloomEnable && !this.BloomEffect && this.composer) {
      const effect = new SelectiveBloomEffect(this.sceneObj.scene, this.sceneObj.camera, {
        blendFunction: BlendFunction.ADD,
        mipmapBlur: true,
        luminanceThreshold: bloomThreshold,
        luminanceSmoothing: 0.2,
        intensity: bloomStrength
      });
      effect.inverted = true;
      effect.mipmapBlurPass.radius = bloomRadius;
      this.BloomEffect = effect;
      this.renderPass.setEffects([effect]);
    }
    if (this.BloomEffect) {
      this.BloomEffect.enabled = bloomEnable;
    }
  }

  /**
   * @description 是否开启泛光
   * @param {boolean} bloomEnable - 是否开启
   */
  setBloomPassEnabled(bloomEnable) {
    if (this.unrealBloomPass) {
      this.unrealBloomPass.enabled = bloomEnable;
      this.outputUnrealBloomPass.enabled = bloomEnable; // 同时关闭输出泛光通道
    }
  }

  /**
   * @description 设置泛光半径
   * @param {number} bloomRadius - 泛光半径
   */
  setBloomRadius(bloomRadius) {
    if (this.unrealBloomPass) {
      this.unrealBloomPass.radius = bloomRadius;
    }
  }

  /**
   * @description 设置泛光线性衰减程度
   * @param {number} bloomThreshold - 泛光线性衰减程度
   */
  setBloomThreshold(bloomThreshold) {
    if (this.unrealBloomPass) {
      this.unrealBloomPass.threshold = bloomThreshold;
    }
  }

  /**
   * @description 设置泛光强度
   * @param {number} bloomStrength - 泛光强度
   */
  setBloomStrength(bloomStrength) {
    if (this.unrealBloomPass) {
      this.unrealBloomPass.strength = bloomStrength;
    }
  }
}

export default Composer;
