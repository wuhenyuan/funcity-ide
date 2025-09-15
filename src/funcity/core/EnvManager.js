/* eslint-disable import/extensions */
/*
 * @Author: 苏东鹏
 * @Date: 2023-10-17 09:57:06
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-10-24 11:14:32
 * @Description: 环境效果管理器
 */
/* eslint-disable prefer-destructuring */
/* eslint-disable no-param-reassign */
/* eslint-disable sonarjs/cognitive-complexity */
/* eslint-disable no-console */
// import { HDRJPGLoader } from '@monogrid/gainmap-js';
import * as THREE from 'three';
import { RGBELoader } from '../lib/examples/jsm/loaders/RGBELoader.js';
// eslint-disable-next-line import/no-extraneous-dependencies
import { setMinioUrl } from '../config';
import Tools from '../utils/Tools';

window.THREE = THREE;
const DIRECTION = {
  dirctionX: 0,
  dirctionY: 1,
  dirctionZ: 2
};
const AMBIENT = {
  hue: 0,
  saturability: 1,
  brightness: 2
};
export default class EnvManager {
  constructor(viewer) {
    this.viewer = viewer;
    const map = viewer.map;
    if (!map) {
      return undefined;
    }
    Object.defineProperty(this, '_map', {
      value: map,
      enumerable: false,
      writable: false,
      configurable: false
    });
    this._skyType = '';
    this.init();
  }

  get skyType() {
    return this._skyType;
  }

  set skyType(value) {
    this._skyType = value;
    // if (this.skyBox) {
    //   // if (this.skyBox.isOpen === undefined) {
    //   //   this.skyBox.isOpen = true;
    //   // }
    //   this.skyBox.enable = this._skyType === 'skyBox' && this.skyBox.isOpen;
    // }
    if (this.skyCloud) {
      this.skyCloud.enabled = this._skyType === 'skyCloud';
      // 切换天空类型时，同时控制云层和大气透视效果
      if (this.viewer?.funcity?.cityRenderer) {
        const renderer = this.viewer.funcity.cityRenderer;
        // 检查cloudsEnabled是否是setter属性
        const cloudsEnabledDescriptor = Object.getOwnPropertyDescriptor(
          Object.getPrototypeOf(renderer),
          'cloudsEnabled'
        );
        // 如果是setter，则使用赋值方式调用
        if (cloudsEnabledDescriptor && typeof cloudsEnabledDescriptor.set === 'function') {
          renderer.cloudsEnabled = this._skyType === 'skyCloud';
        }
        // 检查aerialPerspectiveEnabled是否是setter属性
        const aerialPerspectiveEnabledDescriptor = Object.getOwnPropertyDescriptor(
          Object.getPrototypeOf(renderer),
          'aerialPerspectiveEnabled'
        );
        // 如果是setter，则使用赋值方式调用
        if (
          aerialPerspectiveEnabledDescriptor &&
          typeof aerialPerspectiveEnabledDescriptor.set === 'function'
        ) {
          renderer.aerialPerspectiveEnabled = this._skyType === 'skyCloud';
        }
      }
    }
  }

  init() {
    // 有向光
    this.dirctionLight = this.proxyDirctionLight();
    // 阴影
    this.shadow = this.proxyShadow();
    // Hdr
    this.ambient = this.proxyAmbientLight();
    // 天空盒
    this.skyBox = this.proxyThreeSkybox();
    // 体积云
    this.skyCloud = this.proxySkyCloud();
    // 大气
    this.atmosphere = this.proxyAtmosphere();
  }

  // 有向光
  proxyDirctionLight() {
    if (this._map.options.lights && this._map.options.lights.directional) {
      const temp = this._map.options.lights.directional;
      const rgb = Tools.resolveRGB(...temp.color);
      const model = {
        dirctionX: temp.direction[0],
        dirctionY: temp.direction[1],
        dirctionZ: temp.direction[2],
        color: Tools.stringifyColor(rgb)
      };
      return new Proxy(model, {
        get: (target, property) => target[property],
        set: (target, property, value) => {
          target[property] = value;
          if (property === 'color') {
            const arr = Tools.parseColor(value);
            this._map.options.lights.directional.color = Tools.normalizeRGB(...arr);
          } else {
            this._map.options.lights.directional.direction[DIRECTION[property]] = value;
          }
          this.updateDirLight();
          return true;
        }
      });
    }
    return undefined;
  }

  updateDirLight(dirction, color) {
    if (dirction) this._map.options.lights.directional.direction = dirction;
    if (color) this._map.options.lights.directional.color = color;

    const cache = Object.assign(this._map.options.lights, {
      directional: {
        direction: this._map.options.lights.directional.direction,
        color: this._map.options.lights.directional.color
      }
    });
    this._map.setLights(cache);
  }

  updateColor(arr) {
    const cache = Tools.normalizeRGB(...arr);
    cache.forEach((item, index) => {
      if (this.dirctionLight.color[index] !== undefined) {
        this.dirctionLight.color[index] = item;
      }
    });
  }

  updateColorByString(colorStr) {
    const colorArr = Tools.parseColor(colorStr);
    this.updateColor(colorArr);
  }

  setLightDirction(dirction = [0, 0, 0]) {
    this.dirctionLight.direction.x = dirction[0];
    this.dirctionLight.direction.y = dirction[1];
    this.dirctionLight.direction.z = dirction[2];
  }

  setX(val) {
    this.dirctionLight.direction.x = val;
  }

  setY(val) {
    this.dirctionLight.direction.y = val;
  }

  setZ(val) {
    this.dirctionLight.direction.z = val;
  }

  // 阴影
  proxyShadow() {
    let shadow;
    try {
      shadow = this._map.getLayer('group').getSceneConfig().shadow;
    } catch (error) {
      return new Error('没有正确获取到groupLayer');
    }
    if (shadow) {
      const defaultColorStr = Tools.stringifyColor(Tools.resolveRGB(...shadow.color));
      return new Proxy(
        { ...shadow, color: defaultColorStr },
        {
          get: (target, property) => target[property],
          set: (target, property, value) => {
            target[property] = value;
            const cache = Object.assign(this._map.getLayer('group').options.sceneConfig, {
              shadow: { ...target, color: Tools.normalizeRGB(...Tools.parseColor(target.color)) }
            });
            this._map.getLayer('group').setSceneConfig(cache);
            return true;
          }
        }
      );
    }
    return undefined;
  }

  // 环境光
  proxyAmbientLight() {
    const { ambient } = this._map.options.lights;

    const model = {
      HDR: ambient.resource.url,
      hue: ambient.hsv[0],
      saturability: ambient.hsv[1],
      brightness: ambient.hsv[2],
      exposure: ambient.exposure,
      orientation: ambient.orientation,
      quality: ambient.resource.prefilterCubeSize
    };
    if (ambient) {
      return new Proxy(model, {
        get: (target, property) => target[property],
        set: (target, property, value) => {
          target[property] = value;
          if (property === 'HDR') {
            this.setThreeHdr(target);
          } else if (
            property === 'hue' ||
            property === 'saturability' ||
            property === 'brightness'
          ) {
            this._map.options.lights.ambient.hsv[AMBIENT[property]] = value;
          } else if (property === 'quality') {
            this._map.options.lights.ambient.resource.prefilterCubeSize = value;
          } else {
            this._map.options.lights.ambient[property] = value;
          }
          return true;
        }
      });
    }
    return undefined;
  }

  // eslint-disable-next-line sonarjs/cognitive-complexity
  setThreeHdr(config) {
    if (config === undefined) return;
    const groupLayer = this._map.getLayer('group');
    if (!groupLayer) return;
    const lyr = groupLayer.getLayer('threeLayer');
    const { HDR } = config;
    if (!lyr) return;

    const scene = lyr.getScene();
    if (!scene) return;
    if (scene.envMap) {
      // 释放资源
      scene.envMap.dispose();
    }
    if (!HDR) {
      scene.envMap = null;
      // children[0].name
      scene.traverse((mes) => {
        if (mes.layertype === 'modelLayer' || mes.name === '水系') {
          mes.material.envMap = null;
        }
      });
      return;
    }
    // 根据类型添加hdr
    const isHdr = HDR.slice(HDR.length - 3, HDR.length) === 'hdr';
    if (this.cubeRenderTarget) {
      this.cubeRenderTarget.dispose();
      this.cubeRenderTarget = null;
    }
    if (isHdr) {
      const loader = new RGBELoader();
      // 加载HDR环境贴图
      loader.load(`${setMinioUrl(HDR, this.viewer.baseUrl)}`, (texture) => {
        // 获取旋转后的纹理
        this.cubeRenderTarget = EnvManager.rotateHdr(lyr.getThreeRenderer(), texture, {
          x: -Math.PI / 2,
          y: 0,
          z: 0
        });
        const envMap = this.cubeRenderTarget.texture;
        scene.envMap = envMap;
        scene.traverse((mes) => {
          if (mes.layertype === 'modelLayer' || mes.name === '水系') {
            mes.material.envMap = envMap;
          }
        });
        texture.dispose();
      });
    } else {
      // 加载 HDR 贴图
      const hdrTexture = new THREE.TextureLoader().load(
        `${setMinioUrl(HDR, this.viewer.baseUrl)}`,
        (texture) => {
          // 获取旋转后的纹理
          this.cubeRenderTarget = EnvManager.rotateHdr(lyr.getThreeRenderer(), texture, {
            x: -Math.PI / 2,
            y: 0,
            z: 0
          });
          const rotatedHDRTexture = this.cubeRenderTarget.texture;
          scene.envMap = rotatedHDRTexture;
          scene.traverse((mes) => {
            if (mes.layertype === 'modelLayer' || mes.name === '水系') {
              mes.material.envMap = rotatedHDRTexture;
            }
          });
          hdrTexture.dispose();
        }
      );
    }
  }

  static rotateHdr(renderer, texture, rotation) {
    let hdrScene = new THREE.Scene();
    hdrScene.rotation.x = rotation.x;
    hdrScene.rotation.y = rotation.y;
    hdrScene.rotation.z = rotation.z;
    const cubeRenderTarget = new THREE.WebGLCubeRenderTarget(1024);
    texture.mapping = THREE.EquirectangularReflectionMapping;
    hdrScene.background = texture;
    let cubeCamera = new THREE.CubeCamera(0.1, 10000, cubeRenderTarget);
    // 将立方体相机添加到辅助场景中
    hdrScene.add(cubeCamera);
    // 渲染立方体贴图
    cubeCamera.update(renderer, hdrScene);
    // 获取旋转后的纹理
    // const rotatedHDRTexture = cubeRenderTarget.texture;

    // 销毁
    hdrScene.remove(cubeCamera);
    hdrScene = null;
    cubeCamera = null;
    return cubeRenderTarget;
  }

  updateHSV(index, value) {
    const temp = this.ambient.hsv;
    if (temp[index]) temp[index] = value;
    this.ambient.hsv = [...temp];
  }

  // 天空盒
  proxySkybox() {
    let environment;
    try {
      environment = this._map.getLayer('group').getSceneConfig().environment;
    } catch (error) {
      return new Error('没有正确获取到groupLayer');
    }
    if (environment) {
      return new Proxy(
        { ...environment },
        {
          get: (target, property) => target[property],
          set: (target, property, value) => {
            target[property] = value;
            const cache = Object.assign(this._map.getLayer('group').options.sceneConfig, {
              environment: target
            });
            this._map.getLayer('group').setSceneConfig(cache);
            return true;
          }
        }
      );
    }
    return undefined;
  }

  // three天空盒
  proxyThreeSkybox() {
    const skyBoxConfig = {
      enable: true,
      backgroundType: '天空盒',
      backgroundColor: '',
      backgroundUrl: '',
      skyboxData: {
        name: 'blueSky',
        img: [`right.jpg`, `left.jpg`, `bottom.jpg`, `top.jpg`, `front.jpg`, `back.jpg`]
      }
    };
    return new Proxy(skyBoxConfig, {
      get: (target, property) => target[property],
      set: (target, property, value) => {
        target[property] = value;
        // if (property === 'backgroundUrl') return true;
        const skyboxLayer = this.viewer.skyBox;
        if (!skyboxLayer) return 'cannot find skybox Layer';
        // if (property === 'isOpen' && value) {
        //   target.enable = this._skyType === 'skyBox';
        // }
        skyboxLayer.setSkyBox(target);
        return true;
      }
    });
  }

  proxySkyCloud() {
    const skyCloudConfig = {
      isOpen: true,
      enabled: true,
      type: 'sky',
      skyType: 'dynamic', // 动态云
      coverage: 0.3, // 云层覆盖率
      speed: 50, // 速度 风速 范围[0, 500]
      angle: 0, // 风向角度 范围[0, 360]
      quality: 'medium', // 云质量
      forceUpdate: null, // 用于强制触发更新
      cloudLayer: [
        {
          channel: 'r',
          altitude: 2000,
          height: 650,
          densityScale: 0.2,
          shapeAmount: 1,
          shapeDetailAmount: 1,
          weatherExponent: 1,
          shapeAlteringBias: 0.35,
          coverageFilterWidth: 0.6,
          shadow: true
        },
        {
          channel: 'g',
          altitude: 3000,
          height: 1200,
          densityScale: 0.2,
          shapeAmount: 1,
          shapeDetailAmount: 1,
          weatherExponent: 1,
          shapeAlteringBias: 0.35,
          coverageFilterWidth: 0.6,
          shadow: true
        },
        {
          channel: 'b',
          altitude: 4500,
          height: 500,
          densityScale: 0.003,
          shapeAmount: 0.4,
          shapeDetailAmount: 0,
          weatherExponent: 1,
          shapeAlteringBias: 0.35,
          coverageFilterWidth: 0.5
        }
      ]
    };
    skyCloudConfig.cloudLayer = new Proxy(skyCloudConfig.cloudLayer, {
      set: (arr, prop, value) => {
        arr[prop] = value;
        if (!Number.isNaN(Number(prop)) && Number(prop) >= 0 && Number(prop) < arr.length) {
          const index = Number(prop);
          this.updateCloudLayerInRenderer(index, value);
        }
        return true;
      }
    });
    return new Proxy(skyCloudConfig, {
      get: (target, property) => target[property],
      set: (target, property, value) => {
        target[property] = value;
        const renderer = this.viewer?.funcity?.cityRenderer;
        if (property === 'enabled' && renderer) {
          try {
            renderer.cloudsEnabled = value;
            renderer.aerialPerspectiveEnabled = value;
          } catch (e) {
            console.warn('无法设置cloudsEnabled或aerialPerspectiveEnabled:', e);
          }
        }
        if ((property === 'speed' || property === 'angle') && renderer && renderer.clouds) {
          const angleInRadians = ((target.angle || 0) * Math.PI) / 180;
          const velocityX = Math.cos(angleInRadians) * (target.speed || 0) * 0.0001;
          const velocityY = Math.sin(angleInRadians) * (target.speed || 0) * 0.0001;
          renderer.clouds.localWeatherVelocity.set(velocityX, velocityY);
          this.updateScene();
        }
        if ((property === 'coverage' || property === 'quality') && renderer && renderer.clouds) {
          if (property === 'coverage') {
            renderer.clouds.coverage = value;
          }
          if (property === 'quality') {
            renderer.clouds.qualityPreset = value;
          }
          this.updateScene();
        }
        if (property === 'cloudLayer' && Array.isArray(value)) {
          const newCloudLayer = new Proxy(value, {
            set: (arr, prop, val) => {
              arr[prop] = val;
              if (!Number.isNaN(Number(prop)) && Number(prop) >= 0 && Number(prop) < arr.length) {
                const index = Number(prop);
                this.updateCloudLayerInRenderer(index, val);
              }
              return true;
            }
          });
          target.cloudLayer = newCloudLayer;
          this.updateAllCloudLayers();
        }

        return true;
      }
    });
  }

  // 更新所有云层
  updateAllCloudLayers() {
    const renderer = this.viewer?.funcity?.cityRenderer;
    if (renderer && renderer.clouds && renderer.clouds.cloudLayers) {
      const target = this.skyCloud;
      if (target && target.cloudLayer) {
        for (
          let i = 0;
          i < Math.min(target.cloudLayer.length, renderer.clouds.cloudLayers.length);
          // eslint-disable-next-line no-plusplus
          i++
        ) {
          this.updateCloudLayerInRenderer(i, target.cloudLayer[i]);
        }
      }
      this.updateScene();
    }
  }

  // 更新单个云层
  // eslint-disable-next-line sonarjs/cognitive-complexity
  updateCloudLayerInRenderer(index, cloudLayer) {
    const renderer = this.viewer?.funcity?.cityRenderer;
    if (
      !renderer ||
      !renderer.clouds ||
      !renderer.clouds.cloudLayers ||
      !renderer.clouds.cloudLayers[index]
    ) {
      console.warn(`无法更新云层[${index}]: renderer或clouds不可用`);
      return;
    }

    const cloudLayerRenderer = renderer.clouds.cloudLayers[index];
    this.updateCloudLayerProperties(cloudLayerRenderer, cloudLayer, index);
  }

  // 将云层属性更新逻辑拆分到单独的方法中，降低复杂度
  updateCloudLayerProperties(cloudLayerRenderer, cloudLayer, index) {
    // 更新类型(channel)
    if (cloudLayer.channel !== undefined) {
      cloudLayerRenderer.channel = cloudLayer.channel;
    }
    // 更新高度
    if (cloudLayer.altitude !== undefined) {
      cloudLayerRenderer.altitude = cloudLayer.altitude;
    }
    // 更新厚度
    if (cloudLayer.height !== undefined) {
      cloudLayerRenderer.height = cloudLayer.height;
    }
    // 处理启用状态和密度
    this.updateCloudLayerDensity(cloudLayerRenderer, cloudLayer);
    // 更新形状相关属性
    this.updateCloudLayerShape(cloudLayerRenderer, cloudLayer);
    // 更新阴影 (只有前两层支持阴影)
    if (cloudLayer.shadow !== undefined && index < 2) {
      cloudLayerRenderer.shadow = cloudLayer.shadow;
    }
  }

  // 处理云层密度和启用状态
  // eslint-disable-next-line class-methods-use-this
  updateCloudLayerDensity(cloudLayerRenderer, cloudLayer) {
    // 根据启用状态更新密度
    if (cloudLayer.enabled !== undefined) {
      // 保存原始密度值，以便在重新启用时恢复
      if (cloudLayer.enabled) {
        // 如果启用，使用配置的密度值
        if (cloudLayer.densityScale !== undefined) {
          cloudLayerRenderer.densityScale = cloudLayer.densityScale;
        }
      } else {
        // 如果禁用，将密度设为0，使云层不可见
        cloudLayerRenderer.densityScale = 0;
      }
    } else if (cloudLayer.densityScale !== undefined) {
      // 如果没有设置enabled但设置了densityScale，直接更新
      cloudLayerRenderer.densityScale = cloudLayer.densityScale;
    }
  }

  // 处理云层形状相关属性
  // eslint-disable-next-line class-methods-use-this
  updateCloudLayerShape(cloudLayerRenderer, cloudLayer) {
    // 更新形状量
    if (cloudLayer.shapeAmount !== undefined) {
      cloudLayerRenderer.shapeAmount = cloudLayer.shapeAmount;
    }
    // 更新细节形状量
    if (cloudLayer.shapeDetailAmount !== undefined) {
      cloudLayerRenderer.shapeDetailAmount = cloudLayer.shapeDetailAmount;
    }
  }

  // 更新场景的辅助方法
  updateScene() {
    if (this.viewer && this.viewer.funcity && this.viewer.funcity.cityRenderer) {
      this.viewer.funcity.cityRenderer.updateAtmosphereMatrix();
    }
  }

  proxyAtmosphere() {
    const atmosphereConfig = {
      toneMappingMode: 'ACES_FILMIC',
      toneMappingExposure: 4,
      dayOfYear: 190,
      timeOfDay: 8.5,
      speed: 0,
      enabledAnimation: true
    };

    return new Proxy(atmosphereConfig, {
      get: (target, property) => target[property],
      set: (target, property, value) => {
        target[property] = value;
        const renderer = this.viewer.funcity.cityRenderer;
        if (!renderer) return true;

        // 直接更新 renderer 的 options
        if (renderer.options) {
          renderer.options[property] = value;
        }

        if (property === 'toneMappingMode') {
          if (renderer.toneMappingEffect) {
            renderer.toneMappingEffect.mode = value;
          }
        } else if (property === 'toneMappingExposure') {
          if (renderer.renderer) {
            renderer.renderer.toneMappingExposure = value;
          }
          // eslint-disable-next-line sonarjs/no-collapsible-if
        } else if (property === 'dayOfYear' || property === 'timeOfDay') {
          if (renderer.dateChange) {
            renderer.dateChange();
          }
        }
        return true;
      }
    });
  }
}
