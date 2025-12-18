/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2025-11-25 10:37:55
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2025-11-25 11:57:28
 * @FilePath: \funcity-ide\src\v3\common\service\LightService.ts
 * @Description: 灯光服务 - 管理场景中的所有灯光
 */
import * as THREE from 'three';
import { defineService, Service } from '../../../core/service';
import type { Engine } from '../../../core/engine';
import { LightConfig, LightsGroup } from './LightsGroup';
import { useScene, useThreeLayer } from '../../../core/plugins';

export class LightService extends Service {
  public config: any = {};
  public lightUtils: LightsGroup | null;
  public lights: THREE.Group | null;

  constructor(config?: any) {
    super();
    this.config = config;
  }

  static _instance: LightService;
  static get instance() {
    if (!this._instance) {
      this._instance = new LightService();
    }
    return this._instance;
  }

  onInit(engine: Engine) {
    this.initLights();
  }

  /**
   * 初始化灯光
   * @param data 灯光配置数组
   */
  initLights(data?: LightConfig[]): void {
    if (!data) {
      data = this.config;
    }
    const threeLayer = useThreeLayer();
    this.lightUtils = new LightsGroup(threeLayer, data);
    this.lights = this.lightUtils.lightGroup;

    const scene = useScene();
    scene.add(this.lights);
  }

  /**
   * 重置灯光
   * @param data 灯光配置数组
   */
  resetLights(data?: LightConfig[]): void {
    const scene = useScene();
    if (!scene) return;

    if (this.lights) {
      scene.remove(this.lights);
    }
    this.initLights(data);
  }

  /**
   * 更新灯光配置
   * @param key 更新的键
   * @param lightConfig 灯光配置
   */
  update(key: string, lightConfig: LightConfig): void {
    if (!this.lightUtils) return;
    if (key === '新增灯光') {
      this.lightUtils.addLightByType(lightConfig);
      return;
    }
    if (key === '删除灯光') {
      this.lightUtils.remove(lightConfig.index);
      return;
    }

    const { index, type } = lightConfig;
    const light = this.lightUtils.getLightByIndex(index);
    if (!light) return;

    if (key === 'type') {
      this.lightUtils.remove(light.userData.index);
      this.lightUtils.addLightByType(lightConfig);
      return;
    }

    switch (type) {
      case 'spotLight':
        this.updateSpotLight(key, lightConfig, light);
        break;
      case 'directionalLight':
        this.updateDirectionalLight(key, lightConfig, light);
        break;
      case 'ambientLight':
        this.updateAmbientLight(key, lightConfig, light);
        break;
      case 'PointLight':
        LightService.updatePointLight(key, lightConfig, light);
        break;
      case 'HemisphereLight':
        LightService.updateHemisphereLight(key, lightConfig, light);
        break;
      default:
        break;
    }
  }

  /**
   * 更新聚光灯
   * @param key 更新的键
   * @param lightConfig 灯光配置
   * @param alight 灯光对象
   */
  updateSpotLight(key: string, lightConfig: LightConfig, alight: THREE.Light): void {
    if (!this.lightUtils) return;
    const light = alight as THREE.SpotLight;
    const val = lightConfig[key];

    switch (key) {
      case 'show':
        this.lightUtils.toggleByIndex(lightConfig.index, !!lightConfig.show);
        break;
      case 'target':
        if (lightConfig.target) {
          this.lightUtils.setTargetPosition(light, lightConfig.target);
          this.lightUtils.updateHelper(lightConfig);
        }
        break;
      case 'position':
        if (lightConfig.position) {
          this.lightUtils.setLightPosition(light, lightConfig.position);
          this.lightUtils.updateHelper(lightConfig);
        }
        break;
      case 'distance':
        if (typeof val === 'number') {
          light.distance = val;
          this.lightUtils.updateHelper(lightConfig);
        }
        break;
      case 'angle':
        if (typeof val === 'number') {
          light.angle = THREE.MathUtils.degToRad(val);
          this.lightUtils.updateHelper(lightConfig);
        }
        break;
      case 'intensity':
        if (typeof val === 'number') {
          light.intensity = val;
        }
        break;
      case 'isCastShadow':
        if (typeof val === 'boolean') {
          light.castShadow = val;
        }
        break;
      case 'color':
        if (typeof val === 'string' || typeof val === 'number') {
          light.color = new THREE.Color(val);
        }
        break;
      case 'bias':
      case 'focus':
      case 'radius':
      case 'mapSize':
      case 'shadowArea':
        this.lightUtils.setLightShadow(light, lightConfig);
        break;
      case 'isHelper':
        this.lightUtils.switchLightHelper(lightConfig);
        break;
      default:
        break;
    }
  }

  /**
   * 更新平行光
   * @param key 更新的键
   * @param lightConfig 灯光配置
   * @param alight 灯光对象
   */
  updateDirectionalLight(key: string, lightConfig: LightConfig, alight: THREE.Light): void {
    if (!this.lightUtils) return;
    const light = alight as THREE.DirectionalLight;
    const val = lightConfig[key];

    switch (key) {
      case 'show':
        this.lightUtils.toggleByIndex(lightConfig.index, !!lightConfig.show);
        break;
      case 'target':
        if (lightConfig.target) {
          this.lightUtils.setTargetPosition(light, lightConfig.target);
          this.updateLightTargetPosition(lightConfig, light);
        }
        break;
      case 'rotateX':
      case 'rotateY':
      case 'distance':
        this.updateLightTargetPosition(lightConfig, light);
        break;
      case 'intensity':
        if (typeof val === 'number') {
          light.intensity = val;
        }
        break;
      case 'isCastShadow':
        if (typeof val === 'boolean') {
          light.castShadow = val;
        }
        break;
      case 'color':
        if (typeof val === 'string' || typeof val === 'number') {
          light.color = new THREE.Color(val);
        }
        break;
      case 'bias':
      case 'focus':
      case 'radius':
      case 'mapSize':
      case 'shadowArea':
        this.lightUtils.setLightShadow(light, lightConfig);
        break;
      case 'isHelper':
        this.lightUtils.switchLightHelper(lightConfig);
        break;
      default:
        break;
    }
  }

  /**
   * 更新灯光目标位置
   * @param lightConfig 灯光配置
   * @param light 灯光对象
   */
  updateLightTargetPosition(lightConfig: LightConfig, light: THREE.DirectionalLight): void {
    if (!this.lightUtils) return;
    const { pos } = this.lightUtils.getLightPositionAndDistance(lightConfig);
    light.position.copy(pos);

    light.shadow.camera.far = (lightConfig.distance || 4000) * 2;
    light.shadow.camera.updateProjectionMatrix();

    if (lightConfig.isHelper) {
      const helper = this.lightUtils.lightGroup.children.find((v) => v.userData.index === `${light.userData.index}-helper`);
      if (helper && 'update' in helper && typeof helper.update === 'function') {
        helper.update();
      }
    }
  }

  /**
   * 更新环境光
   * @param key 更新的键
   * @param lightConfig 灯光配置
   * @param alight 灯光对象
   */
  updateAmbientLight(key: string, lightConfig: LightConfig, alight: THREE.Light): void {
    const light = alight as THREE.AmbientLight;
    const val = lightConfig[key];

    switch (key) {
      case 'show':
        if (typeof lightConfig.show === 'boolean') {
          light.visible = lightConfig.show;
        }
        break;
      case 'intensity':
        if (typeof val === 'number') {
          light.intensity = val;
        }
        break;
      case 'color':
        if (typeof val === 'string' || typeof val === 'number') {
          light.color = new THREE.Color(val);
        }
        break;
      default:
        break;
    }
  }

  /**
   * 更新点光源
   * @param key 更新的键
   * @param lightConfig 灯光配置
   * @param alight 灯光对象
   */
  static updatePointLight(key: string, lightConfig: LightConfig, alight: THREE.Light): void {
    const light = alight as THREE.PointLight;
    const val = lightConfig[key];

    switch (key) {
      case 'show':
        if (typeof lightConfig.show === 'boolean') {
          light.visible = lightConfig.show;
        }
        break;
      case 'intensity':
        if (typeof val === 'number') {
          light.intensity = val;
        }
        break;
      case 'color':
        if (typeof val === 'string' || typeof val === 'number') {
          light.color = new THREE.Color(val);
        }
        break;
      case 'distance':
        if (typeof val === 'number') {
          light.distance = val;
        }
        break;
      case 'isCastShadow':
        if (typeof val === 'boolean') {
          light.castShadow = val;
        }
        break;
      default:
        break;
    }
  }

  /**
   * 更新半球光
   * @param key 更新的键
   * @param lightConfig 灯光配置
   * @param alight 灯光对象
   */
  static updateHemisphereLight(key: string, lightConfig: LightConfig, alight: THREE.Light): void {
    const light = alight as THREE.HemisphereLight;
    const val = lightConfig[key];

    switch (key) {
      case 'show':
        if (typeof lightConfig.show === 'boolean') {
          light.visible = lightConfig.show;
        }
        break;
      case 'intensity':
        if (typeof val === 'number') {
          light.intensity = val;
        }
        break;
      case 'color':
        if (typeof val === 'string' || typeof val === 'number') {
          light.color = new THREE.Color(val);
        }
        break;
      case 'groundColor':
        if (typeof val === 'string' || typeof val === 'number') {
          light.groundColor = new THREE.Color(val);
        }
        break;
      default:
        break;
    }
  }


  /**
   * 获取灯光组
   */
  getLights() {
    return this.lights || null;
  }

  /**
   * 获取灯光工具
   */
  getLightUtils() {
    return this.lightUtils || null;
  }

  dispose(): void {
    const scene = useScene();
    if (!scene) return;
    if (this.lights) {
      scene.remove(this.lights);
      this.lights = null;
      this.lightUtils = null;
    }
  }
}

// 定义并导出灯光服务
export const useLightService = defineService('lightService', (engine: Engine) => {
  return new LightService();
});
