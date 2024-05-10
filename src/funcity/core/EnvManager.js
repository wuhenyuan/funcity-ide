/* eslint-disable import/extensions */
/*
 * @Author: 苏东鹏
 * @Date: 2023-10-17 09:57:06
 * @LastEditors: cy
 * @LastEditTime: 2024-04-11 17:40:36
 * @Description: 环境效果管理器
 */
/* eslint-disable prefer-destructuring */
/* eslint-disable no-param-reassign */
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { HDRJPGLoader } from '@monogrid/gainmap-js';
import * as THREE from '../lib/three144';
import { setMinioUrl } from '../config';
import Tools from '../utils/Tools';

window.THREE = THREE;
const DIRECTION = {
  dirctionX: 0,
  dirctionY: 1,
  dirctionZ: 2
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

    this.init();
  }

  init() {
    this.dirctionLight = this.proxyDirctionLight();
    this.shadow = this.proxyShadow();
    this.ambient = this.proxyAmbientLight();
    // this.skybox = this.proxySkybox();
    this.skyBox = this.proxyThreeSkybox();
  }

  // 有向光
  proxyDirctionLight() {
    if (this._map.options.lights && this._map.options.lights?.directional) {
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
          }
          this._map.options.lights.directional.direction[DIRECTION[property]] = value;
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
          }
          return true;
        }
      });
    }
    return undefined;
  }

  setThreeHdr(config) {
    const lyr = this._map.getLayer('group').getLayer('threeLayer');
    const { HDR } = config;
    if (!lyr) return;

    const scene = lyr.getScene();
    if (!scene) return;
    if (!this.pmremGenerator) {
      const pmremGenerator = new THREE.PMREMGenerator(lyr.getThreeRenderer());
      this.pmremGenerator = pmremGenerator;
    }
    if (scene.environment) {
      // 释放资源
      scene.environment.dispose();
      this.pmremGenerator.dispose();
    }
    if (!HDR) {
      scene.environment = null;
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
          if (mes.layertype === 'modellyaer') {
            mes.material.envMap = envMap;
            mes.material.envMapRotation = new THREE.Euler(Math.PI, 0, 0, 'XYZ');
          }
        });
      });
    } else {
      const jpgLoader = new HDRJPGLoader(lyr.getThreeRenderer()).load(
        `${setMinioUrl(HDR, this.viewer.baseUrl)}`,
        () => {
          const texture = jpgLoader.renderTarget.texture;
          texture.mapping = THREE.EquirectangularReflectionMapping;
          texture.needsUpdate = true;
          // 应用HDR环境贴图到场景中的所有物体
          scene.environment = texture;
          texture.dispose();
        }
      );
    }
  }

  // _proxyAmbientLight() {
  //   const { ambient } = this._map.options.lights;

  //   const model = {
  //     HDR: ambient.resource.url,
  //     hue: ambient.hsv[0],
  //     saturability: ambient.hsv[1],
  //     brightness: ambient.hsv[2],
  //     exposure: ambient.exposure,
  //     orientation: ambient.orientation,
  //     quality: ambient.resource.prefilterCubeSize
  //   };
  //   if (ambient) {
  //     return new Proxy(model, {
  //       get: (target, property) => target[property],
  //       set: (target, property, value) => {
  //         target[property] = value;
  //         const cache = Object.assign(this._map.options.lights, {
  //           ambient: {
  //             exposure: target.exposure,
  //             hsv: [target.hue, target.saturability, target.brightness],
  //             orientation: target.orientation,
  //             resource: {
  //               url: target.HDR,
  //               prefilterCubeSize: Number(target.quality)
  //             },
  //             prefilterCubeSize: Number(target.quality)
  //           }
  //         });
  //         this._map.setLights(cache);
  //         return true;
  //       }
  //     });
  //   }
  //   return undefined;
  // }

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
        if (property === 'backgroundUrl') return true;
        const skyboxLayer = this._map.getLayer('skyBox');
        if (!skyboxLayer) return 'cannot find skybox Layer';
        skyboxLayer.setSkyBox(target);
        return true;
      }
    });
  }
}
