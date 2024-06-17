/* eslint-disable no-param-reassign */
/*
 * @Author: 苏东鹏
 * @Date: 2023-11-28 10:57:06
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-06-13 18:25:10
 * @Description: 灯光组 初始化
 */
/* eslint-disable class-methods-use-this */

import * as THREE from '../../lib/three144';
// const { THREE } = window;

const {
  Group,
  HemisphereLight,
  AmbientLight,
  SpotLight,
  SpotLightHelper,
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
  constructor(threeLayer, data) {
    this.threeLayer = threeLayer;
    this.lightGroup = new Group();
    this.lightGroup.name = 'lightGroup';
    if (Array.isArray(data)) {
      this.initLights(data);
    }
  }

  /**
   * @description 半球光  天空颜色和地板颜色之间的渐变光，照亮整个场景
   * @param {string} skyColor - 天空颜色
   * @param {string} groundColor - 地板颜色
   * @param {number} intensity - 强度
   */
  addHemisphereLight({ skyColor, groundColor, intensity, tabsName, index }) {
    const hemiLight = new HemisphereLight(
      skyColor || 0xffffff,
      groundColor || 0x888888,
      intensity || 0.2
    );
    hemiLight.name = tabsName || 'hemiLight';
    hemiLight.cid = index;
    this.lightGroup.add(hemiLight);
    return hemiLight;
  }

  /**
   * @description 环境光	均匀照亮整个场景
   * @param {object} options -  环境光参数
   * @param {boolean} options.visible - 是否开启
   * @param {number} options.intensity - 强度
   * @param {number} options.color - 环境光颜色
   * @param {string} options.tabsName - BI环境光名称
   */
  addAmientLight(options) {
    const { intensity, color, tabsName, index, show } = options;
    const ambientLight = new AmbientLight(color); // soft white light
    ambientLight.cid = index;
    ambientLight.name = 'ambientLight';
    ambientLight.intensity = intensity;
    ambientLight.visible = !!show;
    if (tabsName) ambientLight.name = tabsName;
    this.lightGroup.add(ambientLight);
    return ambientLight;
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
    index
  }) {
    let spotLightHelper = null;
    const spotLight = new SpotLight(color, intensity);
    spotLight.name = name || tabsName;
    spotLight.cid = index;

    const threePosition = this.threeLayer.coordinateToVector3(
      [position[0], position[1]],
      position[2]
    );
    spotLight.position.set(threePosition.x, threePosition.y, threePosition.z);

    spotLight.angle = THREE.MathUtils.degToRad(angle) || 0.68; // 光锥末端的宽度，以弧度为单位
    spotLight.penumbra = 0.62; // 光锥形状边缘的锐度，1 最锐利
    // spotLight.decay = 1; // 光线在远处变暗的速度，通常设置为 1 让距离决定光线衰减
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
      // spotLight.shadow.decay = decay;
    }
    if (isHelper) {
      spotLightHelper = new SpotLightHelper(spotLight);
      spotLightHelper.name = 'spotLightHelper';
      spotLightHelper.cid = `${index}-helper`;
      this.lightGroup.add(spotLightHelper);
    }
    if (target) {
      const targetObject = spotLight.target;
      targetObject.name = 'spotLightTarget';
      const targetThreePosition = this.threeLayer.coordinateToVector3(
        [target[0], target[1]],
        target[2]
      );
      targetObject.position.set(
        targetThreePosition.x,
        targetThreePosition.y,
        targetThreePosition.z
      );
      targetObject.updateMatrix();
      // targetObject.cid = `${index}-target`;
      // this.lightGroup.add(targetObject);
      // spotLight.target = targetObject;
      if (spotLightHelper) {
        setTimeout(() => {
          spotLightHelper.update();
        }, 200);
      }
    }
    this.lightGroup.add(spotLight);
    return spotLight;
  }

  switchLightHelper(options) {
    const { index, isHelper, type } = options;
    const helper = this.lightGroup.children.find((v) => v.cid === `${index}-helper`);
    if (helper) {
      helper.visible = isHelper;
    } else {
      this.createLightHelper(type, index, isHelper);
    }
  }

  createLightHelper(type, index, isBool) {
    const light = this.lightGroup.children.find((v) => v.cid === index);
    if (!light) {
      console.warn('该灯光不存在，无法创建辅助');
      return;
    }
    let helper = null;
    switch (type) {
      case 'spotLight':
        helper = new SpotLightHelper(light);
        helper.name = 'spotLightHelper';
        helper.cid = `${index}-helper`;
        this.lightGroup.add(helper);
        break;
      case 'directionalLight':
        helper = new DirectionalLightHelper(light, 1000);
        helper.name = 'directionalLightHelper';
        helper.cid = `${index}-helper`;
        this.lightGroup.add(helper);
        break;
      default:
        break;
    }
    helper.visible = !!isBool;
    setTimeout(() => {
      helper.update();
    }, 200);
    // eslint-disable-next-line consistent-return
    return helper;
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
    radius,
    index
  }) {
    const pointLight = new PointLight(color, intensity, distance);
    pointLight.name = name || tabsName;
    pointLight.cid = index;

    const threePosition = this.threeLayer.coordinateToVector3(
      [position[0], position[1]],
      position[2]
    );
    pointLight.position.set(threePosition.x, threePosition.y, threePosition.z);

    // pointLight.position.set(...position);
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
      pointLightHelper.cid = `${index}-helper`;
      this.lightGroup.add(pointLightHelper);
    }
    this.lightGroup.add(pointLight);
    return pointLight;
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
  addDirectionalLight(config) {
    const { tabsName, intensity, color, target, isCastShadow, isHelper, index, show } = config;
    const directionalLight = new DirectionalLight(color, intensity);
    directionalLight.name = tabsName || 'directionalLight';
    directionalLight.cid = index;

    const threePosition = this.threeLayer.coordinateToVector3([target[0], target[1]], target[2]);
    directionalLight.target.position.set(threePosition.x, threePosition.y, threePosition.z);
    const { pos } = this.getLightPositionAndDisitance(config);
    directionalLight.position.copy(pos);

    // 阴影
    directionalLight.castShadow = isCastShadow;
    this.setLightShadow(directionalLight, config);

    if (isHelper) {
      const directionalLightHelper = new DirectionalLightHelper(directionalLight, 1000);
      directionalLightHelper.name = 'directionalLightHelper';
      directionalLightHelper.cid = `${index}-helper`;
      this.lightGroup.add(directionalLightHelper);
    }
    this.lightGroup.visible = !!show;
    this.lightGroup.add(directionalLight);
    return directionalLight;
  }

  initLights(data) {
    data.forEach((v) => {
      this.addLightByType(v);
    });
    return this.lightGroup;
  }

  // 更新helper位置
  updateHelper(lightConfig) {
    if (!(lightConfig.show && lightConfig.isHelper)) return;
    const lightHelper = this.lightGroup.children.find(
      (v) => v.cid === `${lightConfig.index}-helper`
    );
    // eslint-disable-next-line no-unused-expressions
    lightHelper && lightHelper.update();
  }

  // 设置灯光target位置
  setTargetPosition(light, target) {
    const threePosition = this.threeLayer.coordinateToVector3([target[0], target[1]], target[2]);
    light.target.position.set(threePosition.x, threePosition.y, threePosition.z);
    light.target.updateMatrix();
  }

  // 设置灯光位置
  setLightPosition(light, position) {
    const threePosition = this.threeLayer.coordinateToVector3(
      [position[0], position[1]],
      position[2]
    );
    light.position.set(threePosition.x, threePosition.y, threePosition.z);
    light.updateMatrix();
  }

  setLightShadow(light, lightData) {
    if (!lightData.isCastShadow) return;
    const { distance, radius, bias, focus, shadowArea } = lightData;

    light.shadow.radius = radius;
    light.shadow.bias = bias;
    light.shadow.focus = focus || 1;

    this.setLightShadowMapSize(light, lightData);

    // 大场景增大近平面
    light.shadow.camera.far = distance * 2 || 8000;
    light.shadow.camera.near = Math.max(1, light.shadow.camera.far / 100000);

    const d = Number(shadowArea) || 1024; // 512
    light.shadow.camera.left = -d;
    light.shadow.camera.right = d;
    light.shadow.camera.bottom = -d;
    light.shadow.camera.top = d;

    light.shadow.camera.updateProjectionMatrix();
  }

  // 设置灯光阴影贴图尺寸
  setLightShadowMapSize(light, lightData) {
    // eslint-disable-next-line sonarjs/no-collapsible-if
    if (light.shadow) {
      if (typeof lightData.mapSize === 'string') {
        const mapSize = lightData.mapSize.split(',');
        light.shadow.mapSize.set(Number(mapSize[0]), Number(mapSize[1]));

        if (light.shadow.map) {
          light.shadow.map.dispose();
          light.shadow.map = null;
        }
      }
    }
  }

  // 根据rotateY, rotateX, distance, target获取平行光灯光位置
  getLightPositionAndDisitance(lightData, realTarget) {
    const { rotateY, rotateX, distance, target } = lightData;
    const rRad = THREE.MathUtils.degToRad(rotateY);
    const aRad = THREE.MathUtils.degToRad(rotateX - 90);
    const v = new THREE.Vector3(1, 0, 0);
    const tempQua = new THREE.Quaternion();
    const targetQua = new THREE.Quaternion();
    tempQua.setFromAxisAngle(new THREE.Vector3(0, 0, 1), rRad);
    targetQua.multiply(tempQua);
    tempQua.setFromAxisAngle(new THREE.Vector3(0, 1, 0), aRad);
    targetQua.multiply(tempQua);
    v.applyQuaternion(targetQua);
    v.normalize();
    const tempTarget = realTarget || target;
    const targetThreePosition = this.threeLayer.coordinateToVector3(
      [tempTarget[0], tempTarget[1]],
      tempTarget[2]
    );
    const t = new THREE.Vector3().set(
      targetThreePosition.x,
      targetThreePosition.y,
      targetThreePosition.z
    );
    return {
      pos: t.add(v.multiplyScalar(distance)),
      distance
    };
  }

  // 根据类型添加灯光
  addLightByType(config) {
    const light = config;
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
  }

  // 根据index获取灯光
  getLightByIndex(index) {
    return this.lightGroup.children.find((v) => v.cid === index);
  }

  // 获取灯光相关对象
  getLightRelative(cid) {
    return this.lightGroup.children.filter(
      (light) => cid === light.cid || light.cid === `${cid}-helper` || light.cid === `${cid}-target`
    );
  }

  // 根据cid显示隐藏
  toggleByCid(cid, visible) {
    this.getLightRelative(cid).forEach((l) => {
      l.visible = visible;
    });
  }

  // 根据cid删除对象
  remove(cid) {
    for (let i = this.lightGroup.children.length - 1; i > -1; i -= 1) {
      const light = this.lightGroup.children[i];
      if (cid === light.cid || light.cid === `${cid}-helper` || light.cid === `${cid}-target`) {
        this.lightGroup.remove(light);
      }
    }
  }

  reload(data) {
    this.initLights(data);
  }

  clear() {
    this.lightGroup.clear();
  }
}
