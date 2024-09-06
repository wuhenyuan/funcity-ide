/* eslint-disable no-unused-expressions */
/* eslint-disable class-methods-use-this */
/* eslint-disable no-param-reassign */
/*
 * @Author: 苏东鹏
 * @Date: 2023-11-24 15:30:56
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-09-06 11:04:36
 * @Description: GroupGLLayer 特效管理
 */

/**
 * @classdesc
 * PostEffect 类用于处理地图场景的各种后处理效果（如抗锯齿、泛光、环境光遮蔽等）
 */
class PostEffect {
  /**
   * @param {Object} map 地图对象
   */
  constructor(map) {
    /**
     * 是否启用后处理
     * @type {Boolean}
     */
    this.enable = true;
    /**
     * FXAA和TAA抗锯齿配置
     * @type {Object}
     * @property {Boolean} enable 是否启用FXAA抗锯齿
     * @property {Boolean} taa 是否启用TAA抗锯齿
     */
    this.antialias = {
      enable: true,
      taa: true
    };
    /**
     * 屏幕空间反射配置
     * @type {Object}
     * @property {Boolean} enable 是否启用屏幕空间反射
     */
    this.ssr = {
      enable: false
    };
    /**
     * 环境光遮蔽配置
     * @type {Object}
     * @property {Boolean} enable 是否启用环境光遮蔽
     * @property {Number} bias 阴影偏移值，值越大阴影越清晰
     * @property {Number} radius 遮蔽半径，值越大阴影越清晰
     * @property {Number} intensity 遮蔽强度因子
     */
    this.ssao = {
      enable: false, // 是否开启环境光遮蔽
      bias: 0.03, // 阴影偏移值，越大，阴影就越清晰，0.05 - 1
      radius: 0.08, // 遮蔽半径，越大，阴影就越清晰， 0.05 - 1
      intensity: 1.5 // 强度因子， 0.1 - 5
    };
    /**
     * 锐化配置
     * @type {Object}
     * @property {Boolean} enable 是否启用锐化效果
     * @property {Number} factor 锐化强度因子
     */
    this.sharpen = {
      enable: false, // 是否开启锐化
      factor: 0.2 // 强度因子，0 - 1
    };
    /**
     * 泛光配置
     * @type {Object}
     * @property {Boolean} enable 是否启用泛光效果
     * @property {Number} factor 泛光强度因子
     * @property {Number} threshold 泛光亮度阈值
     * @property {Number} radius 泛光半径
     */
    this.bloom = {
      enable: true, // 是否开启泛光
      factor: 1, // 强度因子 0.1 - 5
      threshold: 0, // 最小阈值（亮度低于阈值的区域不发光） 0 - 1
      radius: 1 // 泛光半径 0.1 - 4
    };
    /**
     * 高亮后处理配置
     * @type {Object}
     * @property {Boolean} enable 是否启用高亮效果
     */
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

  /**
   * 更新场景配置
   * @param {Object} item 配置项
   */
  updateSceneConfig(item) {
    const sceneConfig = this._layer.getSceneConfig();
    const { postProcess } = sceneConfig;
    Object.assign(postProcess, item);
    this._layer.setSceneConfig(sceneConfig);
  }

  /**
   * 设置场景配置
   * @param {Object} config 场景配置
   */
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

export default PostEffect;
