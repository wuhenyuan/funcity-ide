/* eslint-disable no-unused-expressions */
/* eslint-disable class-methods-use-this */
/* eslint-disable no-param-reassign */
/*
 * @Author: 苏东鹏
 * @Date: 2023-11-24 15:30:56
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-05-22 16:41:47
 * @Description: GroupGLLayer 特效管理
 */
export default class PostEffect {
  constructor(map) {
    this.enable = true;
    this.antialias = {
      enable: true, // 是否开启FXAA后处理
      taa: true // 是否开启taa后处理
    };
    this.ssr = {
      enable: false // 是否开启屏幕空间反射
    };
    this.ssao = {
      enable: false, // 是否开启环境光遮蔽
      bias: 0.03, // 阴影偏移值，越大，阴影就越清晰，0.05 - 1
      radius: 0.08, // 遮蔽半径，越大，阴影就越清晰， 0.05 - 1
      intensity: 1.5 // 强度因子， 0.1 - 5
    };
    this.sharpen = {
      enable: false, // 是否开启锐化
      factor: 0.2 // 强度因子，0 - 1
    };
    this.bloom = {
      enable: true, // 是否开启泛光
      factor: 1, // 强度因子 0.1 - 5
      threshold: 0, // 最小阈值（亮度低于阈值的区域不发光） 0 - 1
      radius: 1 // 泛光半径 0.1 - 4
    };
    this.outline = {
      enable: false // 是否开启高亮后处理
    };
    const layer = map.getLayer('group');
    if (!layer) return undefined;
    Object.defineProperty(this, '_layer', {
      value: layer,
      enumerable: false,
      writable: false,
      configurable: false
    });
    // return new Proxy(this, {
    //   get: (target, property) => target[property],
    //   set: (target, property, value) => {
    //     const sceneConfig = this._layer.getSceneConfig();
    //     if (property === 'enable') {
    //       target[property] = value;
    //     }
    //     if (PostEffect.isEqualArr(Object.keys(value), Object.keys(target[property]))) {
    //       target[property] = value;
    //     }
    //     this._layer.setSceneConfig(
    //       Object.assign(sceneConfig, {
    //         postProcess: target
    //       })
    //     );
    //     return true;
    //   }
    // });
  }

  updateSceneConfig(item) {
    const sceneConfig = this._layer.getSceneConfig();
    const { postProcess } = sceneConfig;
    Object.assign(postProcess, item);
    this._layer.setSceneConfig(sceneConfig);
  }

  setSceneConfig(config) {
    const sceneConfig = this._layer.getSceneConfig();
    sceneConfig.postProcess = config;
    this._layer.setSceneConfig(sceneConfig);
  }

  static isEqualArr(arr1, arr2) {
    const set1 = new Set(arr1);
    const set2 = new Set(arr2);
    if (set1.size !== set2.size) {
      return false;
    }
    // eslint-disable-next-line no-restricted-syntax
    for (const item of set1) {
      if (!set2.has(item)) {
        return false;
      }
    }
    return true;
  }
}
