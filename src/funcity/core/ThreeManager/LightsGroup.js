/*
 * @Author: 苏东鹏
 * @Date: 2023-11-28 10:57:06
 * @LastEditors: cy
 * @LastEditTime: 2024-02-26 15:34:55
 * @Description: 灯光组 初始化
 */
/* eslint-disable class-methods-use-this */

import * as THREE from 'three';
// const { THREE } = window;

const {
  Group,
  HemisphereLight,
  AmbientLight,
  SpotLight,
  SpotLightHelper,
  Object3D,
  PointLight,
  PointLightHelper,
  DirectionalLight,
  DirectionalLightHelper
} = THREE;
/**
 * 环境光	均匀照亮整个场景
 * 半球光	天空颜色和地板颜色之间的渐变光，照亮整个场景
 * 定向光	相互平行的太阳光线，无论位置如何，都具有无限范围
 * 点光源	无限小灯笼，从其位置向各个方向照明
 * 聚光灯	手电筒，锥形从亮到暗
 * 矩形区域光	摄影棚灯
 * 性能成本  AmbientLight < HemisphereLight < DirectionalLight < PointLight < SpotLight < RectAreaLight
 */
export default class LightsGroup {
  /**
   * @description 光源调节
   * @param {object} opts - 光源调节参数
   * @param {ftthree.Scene} opts.scene - 场景
   * @param {Array} opts.data - 灯光数组
   */
  constructor(data) {
    this.lightGroup = new Group();
    this.lightGroup.name = 'lightGroup';
    return data && data.length !== 0 ? this.initLights(data) : this.lightGroup;
  }

  /**
   * @description 半球光  天空颜色和地板颜色之间的渐变光，照亮整个场景
   * @param {string} skyColor - 天空颜色
   * @param {string} groundColor - 地板颜色
   * @param {number} intensity - 强度
   */
  addHemisphereLight({ skyColor, groundColor, intensity, tabsName }) {
    const hemiLight = new HemisphereLight(
      skyColor || 0xffffff,
      groundColor || 0x888888,
      intensity || 0.2
    );
    hemiLight.name = tabsName || 'hemiLight';
    this.lightGroup.add(hemiLight);
  }

  /**
   * @description 环境光	均匀照亮整个场景
   * @param {object} options -  环境光参数
   * @param {boolean} options.visible - 是否开启
   * @param {number} options.intensity - 强度
   * @param {number} options.color - 环境光颜色
   * @param {string} options.tabsName - BI环境光名称
   */
  addAmientLight({ visible, intensity, color, tabsName }) {
    const ambientLight = new AmbientLight(color); // soft white light
    ambientLight.name = 'ambientLight';
    ambientLight.intensity = intensity;
    if (visible !== undefined) ambientLight.visible = visible;
    if (tabsName) ambientLight.name = tabsName;
    this.lightGroup.add(ambientLight);
  }

  /**
   * @description 添加聚光灯  手电筒，锥形从亮到暗
   * @param {object} opts - 聚光灯
   * @param {string} opts.name - 灯名称
   * @param {string} opts.tabsName - BI灯名称
   * @param {string} opts.color - 颜色
   * @param {number} opts.intensity - 强度
   * @param {Array} opts.position - 位置
   * @param {boolean} opts.isCastShadow - 是否接受阴影
   * @param {number} opts.distance - 光线从亮到暗的范围
   * @param {boolean} opts.isHelper - 是否开启灯光辅助
   * @param {number} opts.normalBias - 法线阴影偏移
   * @param {number} opts.bias - 阴影偏移
   * @param {Array} opts.target - 目标位置
   * @param {number} opts.mapSize - 阴影质量，默认4096
   * @param {number} opts.angle - 平面，光锥末端的宽度，以弧度为单位
   * @param {number} opts.radius - 阴影半径
   * @param opts.decay - 灯光衰减程度
   */
  addSpotLight({
    name,
    tabsName,
    color,
    intensity,
    position,
    isCastShadow,
    distance,
    isHelper,
    normalBias,
    bias,
    angle,
    target,
    mapSize,
    radius,
    decay = 1
  }) {
    let spotLightHelper = null;
    const spotLight = new SpotLight(color, intensity);
    spotLight.name = name || tabsName;
    spotLight.position.set(...position);
    spotLight.angle = angle || 0.68; // 光锥末端的宽度，以弧度为单位
    spotLight.penumbra = 0.62; // 光锥形状边缘的锐度，1 最锐利
    spotLight.decay = 1; // 光线在远处变暗的速度，通常设置为 1 让距离决定光线衰减
    spotLight.distance = distance; // 光线从亮到暗的范围
    spotLight.castShadow = isCastShadow;
    if (isCastShadow) {
      // eslint-disable-next-line no-param-reassign
      mapSize = this.getLightShadowMapSize(mapSize);
      spotLight.shadow.mapSize.width = mapSize[0] || 2048;
      spotLight.shadow.mapSize.height = mapSize[1] || 2048;
      spotLight.shadow.camera.near = 60;
      spotLight.shadow.camera.far = distance || 8192;
      spotLight.shadow.focus = 0.2;
      // 为解决暗影问题 0.00 <---> 0.05 最好的区间
      spotLight.shadow.bias = bias || 0; // 平面
      spotLight.shadow.normalBias = normalBias || 0; // 圆形表面，缩小受影响的网格，使其不会在自身上投射阴影
      spotLight.shadow.radius = radius || 1;
      spotLight.shadow.decay = decay;
    }
    if (isHelper) {
      spotLightHelper = new SpotLightHelper(spotLight);
      spotLightHelper.name = 'spotLightHelper';
      this.lightGroup.add(spotLightHelper);
    }
    if (target) {
      // const { x: x1, y: y1, z: z1 } = target;
      const targetObject = new Object3D();
      targetObject.name = 'spotLightTarget';
      targetObject.position.set(...target);
      this.lightGroup.add(targetObject);
      spotLight.target = targetObject;
      if (spotLightHelper) {
        setTimeout(() => {
          spotLightHelper.update();
        }, 1000);
      }
    }
    this.lightGroup.add(spotLight);
  }

  /**
   * @description 获取BI mapSize
   * @param mapSize
   * @param {number|string|Array} opts.mapSize - 阴影质量
   */
  getLightShadowMapSize(mapSize) {
    if (typeof mapSize === 'string' && mapSize.includes(',')) {
      // eslint-disable-next-line no-param-reassign
      mapSize = mapSize.split(',').map(Number);
    } else if (typeof mapSize === 'number') {
      // eslint-disable-next-line no-param-reassign
      mapSize = [mapSize, mapSize];
    } else if (mapSize === undefined) {
      // eslint-disable-next-line no-param-reassign
      mapSize = [2048, 2048];
    }
    return mapSize;
  }

  /**
   * @description 添加点光源 无限小灯笼，从其位置向各个方向照明
   * @param {object} opts - 点光源参数
   * @param {string} opts.name - 灯名称
   * @param {string} opts.tabsName - BI灯名称
   * @param {string} opts.color - 颜色
   * @param {number} opts.intensity - 强度
   * @param {Array} opts.position - 位置
   * @param {boolean} opts.isCastShadow - 是否接受阴影
   * @param {number} opts.distance - 光线从亮到暗的范围
   * @param {boolean} opts.isHelper - 是否开启灯光辅助
   * @param {number|string|Array} opts.mapSize - 阴影质量
   * @param {number} opts.normalBias - 法线阴影偏移
   * @param {number} opts.bias - 阴影偏移
   * @param {number} opts.radius - 阴影半径
   */
  addPointLight({
    name,
    tabsName,
    intensity,
    distance,
    color,
    position,
    isCastShadow,
    isHelper,
    mapSize,
    bias,
    normalBias,
    radius
  }) {
    const pointLight = new PointLight(color, intensity, distance);
    pointLight.name = name || tabsName;
    pointLight.position.set(...position);
    pointLight.castShadow = isCastShadow;

    if (isCastShadow) {
      // eslint-disable-next-line no-param-reassign
      mapSize = this.getLightShadowMapSize(mapSize);
      pointLight.shadow.mapSize.width = mapSize[0] || 2048;
      pointLight.shadow.mapSize.height = mapSize[1] || 2048;
      pointLight.shadow.camera.near = 60;
      pointLight.shadow.camera.far = distance || 8192;
      // 为解决暗影问题 0.00 <---> 0.05 最好的区间
      pointLight.shadow.bias = bias || 0; // 平面
      pointLight.shadow.normalBias = normalBias || 0; // 圆形表面，缩小受影响的网格，使其不会在自身上投射阴影
      pointLight.shadow.radius = radius || 1;
    }
    if (isHelper) {
      const pointLightHelper = new PointLightHelper(pointLight, distance);
      pointLightHelper.name = 'pointLightHelper';
      this.lightGroup.add(pointLightHelper);
    }
    this.lightGroup.add(pointLight);
  }

  /**
   * @description 添加平行光
   * @param {object} opts - 平行光参数
   * @param {string} opts.name - 灯名称
   * @param {string} opts.color - 颜色
   * @param {number} opts.intensity - 强度
   * @param {Array} opts.position - 位置
   * @param {boolean} opts.isCastShadow - 是否接受阴影
   * @param {number} opts.distance - 光线从亮到暗的范围
   * @param {boolean} opts.isHelper - 是否开启灯光辅助
   */
  addDirectionalLight({ tabsName, intensity, color, position, isCastShadow, isHelper }) {
    const directionalLight = new DirectionalLight(color, intensity);
    directionalLight.name = tabsName || 'directionalLight';
    directionalLight.position.set(...position);
    directionalLight.castShadow = isCastShadow;
    if (isHelper) {
      const directionalLightHelper = new DirectionalLightHelper(directionalLight, 1000);
      directionalLightHelper.name = 'directionalLightHelper';
      this.lightGroup.add(directionalLightHelper);
    }
    this.lightGroup.add(directionalLight);
  }

  initLights(data) {
    data.map((light) => {
      switch (light.type) {
        case 'ambientLight':
          this.addAmientLight(light);
          break;
        case 'hemiLight':
          this.addHemisphereLight(light);
          break;
        case 'spotLight':
          this.addSpotLight(light);
          break;
        case 'pointLight':
          this.addPointLight(light);
          break;
        case 'directionalLight':
          this.addDirectionalLight(light);
          break;
        default:
          break;
      }
      return light;
    });

    return this.lightGroup;
  }

  reload(data) {
    this.initLights(data);
  }

  clear() {
    this.lightGroup.clear();
  }
}
