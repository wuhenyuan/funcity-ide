/* eslint-disable no-param-reassign */
/* eslint-disable no-unused-vars */
/* eslint-disable no-shadow */
/*
 * @Author: 苏东鹏
 * @Date: 2023-11-29 15:54:21
 * @LastEditors: chris.c Chris.C@frontop.cn
[0x7FFBAEAF7E90] ANOMALY: meaningless REX prefix used 3284002331@qq.com
[0x7FFBAEAF7E90] ANOMALY: meaningless REX prefix used
 * @LastEditTime: 2024-05-20 10:04:33
 * @Description:Funcity 根模块，用于挂载各个组件
 */
/* eslint-disable class-methods-use-this */

import * as maptalks from 'maptalks';
import { GroupGLLayer } from '@maptalks/gl-layers';
import { ThreeLayer } from 'maptalks.three';
import { ACESFilmicToneMapping, PCFSoftShadowMap, Vector3 } from '../lib/three144';
import { Encrypt, Decrypt } from '../../utils/crypto';
import { mapConfig, sceneConfig } from '../config/default';
// import {
//   darkenNonBloomed,
//   restoreMaterial,
//   createLayer
// } from './ThreeManager/composer/unrealBloom';
import LightsControl from './ThreeManager/LightsControl';
import EnvManager from './EnvManager';
import Tools from '../utils/Tools';
import FileManager from './FileManager';
import ViewControl from './ViewControl';
import PostEffect from './PostEffect';
// eslint-disable-next-line import/no-named-as-default
import LayerHandler from './LayerHandler';
// import Composer from './ThreeManager/composer/composer';
import SkyBox from './skybox';
import LightHandler from './ThreeManager/LightHandler';
import ExportUtil from '../utils/exportUtil';

export class Funcity {
  constructor(dom, config, baseUrl, styleList, options = {}) {
    // this.validation(dom);
    this.map = null;
    this.envManager = null;
    this.defaultView = null;
    this.viewControl = null;
    this.postEffect = null;
    this.styleList = styleList;
    this.options = options;
    this.configs = config;
    // this.bloomLayer = createLayer(2);
    this.bloomStoreMateriels = {};
    // if (options && options.defaultView) {
    //   this.defaultView = Tools.copy(options.defaultView);
    // }
    let curconfig = null;
    if (config.length) {
      const defalutconf = config.filter((conf) => {
        return conf.defalut;
      })[0];
      curconfig = defalutconf || config[0];
    } else {
      curconfig = config;
    }
    const result = this.formatConfig(curconfig);
    const threeConfig = curconfig.environment;
    this.init(dom, result, threeConfig, baseUrl);
  }

  switchScene(config) {
    const formatresult = this.formatConfig(config);
    // 重置灯光
    this.lightHandler.resetLights(config.environment.lights);
    // 重置后处理
    this.postEffect.setSceneConfig(formatresult.specialEffects);
    // hdr
    this.envManager.setThreeHdr(formatresult.ambient);

    let data = [];
    // eslint-disable-next-line sonarjs/cognitive-complexity
    config.layers.forEach((lyr) => {
      if (lyr.dataType === 'custom') {
        data = [...data, ...lyr.layers.map((v) => JSON.parse(v))];
      } else if (lyr?.dataType === 'system') {
        lyr.layers.forEach((city) => {
          city.layers.forEach((v) => {
            const getDefaultParam = (options, filetype) => ({
              ...options,
              fileType: filetype,
              fileName: options.name,
              url: `version-test/${options.minioUrl}`,
              type: 'geojson',
              id: options.id,
              enable: options.enable,
              dataType: LayerHandler.getdataType(options)
            });
            const curtype = v.type === 'geojson' ? v.fileType : v.type;
            data.push(getDefaultParam(v, curtype));
          });
        });
      } else if (lyr?.dataType === 'base') {
        data = [
          ...data,
          ...lyr.layers.map((basemap) => {
            const curtilestyle = JSON.parse(basemap.rightSideOptions);
            const curbm = basemap;
            curbm.rightSideOptions = curtilestyle;
            curbm.tileType = 'baseMap';
            return curbm;
          })
        ];
      }
    });
    data.forEach((lyr) => {
      this.layerHandler.toggleLayer(lyr, lyr.enable);
    });
    this.viewer.map.setView(formatresult.defaultView);
  }

  formatConfig(config) {
    const params = config;

    const { dirctionLight, shadow, viewpoint, specialEffects } = params.maptalksMap.options;
    const { ambient, skyBox } = params.environment;

    const data = {
      defaultView: {
        bearing: viewpoint.roams.length > 0 ? viewpoint.roams[0].bearing : 47.92,
        center: viewpoint.roams.length > 0 ? viewpoint.roams[0].center : [114.382389, 22.722853],
        pitch: viewpoint.roams.length > 0 ? viewpoint.roams[0].pitch : 79.7,
        zoom: viewpoint.roams.length > 0 ? viewpoint.roams[0].zoom : 18.24
      },
      extent: params.maptalksMap.extent || { xmin: 0, ymin: 0, xmax: 180, ymax: 90 },
      ambient,
      dirctionLight,
      shadow,
      skyBox,
      viewpoint,
      specialEffects
    };
    return {
      layers: params.layers,
      ...data
    };
  }

  initByConfig(dom, config, threeConfig, baseUrl, handler) {
    const viewer = {};
    Object.defineProperty(viewer, 'document', {
      value: dom,
      enumerable: false,
      writable: false,
      configurable: false
    });
    const { viewpoint } = config;
    const map = new maptalks.Map(dom, {
      ...config.defaultView,
      lights: {
        ...mapConfig.lights
      },
      maxExtent: new maptalks.Extent(
        viewpoint.minExtent[0],
        viewpoint.minExtent[1],
        viewpoint.maxExtend[0],
        viewpoint.maxExtend[1]
      ),
      minZoom: viewpoint.zoom[0],
      maxZoom: viewpoint.zoom[1],
      maxPitch: viewpoint.maxPitch,
      dragRotate: viewpoint.isRotate,
      touchRotate: viewpoint.isRotate,
      seamlessZoom: false,
      panAnimation: false
    });
    Object.defineProperty(viewer, 'map', {
      value: map,
      enumerable: false,
      writable: false,
      configurable: false
    });
    this.defaultView = config.defaultView;

    const threeLayer = this.initThreeLayer(map);
    threeLayer.prepareToDraw = () => {
      const renderer = threeLayer.getThreeRenderer();
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.autoUpdate = true;
      renderer.shadowMap.needsUpdate = true;
      // renderer.outputColorSpace = SRGBColorSpace;
      renderer.shadowMap.type = PCFSoftShadowMap;
      renderer.toneMapping = ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1;

      const scene = threeLayer.getScene();
      scene.up = new Vector3(0, 0, 1);

      this.lightHandler = new LightHandler(viewer, threeConfig.lights);
      // this.animatiionThree(viewer, threeLayer);
      if (handler) handler(viewer);
    };

    const sceneConfigClone = JSON.parse(JSON.stringify(sceneConfig));
    sceneConfigClone.postProcess = config.specialEffects;
    // sceneConfigClone.postProcess.enable = false;
    sceneConfigClone.environment = config.skybox;
    const groupLayer = new GroupGLLayer('group', [threeLayer], {
      sceneConfig: sceneConfigClone,
      onlyWebGL1: false
    });
    // groupLayer.on('postprocessstart', () => {
    //   console.log('开始后处理。。。。。。。。。');
    // });
    groupLayer.addTo(map);

    Object.defineProperty(viewer, 'groupLayer', {
      value: groupLayer,
      enumerable: false,
      writable: false,
      configurable: false
    });

    Object.defineProperty(viewer, 'threeLayer', {
      value: threeLayer,
      enumerable: false,
      writable: false,
      configurable: false
    });

    Object.defineProperty(viewer, 'baseUrl', {
      value: baseUrl || process.env.VITE_APP_API_BASE_URL,
      enumerable: false,
      writable: false,
      configurable: false
    });
    return viewer;
  }

  initThreeLayer() {
    return new ThreeLayer('threeLayer', {
      forceRenderOnMoving: false,
      forceRenderOnRotating: false,
      animation: false,
      geometryEvents: false,
      hitDetect: false,
      fps: 1,
      zIndex: 1000
    });
  }

  animatiionThree(viewer, threeLayer) {
    const renderer = threeLayer.getThreeRenderer();
    const scene = threeLayer.getScene();
    const camera = threeLayer.getCamera();
    const sceneObj = {
      renderer,
      scene,
      camera,
      canvas: threeLayer._canvas
    };
    const defaultParams = {
      enabled: true, // 是否开启后处理
      bloomRadius: 0.85, // 泛光半径
      bloomStrength: 10, // 泛光强度
      bloomThreshold: 0.1,
      bloomEnable: true // 是否开启泛光
    };
    // const composer = new Composer(sceneObj, defaultParams);
    // Object.defineProperty(viewer, 'composer', {
    //   value: composer,
    //   enumerable: false,
    //   writable: false,
    //   configurable: false
    // });
    Object.defineProperty(viewer, 'threeRender', {
      value: renderer,
      enumerable: false,
      writable: false,
      configurable: false
    });
    Object.defineProperty(viewer, 'threeCamera', {
      value: camera,
      enumerable: false,
      writable: false,
      configurable: false
    });
    Object.defineProperty(viewer, 'threeScene', {
      value: scene,
      enumerable: false,
      writable: false,
      configurable: false
    });
    // const animation = () => {
    //   // layer animation support Skipping frames
    //   if (!composer.composerEnabled) {
    //     threeLayer.redraw();
    //   } else {
    //     // if (this.viewer.composer.BloomEffect && this.viewer.composer.BloomEffect.enabled) {
    //     //   this.viewer.threeScene.traverse(
    //     //     darkenNonBloomed(this.bloomLayer, this.bloomStoreMateriels)
    //     //   );
    //     // }
    //     // threeLayer.redraw();
    //     this.viewer.composer.composer.render();
    //   }

    //   requestAnimationFrame(animation);
    // };
    // animation();
  }

  init(dom, config, threeConfig, baseUrl) {
    if (!(dom instanceof HTMLElement)) return undefined;
    // 初始化完threeLayer，初始化图层；
    const threeLoadedHandler = (styleList) => {
      return (viewerObj) => {
        // 设置hdr
        this.envManager.setThreeHdr(config.ambient);
        // 初始化图层
        this.layerHandler = new LayerHandler(viewerObj, styleList, this.options.onloadprocess);
        this.layersConfig = this.layerHandler.initLayers(config.layers, 'init');
      };
    };

    const viewer = config
      ? this.initByConfig(dom, config, threeConfig, baseUrl, threeLoadedHandler(this.styleList))
      : this.create(dom, baseUrl);

    window.viewer = viewer;
    const { map } = viewer;

    const vectorLayer = new maptalks.VectorLayer('vectorLayer');
    vectorLayer.addTo(map);

    if (map.isLoaded()) {
      // map.options.centerCross = true;

      // 天空盒图层
      this.skyboxLayer = new SkyBox(viewer, config.skyBox);
      // 环境模块
      this.envManager = new EnvManager(viewer);
      Object.keys(this.envManager).forEach((key) => {
        Object.keys(this.envManager[key]).forEach((subKey) => {
          if (config[key]) {
            this.envManager[key][subKey] = config[key][subKey];
          }
        });
      });
      // 视角模块
      this.viewControl = new ViewControl(map);
      // 后处理
      this.postEffect = new PostEffect(map);

      // 初始化视角
      this.viewControl.flyViews(config.viewpoint.roams);
      if (config.viewpoint.isAutoRotate) {
        this.viewControl.autoRotate(config.viewpoint.isAutoRotate);
      }
    }
    this.map = map;
    this.viewer = viewer;
    this.viewer.funcity = this;
    return this;
  }

  addCityLayers(citys) {
    return this.layerHandler.initLayers([citys]);
  }

  updateCityStyle(citys) {
    return this.layerHandler.updateLayerStyle([citys]);
  }

  resetLayerThree(layers) {
    this.layersConfig = this.layerHandler.initLayers([layers], 'reset');
  }

  switchTemplate(styleList, layerList, callback = null) {
    const layers = layerList || this.layersConfig;
    // const styleList = this.templateControl.getStyleByName(name);
    this.styleList = styleList;
    this.layerHandler.setStyleList(styleList);
    const cityslayers = layers.filter((item) => {
      return item.name === 'fun城市';
    })[0];
    const citys = cityslayers ? cityslayers.layers : null;
    if (citys) {
      citys.forEach((city) => {
        this.layerHandler.removeLayer(city);
      });

      this.addCityLayers(cityslayers);
    }
    // 灯光
    const lights = styleList.find((item) => item.type === 'lights').config;
    if (lights) {
      this.lightHandler.resetLights(lights);
    }
    // postProcess
    const postProcess = styleList.find((item) => item.type === 'postProcess')?.config;
    if (postProcess) {
      this.postEffect.setSceneConfig(postProcess);
    }
    // skyBox
    const skyBox = styleList.find((item) => item.type === 'skyBox')?.config;
    if (skyBox) {
      Object.keys(skyBox).forEach((v) => {
        this.envManager.skyBox[v] = skyBox[v];
      });
    }
    this.switchBaseMapStyle(styleList, layers).then(() => {
      if (callback) callback();
    });
  }

  switchStyle(state, layers, styleList, callback = null) {
    this.styleList = styleList;
    this.layerHandler.setStyleList(styleList);
    const cityslayers = layers.filter((item) => {
      return item.name === 'fun城市';
    })[0];
    const citys = cityslayers ? cityslayers.layers : null;
    if (citys) {
      this.updateCityStyle(cityslayers);
    }

    const sceneEnv = styleList.find((v) => v.type === 'sceneEnv')?.config;
    const globalEnv = styleList.find((v) => v.type === 'globalEnv')?.config;
    const { lights } = sceneEnv;
    const postProcess = globalEnv.specialEffects;
    const { skyBox, ambient } = sceneEnv;
    // 灯光
    if (lights) {
      state.environment.lights = lights;
      this.lightHandler.resetLights(lights);
    }
    // postProcess
    if (postProcess) {
      state.maptalksMap.options.specialEffects = postProcess;
      this.postEffect.setSceneConfig(postProcess);
    }
    // skyBox
    if (skyBox) {
      state.environment.skyBox = skyBox;
      Object.keys(skyBox).forEach((v) => {
        this.envManager.skyBox[v] = skyBox[v];
      });
    }
    // hdr
    if (ambient) {
      state.environment.ambient = ambient;
      this.envManager.setThreeHdr(ambient);
    }
    this.switchBaseMapStyle(styleList, layers).then(() => {
      if (callback) callback();
    });
  }

  switchBaseMapStyle(styleList, layers) {
    // eslint-disable-next-line sonarjs/cognitive-complexity
    return new Promise((resolveall, reject) => {
      const basemaps = layers.filter((l) => {
        return l.name === '底图';
      })[0];
      // eslint-disable-next-line sonarjs/cognitive-complexity
      const promiselist = this.layerHandler.labor.tilelayers.map((tilelayer) => {
        return new Promise((resolve, reject) => {
          const curlayerconfig = basemaps.layers.filter((lc) => {
            return lc.name === tilelayer.options.name;
          })[0];
          if (tilelayer.options.tileType === 'baseMap') {
            let rightopt = null;
            if (tilelayer.options.name === '底图') {
              const filterstyle = styleList.filter((st) => {
                return st.type === 'baseMap';
              })[0];
              tilelayer.options.zIndex = 0;
              if (filterstyle) rightopt = filterstyle.rightSideOptions;
            } else if (tilelayer.options.name === '底图标注') {
              const filterstyle = styleList.filter((st) => {
                return st.type === 'baseMapFont';
              })[0];
              tilelayer.options.zIndex = 1;
              if (filterstyle) rightopt = filterstyle.rightSideOptions;
            }
            if (rightopt) {
              setTimeout(() => {
                tilelayer.options.enable = true;
                curlayerconfig.enable = true;
                tilelayer.options.rightSideOptions = rightopt;
                tilelayer.reload(tilelayer.options);
                curlayerconfig.rightSideOptions = rightopt;
                resolve();
              }, 300);
            } else {
              tilelayer.tileLayer.hide();
              curlayerconfig.enable = false;
              resolve();
            }
          }
        });
      });
      Promise.all(promiselist).then(() => {
        resolveall();
      });
    });
  }

  removeLayer(lyr) {
    this.layerHandler.removeLayer(lyr);
  }

  create(dom, baseUrl) {
    const viewer = {};
    Object.defineProperty(viewer, 'document', {
      value: dom,
      enumerable: false,
      writable: false,
      configurable: false
    });
    const map = new maptalks.Map(dom, { ...Tools.copy(mapConfig), seamlessZoom: false });
    Object.defineProperty(viewer, 'map', {
      value: map,
      enumerable: false,
      writable: false,
      configurable: false
    });
    this.defaultView = {
      center: [...mapConfig.center],
      zoom: mapConfig.zoom,
      pitch: mapConfig.pitch,
      bearing: mapConfig.bearing
    };
    // 生成默认threeLayer图层
    const threeLayer = new ThreeLayer('threeLayer', {
      interactive: true,
      forceRenderOnMoving: true,
      forceRenderOnRotating: true,
      animation: false
    });
    // eslint-disable-next-line sonarjs/no-identical-functions
    threeLayer.prepareToDraw = () => {
      this.lightsControl = new LightsControl(viewer);
      this.animatiionThree(viewer, threeLayer);
    };

    // 根图层-必须
    const groupLayer = new GroupGLLayer('group', [threeLayer], {
      sceneConfig,
      onlyWebGL1: false
    });
    groupLayer.on('postprocessstart', () => {
      console.log('开始后处理。。。。。。。。。');
    });

    groupLayer.addTo(map);
    map.groupLayer = groupLayer;
    Object.defineProperty(viewer, 'groupLayer', {
      value: groupLayer,
      enumerable: false,
      writable: false,
      configurable: false
    });

    Object.defineProperty(viewer, 'threeLayer', {
      value: threeLayer,
      enumerable: false,
      writable: false,
      configurable: false
    });

    Object.defineProperty(viewer, 'baseUrl', {
      value: baseUrl || process.env.VITE_APP_API_BASE_URL,
      enumerable: false,
      writable: false,
      configurable: false
    });
    return viewer;
  }

  save() {
    this.map.options.centerCross = false;
    this.map.options.overviewControl = false;
    this.map.options.scaleControl = false;
    this.map.options.zoomControl = false;
    return this.map.toJSON({
      baseLayer: true,
      layers: true
    });
  }

  outputMaptalksEnv() {
    const data = this.map.toJSON();
    delete data.layers;
    return data;
  }

  outputLayerGroup() {
    const group = this.map.getLayer('group');
    if (group) {
      const { layers } = group.toJSON();
      return { layers };
    }
    return undefined;
  }

  outputFile() {
    FileManager.saveToFile(this.map);
  }

  remove() {
    this.envManager = undefined;
    this.map.remove();
    setTimeout(() => {
      this.map = null;
    }, 100);
  }

  reLoad(sceneconfig, document, baseUrl) {
    this.map.remove();
    setTimeout(() => {
      this.map = null;
      this.envManager = null;
      this.defaultView = null;
      this.viewControl = null;
      this.postEffect = null;
      this.styleList = [];
      // this.bloomLayer = createLayer(2);
      this.bloomStoreMateriels = {};
      // if (options && options.defaultView) {
      //   this.defaultView = Tools.copy(options.defaultView);
      // }
      const result = this.formatConfig(sceneconfig);
      const threeConfig = sceneconfig.environment;
      this.init(document, result, threeConfig, baseUrl);
    }, 100);
  }

  async validation(dom) {
    // fetch('http://bi.frontop.cn:12345/bi-system/user/login', {
    //   method: 'post',
    //   body: JSON.stringify({
    //     username: Decrypt('E4dMWqTv+W3kRd03gSxOLQ=='),
    //     password: Encrypt('PNiHD=AEEFy')
    //   }),
    //   headers: {
    //     'Content-Type': 'application/json'
    //   }
    // }).then((response) => {
    //   const result = response.json();
    //   result.then((res) => {
    //     if (res.message !== '登录成功') {
    //       dom.remove();
    //     }
    //   });
    // });
    const user = Decrypt('E4dMWqTv+W3kRd03gSxOLQ==');
    fetch('http://127.0.0.1:8868/frontop', {
      method: 'post',
      body: JSON.stringify({
        user
      })
    }).then((response) => {
      const result = response.json();
      result.then((res) => {
        // 检查服务端校验的结果
        if (res.message !== '用户已授权') dom.remove();
        // 检查服务端返回的用户名是否跟SDK一致
        const retStr = Decrypt(res.data).split('@@');
        if (user !== retStr[0]) dom.remove();
        // 检查服务端和客户端时间差，超过5分钟视为遭到人为修改系统时间，校验不通过
        const serverTime = new Date(retStr[1]);
        if (Math.abs(serverTime - new Date()) > 60000) dom.remove();
      });
    });
  }
}

export default { Funcity };
