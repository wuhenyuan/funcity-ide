/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2025-11-25 10:46:00
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2025-11-25 11:05:38
 * @FilePath: \funcity-ide\src\v3\common\service\Lights\LightsGroup.ts
 * @Description: 灯光组 TypeScript 版本
 */
import * as THREE from 'three';
import { ThreeLayer } from 'maptalks.three';


// 灯光配置接口
export interface LightConfig {
  type: string;
  index: string | number;
  name?: string;
  tabsName?: string;
  color?: string | number;
  intensity?: number;
  position?: number[];
  target?: number[];
  show?: boolean;
  isCastShadow?: boolean;
  isHelper?: boolean;
  distance?: number;
  angle?: number;
  mapSize?: string | number | number[];
  bias?: number;
  normalBias?: number;
  radius?: number;
  focus?: number;
  shadowArea?: number;
  rotateX?: number;
  rotateY?: number;
  skyColor?: string | number;
  groundColor?: string | number;
}

// 环境光配置
export interface AmbientLightConfig extends LightConfig {
  type: 'ambientLight';
}

// 半球光配置
export interface HemisphereLightConfig extends LightConfig {
  type: 'hemiLight';
  skyColor?: string | number;
  groundColor?: string | number;
}

// 聚光灯配置
export interface SpotLightConfig extends LightConfig {
  type: 'spotLight';
  angle?: number;
  penumbra?: number;
  decay?: number;
}

// 点光源配置
export interface PointLightConfig extends LightConfig {
  type: 'pointLight';
  decay?: number;
}

// 平行光配置
export interface DirectionalLightConfig extends LightConfig {
  type: 'directionalLight';
  rotateX?: number;
  rotateY?: number;
}

// 灯光位置和距离结果
export interface LightPositionResult {
  pos: THREE.Vector3;
  distance: number;
}

/**
 * 灯光组类 - 管理场景中的所有灯光
 * 
 * 环境光	均匀照亮整个场景
 * 半球光	天空颜色和地板颜色之间的渐变光，照亮整个场景
 * 定向光	相互平行的太阳光线，无论位置如何，都具有无限范围
 * 点光源	无限小灯笼，从其位置向各个方向照明
 * 聚光灯	手电筒，锥形从亮到暗
 * 矩形区域光	摄影棚灯
 * 性能成本  AmbientLight < HemisphereLight < DirectionalLight < PointLight < SpotLight < RectAreaLight
 */
export class LightsGroup {
  public threeLayer: ThreeLayer;
  public lightGroup: THREE.Group;

  constructor(threeLayer: ThreeLayer, data?: LightConfig[]) {
    this.threeLayer = threeLayer;
    this.lightGroup = new THREE.Group();
    this.lightGroup.name = 'lightGroup';
    if (Array.isArray(data)) {
      this.initLights(data);
    }
  }

  /**
   * 添加半球光 - 天空颜色和地板颜色之间的渐变光，照亮整个场景
   * @param config 半球光配置
   */
  addHemisphereLight(config: HemisphereLightConfig): THREE.HemisphereLight {
    const { skyColor = 0xffffff, groundColor = 0x888888, intensity = 0.2, tabsName, index } = config;
    const hemiLight = new THREE.HemisphereLight(skyColor, groundColor, intensity);
    hemiLight.name = tabsName || 'hemiLight';
    hemiLight.userData = config;
    this.lightGroup.add(hemiLight);
    return hemiLight;
  }

  /**
   * 添加环境光 - 均匀照亮整个场景
   * @param config 环境光配置
   */
  addAmbientLight(config: AmbientLightConfig): THREE.AmbientLight {
    const { intensity, color = 0xffffff, tabsName, index, show } = config;
    const ambientLight = new THREE.AmbientLight(color);
    ambientLight.userData = config;
    ambientLight.name = 'ambientLight';
    if (intensity !== undefined) ambientLight.intensity = intensity;
    ambientLight.visible = !!show;
    if (tabsName) ambientLight.name = tabsName;
    this.lightGroup.add(ambientLight);
    return ambientLight;
  }

  /**
   * 添加聚光灯 - 手电筒，锥形从亮到暗
   * @param config 聚光灯配置
   */
  addSpotLight(config: SpotLightConfig): THREE.SpotLight {
    const {
      name,
      tabsName,
      color = 0xffffff,
      intensity = 1,
      position = [0, 0, 0],
      isCastShadow = false,
      distance = 0,
      isHelper = false,
      normalBias = 0,
      bias = 0,
      angle = 39,
      target,
      mapSize,
      radius = 1,
      index
    } = config;

    let spotLightHelper: THREE.SpotLightHelper | null = null;
    const spotLight = new THREE.SpotLight(color, intensity);
    spotLight.name = name || tabsName || 'spotLight';
    spotLight.userData = config;

    const threePosition = this.threeLayer.coordinateToVector3(
      [position[0], position[1]],
      position[2]
    );
    spotLight.position.set(threePosition.x, threePosition.y, threePosition.z);

    spotLight.angle = THREE.MathUtils.degToRad(angle) || 0.68; // 光锥末端的宽度，以弧度为单位
    spotLight.penumbra = 0.62; // 光锥形状边缘的锐度，1 最锐利
    spotLight.distance = distance; // 光线从亮到暗的范围
    spotLight.castShadow = isCastShadow;

    if (isCastShadow) {
      const shadowMapSize = this.getLightShadowMapSize(mapSize);
      spotLight.shadow.mapSize.width = shadowMapSize[0] || 2048;
      spotLight.shadow.mapSize.height = shadowMapSize[1] || 2048;
      spotLight.shadow.camera.near = 60;
      spotLight.shadow.camera.far = distance || 8192;
      spotLight.shadow.focus = 0.2;
      spotLight.shadow.bias = bias || 0; // 平面
      spotLight.shadow.normalBias = normalBias || 0; // 圆形表面，缩小受影响的网格，使其不会在自身上投射阴影
      spotLight.shadow.radius = radius || 1;
    }

    if (isHelper) {
      spotLightHelper = new THREE.SpotLightHelper(spotLight);
      spotLightHelper.name = 'spotLightHelper';
      spotLightHelper.userData.index = `${index}-helper`;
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

      if (spotLightHelper) {
        setTimeout(() => {
          spotLightHelper.update();
        }, 200);
      }
    }

    this.lightGroup.add(spotLight);
    return spotLight;
  }

  /**
   * 切换灯光辅助显示
   * @param config 灯光配置
   */
  switchLightHelper(config: LightConfig): void {
    const { index, isHelper, type } = config;
    const helper = this.lightGroup.children.find((v) => v.userData.index === `${index}-helper`);
    if (helper) {
      helper.visible = !!isHelper;
    } else {
      this.createLightHelper(type!, index, !!isHelper);
    }
  }

  /**
   * 创建灯光辅助
   * @param type 灯光类型
   * @param index 灯光索引
   * @param isBool 是否显示
   */
  createLightHelper(type: string, index: string | number, isBool: boolean): THREE.Object3D | null {
    const light = this.lightGroup.children.find((v) => v.userData.index === index);
    if (!light) {
      console.warn('该灯光不存在，无法创建辅助');
      return null;
    }

    let helper: THREE.Object3D | null = null;
    switch (type) {
      case 'spotLight':
        helper = new THREE.SpotLightHelper(light as THREE.SpotLight);
        helper.name = 'spotLightHelper';
        helper.userData.index = `${index}-helper`;
        this.lightGroup.add(helper);
        break;
      case 'directionalLight':
        helper = new THREE.DirectionalLightHelper(light as THREE.DirectionalLight, 1000);
        helper.name = 'directionalLightHelper';
        helper.userData.index = `${index}-helper`;
        this.lightGroup.add(helper);
        break;
      default:
        break;
    }

    if (helper) {
      helper.visible = !!isBool;
      setTimeout(() => {
        if ('update' in helper && typeof helper.update === 'function') {
          helper.update();
        }
      }, 200);
    }

    return helper;
  }

  /**
   * 获取灯光阴影贴图尺寸
   * @param mapSize 阴影质量配置
   */
  getLightShadowMapSize(mapSize?: string | number | number[]): number[] {
    if (typeof mapSize === 'string' && mapSize.includes(',')) {
      return mapSize.split(',').map(Number);
    } else if (typeof mapSize === 'number') {
      return [mapSize, mapSize];
    } else {
      return [2048, 2048];
    }
  }

  /**
   * 添加点光源 - 无限小灯笼，从其位置向各个方向照明
   * @param config 点光源配置
   */
  addPointLight(config: PointLightConfig): THREE.PointLight {
    const {
      name,
      tabsName,
      intensity = 1,
      distance = 0,
      color = 0xffffff,
      position = [0, 0, 0],
      isCastShadow = false,
      isHelper = false,
      mapSize,
      bias = 0,
      normalBias = 0,
      radius = 1,
      index
    } = config;

    const pointLight = new THREE.PointLight(color, intensity, distance);
    pointLight.name = name || tabsName || 'pointLight';
    pointLight.userData = config;

    const threePosition = this.threeLayer.coordinateToVector3(
      [position[0], position[1]],
      position[2]
    );
    pointLight.position.set(threePosition.x, threePosition.y, threePosition.z);

    pointLight.castShadow = isCastShadow;

    if (isCastShadow) {
      const shadowMapSize = this.getLightShadowMapSize(mapSize);
      pointLight.shadow.mapSize.width = shadowMapSize[0] || 2048;
      pointLight.shadow.mapSize.height = shadowMapSize[1] || 2048;
      pointLight.shadow.camera.near = 60;
      pointLight.shadow.camera.far = distance || 8192;
      pointLight.shadow.bias = bias || 0; // 平面
      pointLight.shadow.normalBias = normalBias || 0; // 圆形表面，缩小受影响的网格，使其不会在自身上投射阴影
      pointLight.shadow.radius = radius || 1;
    }

    if (isHelper) {
      const pointLightHelper = new THREE.PointLightHelper(pointLight, distance);
      pointLightHelper.name = 'pointLightHelper';
      pointLightHelper.userData.index = `${index}-helper`;
      this.lightGroup.add(pointLightHelper);
    }

    this.lightGroup.add(pointLight);
    return pointLight;
  }

  /**
   * 添加平行光
   * @param config 平行光配置
   */
  addDirectionalLight(config: DirectionalLightConfig): THREE.DirectionalLight {
    const {
      tabsName,
      intensity = 1,
      color = 0xffffff,
      target = [0, 0, 0],
      isCastShadow = false,
      isHelper = false,
      index,
      show = true
    } = config;

    const directionalLight = new THREE.DirectionalLight(color, intensity);
    directionalLight.name = tabsName || 'directionalLight';
    directionalLight.userData = config;

    const threePosition = this.threeLayer.coordinateToVector3([target[0], target[1]], target[2]);
    directionalLight.target.position.set(threePosition.x, threePosition.y, threePosition.z);
    const { pos } = this.getLightPositionAndDistance(config);
    directionalLight.position.copy(pos);

    // 阴影
    directionalLight.castShadow = isCastShadow;
    this.setLightShadow(directionalLight, config);

    if (isHelper) {
      const directionalLightHelper = new THREE.DirectionalLightHelper(directionalLight, 1000);
      directionalLightHelper.name = 'directionalLightHelper';
      directionalLightHelper.userData.index = `${index}-helper`;
      this.lightGroup.add(directionalLightHelper);
    }

    directionalLight.visible = show;
    this.lightGroup.add(directionalLight);
    return directionalLight;
  }

  /**
   * 初始化灯光
   * @param data 灯光配置数组
   */
  initLights(data: LightConfig[]): THREE.Group {
    data.forEach((v) => {
      this.addLightByType(v);
    });
    return this.lightGroup;
  }

  /**
   * 更新辅助位置
   * @param lightConfig 灯光配置
   */
  updateHelper(lightConfig: LightConfig): void {
    if (!(lightConfig.show && lightConfig.isHelper)) return;
    const lightHelper = this.lightGroup.children.find(
      (v) => v.userData.index === `${lightConfig.index}-helper`
    );
    if (lightHelper && 'update' in lightHelper && typeof lightHelper.update === 'function') {
      lightHelper.update();
    }
  }

  /**
   * 设置灯光目标位置
   * @param light 灯光对象
   * @param target 目标位置
   */
  setTargetPosition(light: THREE.Light, target: number[]): void {
    const threePosition = this.threeLayer.coordinateToVector3([target[0], target[1]], target[2]);
    if ('target' in light && light.target instanceof THREE.Object3D) {
      light.target.position.set(threePosition.x, threePosition.y, threePosition.z);
      light.target.updateMatrix();
    }
  }

  /**
   * 设置灯光位置
   * @param light 灯光对象
   * @param position 位置
   */
  setLightPosition(light: THREE.Light, position: number[]): void {
    const threePosition = this.threeLayer.coordinateToVector3(
      [position[0], position[1]],
      position[2]
    );
    light.position.set(threePosition.x, threePosition.y, threePosition.z);
    light.updateMatrix();
  }

  /**
   * 设置灯光阴影
   * @param light 灯光对象
   * @param lightData 灯光配置
   */
  setLightShadow(light: THREE.Light, lightData: LightConfig): void {
    if (!lightData.isCastShadow || !('shadow' in light)) return;
    
    const { distance, radius, bias, focus, shadowArea } = lightData;
    const shadow = (light as any).shadow as THREE.LightShadow;
    
    if (radius !== undefined) shadow.radius = radius;
    if (bias !== undefined) shadow.bias = bias;
    if (focus !== undefined) shadow.focus = focus || 1;

    this.setLightShadowMapSize(light, lightData);

    // 大场景增大近平面
    const camera = shadow.camera as any;
    camera.far = (distance || 4000) * 2;
    camera.near = Math.max(1, camera.far / 100000);

    const d = Number(shadowArea) || 1024;
    camera.left = -d;
    camera.right = d;
    camera.bottom = -d;
    camera.top = d;

    camera.updateProjectionMatrix();
  }

  /**
   * 设置灯光阴影贴图尺寸
   * @param light 灯光对象
   * @param lightData 灯光配置
   */
  setLightShadowMapSize(light: THREE.Light, lightData: LightConfig): void {
    if (!('shadow' in light)) return;
    
    const shadow = (light as any).shadow as THREE.LightShadow;
    if (shadow && typeof lightData.mapSize === 'string') {
      const mapSize = lightData.mapSize.split(',');
      shadow.mapSize.set(Number(mapSize[0]), Number(mapSize[1]));

      if (shadow.map) {
        shadow.map.dispose();
        shadow.map = null;
      }
    }
  }

  /**
   * 根据rotateY, rotateX, distance, target获取平行光灯光位置
   * @param lightData 灯光配置
   * @param realTarget 真实目标位置
   */
  getLightPositionAndDistance(lightData: LightConfig, realTarget?: number[]): LightPositionResult {
    const { rotateY = 0, rotateX = 90, distance = 1000, target = [0, 0, 0] } = lightData;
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

  /**
   * 根据类型添加灯光
   * @param config 灯光配置
   */
  addLightByType(config: LightConfig): void {
    switch (config.type) {
      case 'ambientLight':
        this.addAmbientLight(config as AmbientLightConfig);
        break;
      case 'hemiLight':
        this.addHemisphereLight(config as HemisphereLightConfig);
        break;
      case 'spotLight':
        this.addSpotLight(config as SpotLightConfig);
        break;
      case 'pointLight':
        this.addPointLight(config as PointLightConfig);
        break;
      case 'directionalLight':
        this.addDirectionalLight(config as DirectionalLightConfig);
        break;
      default:
        console.warn(`未知的灯光类型: ${config.type}`);
        break;
    }
  }

  /**
   * 根据索引获取灯光
   * @param index 灯光索引
   */
  getLightByIndex(index: string | number): THREE.Light | undefined {
    return this.lightGroup.children.find((v) => v.userData.index === index) as THREE.Light;
  }

  /**
   * 获取灯光相关对象
   * @param cid 灯光ID
   */
  getLightRelative(cid: string | number): THREE.Object3D[] {
    return this.lightGroup.children.filter(
      (light) => cid === light.userData.index || light.userData.index === `${cid}-helper` || light.userData.index === `${cid}-target`
    );
  }

  /**
   * 根据index显示隐藏
   * @param index 灯光ID
   * @param visible 是否可见
   */
  toggleByIndex(index: string | number, visible: boolean): void {
    this.getLightRelative(index).forEach((l) => {
      l.visible = visible;
    });
  }

  /**
   * 根据cid删除对象
   * @param cid 灯光ID
   */
  remove(cid: string | number): void {
    for (let i = this.lightGroup.children.length - 1; i > -1; i -= 1) {
      const light = this.lightGroup.children[i];
      if (cid === light.userData.index || light.userData.index === `${cid}-helper` || light.userData.index === `${cid}-target`) {
        this.lightGroup.remove(light);
      }
    }
  }

  /**
   * 重新加载灯光
   * @param data 灯光配置数组
   */
  reload(data: LightConfig[]): void {
    this.initLights(data);
  }

  /**
   * 清空所有灯光
   */
  clear(): void {
    this.lightGroup.clear();
  }
}