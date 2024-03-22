/* eslint-disable import/extensions */
/*
 * @Description:
 * @Autor: xjh
 * @Date: 2021-06-10 11:50:24
 * @LastEditors: cy
 * @LastEditTime: 2024-03-21 15:21:49
 */
import { Vector2, MeshBasicMaterial, ShaderMaterial, Layers } from 'three';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
// import { FXAAShader } from 'three/examples/jsm/shaders/FXAAShader';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';

export default class BloomEffect {
  constructor(opt, viewer) {
    this.viewer = viewer;
    this.initEffect(opt);
  }

  /**
   * @description 创建辉光通道
   * @param canvas
   * @param options
   */
  createUnrealBloomPass(canvas, options) {
    const bloomPass = new UnrealBloomPass(
      new Vector2(canvas.clientWidth, canvas.clientHeight),
      1.5,
      0.4,
      0.85
    );
    const params = options || {
      bloomThreshold: 0,
      bloomStrength: 1, // 辉光强度
      bloomRadius: 0
    };
    bloomPass.threshold = params.bloomThreshold || 0;
    bloomPass.strength = params.bloomStrength;
    bloomPass.radius = params.bloomRadius;
    bloomPass.basic = new MeshBasicMaterial({ color: 0x29ebe2 });
    return bloomPass;
  }

  /**
   * @description 创建后处理辉光通道
   * @param sceneObj
   * @param renderTarget
   * @param options
   */
  createBloomPass(sceneObj, options) {
    const { renderer, canvas } = sceneObj;
    const bloomComposer = new EffectComposer(renderer);
    bloomComposer.renderToScreen = false; // 不渲染到屏幕上
    const bloomPass = createUnrealBloomPass(canvas, options);
    const shaderPass = createShaderPass(bloomComposer);
    return { bloomComposer, bloomPass, shaderPass };
  }

  /**
   * @description 创建图层，用于区分发光物体
   * @param num
   */
  createLayer(num) {
    const layer = new Layers();
    layer.set(num);
    return layer;
  }
}
