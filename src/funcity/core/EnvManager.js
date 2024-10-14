/* eslint-disable import/extensions */
/*
 * @Author: 苏东鹏
 * @Date: 2023-10-17 09:57:06
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-10-14 14:14:51
 * @Description: 环境效果管理器
 */
/* eslint-disable prefer-destructuring */
/* eslint-disable no-param-reassign */
// import { HDRJPGLoader } from '@monogrid/gainmap-js';
import { RGBELoader } from '../lib/examples/jsm/loaders/RGBELoader.js';
// eslint-disable-next-line import/no-extraneous-dependencies
import * as THREE from '../lib/three144';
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
    this._skyType = 'skyBox';
    this.init();
  }

  get skyType() {
    return this._skyType;
  }

  set skyType(value) {
    this._skyType = value;
    if (this.skyBox) {
      this.skyBox.enable = this._skyType === 'skyBox';
    }
    if (this.skyCloud) {
      this.skyCloud.enable = this._skyType === 'skyCloud';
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
    if (!this.pmremGenerator) {
      const pmremGenerator = new THREE.PMREMGenerator(lyr.getThreeRenderer());
      this.pmremGenerator = pmremGenerator;
    }
    if (scene.envMap) {
      // 释放资源
      scene.envMap.dispose();
    }
    if (!HDR) {
      scene.envMap = null;
      scene.traverse((mes) => {
        if (mes.layertype === 'modelLayer') {
          mes.material.envMap = null;
        }
      });
      return;
    }
    // 根据类型添加hdr
    const isHdr = HDR.slice(HDR.length - 3, HDR.length) === 'hdr';
    if (isHdr) {
      const loader = new RGBELoader();
      // 加载HDR环境贴图
      loader.load(`${setMinioUrl(HDR, this.viewer.baseUrl)}`, (texture) => {
        texture.mapping = THREE.EquirectangularReflectionMapping;
        // 创建一个立方体贴图
        this.pmremGenerator.compileEquirectangularShader();
        const envMap = this.pmremGenerator.fromEquirectangular(texture).texture;
        // 应用HDR环境贴图到场景中的所有物体
        // scene.environment = envMap;
        scene.envMap = envMap;
        scene.traverse((mes) => {
          if (mes.layertype === 'modelLayer') {
            mes.material.envMap = envMap;
          }
        });
        this.pmremGenerator.dispose();
      });
    } else {
      // 创建一个辅助场景
      let hdrScene = new THREE.Scene();
      hdrScene.rotation.x = -Math.PI / 2;
      if (!this.cubeRenderTarget) {
        this.cubeRenderTarget = new THREE.WebGLCubeRenderTarget(1024);
      }
      // 加载 HDR 贴图
      const hdrTexture = new THREE.TextureLoader().load(
        `${setMinioUrl(HDR, this.viewer.baseUrl)}`,
        (texture) => {
          texture.mapping = THREE.EquirectangularReflectionMapping;
          hdrScene.background = texture;
          let cubeCamera = new THREE.CubeCamera(0.1, 10000, this.cubeRenderTarget);
          // 将立方体相机添加到辅助场景中
          hdrScene.add(cubeCamera);
          // 渲染立方体贴图
          cubeCamera.update(lyr.getThreeRenderer(), hdrScene);
          // 获取旋转后的纹理
          const rotatedHDRTexture = this.cubeRenderTarget.texture;
          scene.envMap = rotatedHDRTexture;
          scene.traverse((mes) => {
            if (mes.layertype === 'modelLayer') {
              mes.material.envMap = rotatedHDRTexture;
            }
          });

          // 销毁
          hdrScene.remove(cubeCamera);
          hdrScene = null;
          cubeCamera = null;
          hdrTexture.dispose();
        }
      );

      // const jpgLoader = new HDRJPGLoader(lyr.getThreeRenderer()).load(
      //   `${setMinioUrl(HDR, this.viewer.baseUrl)}`,
      //   () => {
      //     const texture = jpgLoader.renderTarget.texture;
      //     texture.mapping = THREE.EquirectangularReflectionMapping;
      //     texture.needsUpdate = true;
      //     // 应用HDR环境贴图到场景中的所有物体
      //     // scene.environment = texture;
      //     scene.envMap = texture;
      //     scene.traverse((mes) => {
      //       if (mes.layertype === 'modelLayer') {
      //         mes.material.envMap = texture;
      //       }
      //     });
      //     texture.dispose();
      //   }
      // );
    }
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
        const skyboxLayer = this._map.getLayer('skyBox');
        if (!skyboxLayer) return 'cannot find skybox Layer';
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
      cloudType: 2, // 0: 高层云 1: 双层云 2：积云 3：积雨云
      cloudy: 0.5, // 云层密度 范围[0, 1]
      speed: 0.04, // 速度 风速 范围[0, 1]
      angle: 0, // 风向角度 范围[0, 360]
      enableSunLight: true, // 是否启用太阳光
      enableCloud: true, // 是否启用云效果
      time: 15, // 时间（单位时） 范围[0, 24] 日出6， 日落18
      exposure: 1, // 曝光等级
      height: 1100, // 云层高度
      thickness: 0.9 // 云厚度 范围[0, 10]
    };
    return new Proxy(skyCloudConfig, {
      get: (target, property) => target[property],
      set: (target, property, value) => {
        target[property] = value;
        // if (property === 'backgroundUrl') return true;
        const skymanager = this.viewer.sky;
        if (!skymanager) return 'cannot find skyLayer';
        if (property === 'enable' || property === 'isOpen') {
          skymanager.enabled = value && target.isOpen;
        } else {
          if (property === 'time') {
            target.time = value - 6;
          }
          skymanager.update(target);
        }
        return true;
      }
    });
  }
}
