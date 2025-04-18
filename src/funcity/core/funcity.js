/* eslint-disable no-param-reassign */
/* eslint-disable no-unused-vars */
/* eslint-disable no-shadow */
/* eslint-disable sonarjs/no-identical-functions */
/*
 * @Author: 苏东鹏
 * @Date: 2023-11-29 15:54:21
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-10-16 16:43:38
 * @Description:Funcity 根模块，用于挂载各个组件
 */
/* eslint-disable class-methods-use-this */
// eslint-disable-next-line import/no-extraneous-dependencies
import * as maptalks from 'maptalks-gl';
import { GroupGLLayer } from 'maptalks-gl';
import { ThreeLayer } from 'maptalks.three';
import TWEEN from '@tweenjs/tween.js';
// import * as reshader from '@maptalks/reshader.gl';
import { addEventListener } from './eventHandle/eventHandle';
import { ACESFilmicToneMapping, PCFSoftShadowMap, Vector3 } from '../lib/three144';
import { Encrypt, Decrypt } from '../utils/crypto';
import { mapConfig, sceneConfig } from '../config/default';
import EnvManager from './EnvManager';
import ViewControl from './ViewControl';
import PostEffect from './PostEffect';
import EventHandle from './eventHandle';
import LayerHandler from './LayerHandler';
import SkyBox from './skybox/SkyBox';
import SkyManager from './skyManager';
import LightHandler from './ThreeManager/LightHandler';
import LayerClickHandle from './LayerHandler/LayerClickHandle';
import DrawTool from './interactive/DrawTool';
import FTToolTips from '../effects/tooltips';
import { MathTool } from '../utils';
import * as THREE from '../lib/three144';

// import FtEarth from './earthHandle/ftearth';
// import TileMaskManager from './tileMaskManager';
// import ExportUtil from '../utils/exportUtil';
console.clear();

window.maptalks = maptalks;
// 记录总解密时间
window.totalDecryptTime = 0;
// window.typeUrl = null;
/**
 ***
 *
 * @description Funcity
 * @param {HTMLElement} dom -  MAP挂载容器
 * @param {Object} config - 图层配置
 * @param {string} baseUrl - 图层中资源路径前缀
 * @param {Array} StyleList - 模板配置
 * @param {Object} options - { onloadprocess: () => {} } onloadprocess为加载图层进度事件
 * @returns {Funcity} - Funcity实例
 */
export class Funcity {
  constructor(dom, config, baseUrl, styleList, options = {}) {
    // this.validation(dom);
    this.map = null;
    this.envManager = null;
    this.defaultView = null;
    this.viewControl = null;
    this.postEffect = null;
    this.styleList = styleList || [];
    this.options = options;
    this.configs = config;
    this.overallLightConfig = {
      target: [0, 0, 0],
      rotateY: 56,
      rotateX: -38,
      distance: 700
    };
    this.showType = this.options.showType ? this.options.showType : 'view';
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

    // 导出模板配置
    // const exportConfig = {
    //   layers: config.layers,
    //   environment: {
    //     lights: threeConfig.lights
    //   },
    //   config
    // };
    // ExportUtil.exportConfig(exportConfig);

    this.init(dom, result, threeConfig, baseUrl);
  }

  formatConfig(config) {
    const params = config;

    const { lights, shadow, viewpoint, specialEffects } = params.maptalksMap.options;
    const { ambient, skyBox, skyCloud, skyType } = params.environment;

    const data = {
      defaultView: {
        bearing: viewpoint.roams.length > 0 ? viewpoint.roams[0].bearing : 47.92,
        center: viewpoint.roams.length > 0 ? viewpoint.roams[0].center : [114.382389, 22.722853],
        pitch: viewpoint.roams.length > 0 ? viewpoint.roams[0].pitch : 79.7,
        zoom: viewpoint.roams.length > 0 ? viewpoint.roams[0].zoom : 18.24
      },
      extent: params.maptalksMap.extent || { xmin: 0, ymin: 0, xmax: 180, ymax: 90 },
      ambient,
      lights,
      shadow,
      skyBox,
      skyCloud,
      skyType,
      viewpoint,
      specialEffects
    };
    return {
      layers: params.layers,
      ...data
    };
  }

  initByConfig(dom, config, threeConfig, baseUrl, handler) {
    const _this = this;
    // 导出之后不需要添加baseUrl
    const newbaseUrl = baseUrl.includes('./assets') ? '' : baseUrl;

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
      devicePixelRatio: window.devicePixelRatio,
      lights: {
        ...config.lights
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
      seamlessZoom: true,
      panAnimation: false,
      attribution: {
        content: 'ftcity'
      }
    });
    Object.defineProperty(viewer, 'map', {
      value: map,
      enumerable: false,
      writable: false,
      configurable: false
    });
    Object.defineProperty(viewer, 'showType', {
      value: this.showType,
      enumerable: false,
      writable: false,
      configurable: false
    });

    this.defaultView = config.defaultView;

    if (!this.onLayerClick) {
      Object.defineProperty(this, 'onLayerClick', {
        get() {
          return this.LayerClick;
        },
        set(callback) {
          this.LayerClick = callback;
          addEventListener('sendInfo', (payload) => {
            _this.lastClickObj = payload;
            setTimeout(() => {
              _this.lastClickObj = null;
            }, 500);
            callback(payload);
          });
        }
      });
    }

    const threeLayer = new ThreeLayer('threeLayer', {
      forceRenderOnMoving: false,
      forceRenderOnRotating: false,
      animation: true,
      // geometryEvents: false,
      // hitDetect: false,
      fps: 1,
      zIndex: 1000
    });
    // threeLayer.reshader = reshader;
    this.addThree2Coord(threeLayer);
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
      this.layerClickHandle = new LayerClickHandle(viewer);
      this.createOverallLight(threeLayer);

      Object.defineProperty(viewer, 'layerClickHandle', {
        value: this.layerClickHandle,
        enumerable: false,
        writable: false,
        configurable: false
      });

      // 动态天空和图层

      this.sky = new SkyManager(
        threeLayer,
        config.skyCloud,
        `${
          newbaseUrl +
          (config.skyCloud.imageUrl
            ? config.skyCloud.imageUrl
            : 'version-test/assets/scene/skyTextures/')
        }`
      );

      this.sky.enabled = config.skyType === 'skyCloud' && config.skyCloud.isOpen;
      threeLayer.addMesh(this.sky);
      Object.defineProperty(viewer, 'sky', {
        value: this.sky,
        enumerable: false,
        writable: false,
        configurable: false
      });
      window.layerClickHandle = this.layerClickHandle;
      if (handler) handler(viewer);
      this.eventHandle = new EventHandle(viewer, {
        lightHandler: this.lightHandler,
        postEffect: this.postEffect,
        envManager: this.envManager,
        layerHandler: this.layerHandler,
        onLoadProcess: this.options.onLoadProcess
      });
      // const earth = new FtEarth(
      //   'http://t0.tianditu.gov.cn/img_c/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=0e018e8c8af00c9073d72c6e4def7729'
      // );
      // threeLayer.addMesh(earth);
      // this.tileMaskManager = new TileMaskManager(viewer, this.layerHandler);
    };

    const sceneConfigClone = JSON.parse(JSON.stringify(sceneConfig));
    sceneConfigClone.postProcess = config.specialEffects;
    // sceneConfigClone.postProcess.enable = false;
    sceneConfigClone.environment = config.skybox;
    const groupLayer = new GroupGLLayer('group', [threeLayer], {
      sceneConfig: sceneConfigClone,
      onlyWebGL1: false
    });
    groupLayer.on('renderstart', () => {
      TWEEN.update();
    });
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
    const viewerBaseUrl = newbaseUrl === undefined ? process.env.VITE_APP_API_BASE_URL : newbaseUrl;
    Object.defineProperty(viewer, 'baseUrl', {
      value: viewerBaseUrl,
      enumerable: false,
      writable: false,
      configurable: false
    });
    return viewer;
  }

  createOverallLight(threeLayer) {
    this.overallLight = new THREE.DirectionalLight('#ffffff', 0.1);
    this.overallLight.name = 'overalllight';
    this.overallLight.cid = 'overalllight';
    const threePosition = threeLayer.coordinateToVector3([113.386909, 23.140792], 0);
    this.overallLight.target.position.set(threePosition.x, threePosition.y, threePosition.z);
    const { pos } = this.lightHandler.lightUtils.getLightPositionAndDisitance({
      rotateY: 56,
      rotateX: -38,
      distance: 700,
      target: [113.386909, 23.140792, 0]
    });
    this.overallLight.position.copy(pos);
    this.overallLight.castShadow = true;
    this.overallLight.shadow.radius = 500;
    this.overallLight.shadow.bias = -0.0000001;
    this.overallLight.shadow.focus = 1;

    // 大场景增大近平面
    this.overallLight.shadow.camera.far = 700 * 2 || 8000;
    this.overallLight.shadow.camera.near = Math.max(
      1,
      this.overallLight.shadow.camera.far / 100000
    );
    this.overallLight.shadow.mapSize.set(2048, 2048);
    const d = 300; // 512
    this.overallLight.shadow.camera.left = -d;
    this.overallLight.shadow.camera.right = d;
    this.overallLight.shadow.camera.bottom = -d;
    this.overallLight.shadow.camera.top = d;

    this.overallLight.shadow.camera.updateProjectionMatrix();
    this.lightHandler.lights.add(this.overallLight);
    this.overallLight.target.updateWorldMatrix();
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
  }

  // eslint-disable-next-line sonarjs/cognitive-complexity
  init(dom, config, threeConfig, baseUrl) {
    if (!(dom instanceof HTMLElement)) return undefined;
    // 初始化完threeLayer，初始化图层；
    const threeLoadedHandler = (styleList) => {
      return (viewerObj) => {
        this.map.addEventListener('resourceRendered', () => {
          this.viewControl.flyViews(config.viewpoint.roams);
          if (config.viewpoint.isAutoRotate) {
            this.viewControl.autoRotate(config.viewpoint.isAutoRotate);
          }
        });
        // this.map.addEventListener('viewchange', () => {
        //   console.log(1111);
        // });
        this.map.addEventListener('dragrotating', () => {
          this.updateShadow();
        });
        this.map.addEventListener('moving', () => {
          this.updateShadow();
        });
        this.map.addEventListener('zooming', () => {
          this.updateShadow();
        });
        // 设置hdr
        this.envManager.setThreeHdr(config.ambient);
        // 初始化图层
        this.layerHandler = new LayerHandler(viewerObj, styleList, this.options);
        this.layersConfig = this.layerHandler.initLayers(config.layers, 'init');
      };
    };

    const viewer = this.initByConfig(
      dom,
      config,
      threeConfig,
      baseUrl,
      threeLoadedHandler(this.styleList)
    );

    window.viewer = viewer;
    const { map } = viewer;

    this.drawTool = new DrawTool(viewer);
    const vectorLayer = new maptalks.VectorLayer('vectorLayer');
    vectorLayer.addTo(map);

    if (map.isLoaded()) {
      // map.options.centerCross = true;

      // 天空盒图层
      this.skyboxLayer = new SkyBox(viewer, config.skyBox);
      Object.defineProperty(viewer, 'skyBox', {
        value: this.skyboxLayer,
        enumerable: false,
        writable: false,
        configurable: false
      });
      // 环境模块
      this.envManager = new EnvManager(viewer);
      this.envManager.skyBox.enable = config.skyType === 'skyBox';
      Object.keys(this.envManager).forEach((key) => {
        Object.keys(this.envManager[key]).forEach((subKey) => {
          if (key === 'ambient' || key === 'dirctionLight') return;
          if (config[key]) {
            if (key === 'skyBox' && subKey === 'enable') {
              this.envManager[key][subKey] = config.skyType === 'skyBox';
            } else {
              this.envManager[key][subKey] = config[key][subKey];
            }
          }
        });
      });
      // 视角模块
      this.viewControl = new ViewControl(map);
      // 后处理
      this.postEffect = new PostEffect(map);

      // 初始化视角
      // this.viewControl.flyViews(config.viewpoint.roams);
      // if (config.viewpoint.isAutoRotate) {
      //   this.viewControl.autoRotate(config.viewpoint.isAutoRotate);
      // }
    }

    this.map = map;
    this.viewer = viewer;
    this.viewer.funcity = this;
    return this;
  }

  communication(funcName, props, callback) {
    if (this.eventHandle) {
      const eventList = {
        switchScene: (res) => {
          const curconfig = this.configs.length ? this.configs[res] : this.configs;
          this.eventHandle.switchScene(curconfig, callback);
        },
        switchLayer: (res) => {
          this.eventHandle.switchLayerVisible(res, callback);
        },
        setDomState: (res) => {
          if (this.lastClickObj) {
            this.tooltips = new FTToolTips(this.viewer, this.lastClickObj, res);
          }
        }
      };
      eventList[funcName](props);
    } else {
      setTimeout(() => {
        this.communication(funcName, props, callback);
      }, 500);
    }
  }

  switchSceneById(sceneId) {
    const targetScene = this.configs.find(
      (scene) => scene.id === sceneId || scene.tableId === sceneId
    );
    if (targetScene) {
      this.eventHandle.switchScene(targetScene);
    }
  }

  addCityLayers(citys) {
    this.layerHandler.initLayers([citys]).forEach((lyrconfig) => {
      const oldconfigs = this.layersConfig.filter((oldlyrconfig) => {
        return oldlyrconfig.name !== lyrconfig.name;
      });
      this.layersConfig = [...oldconfigs, lyrconfig];
    });
    return this.layersConfig;
  }

  updateCityStyle(citys) {
    return this.layerHandler.updateLayersStyle([citys]);
  }

  resetLayerThree(layers) {
    this.layerHandler.initLayers([layers], 'reset').forEach((lyrconfig) => {
      const oldconfigs = this.layersConfig.filter((oldlyrconfig) => {
        return oldlyrconfig.name !== lyrconfig.name;
      });
      this.layersConfig = [...oldconfigs, lyrconfig];
    });
    return this.layersConfig;
  }

  addThree2Coord(threeLayer) {
    threeLayer.vector3ToCoordinate = function (coordinate, z, out) {
      const map = this.getMap();
      if (!map) {
        return null;
      }
      const TEMP_COORD = new maptalks.Coordinate(0, 0);
      const TEMP_POINT = new maptalks.Point(0, 0);
      const isArray = Array.isArray(coordinate);
      if (isArray) {
        // eslint-disable-next-line prefer-destructuring
        TEMP_COORD.x = coordinate[0];
        // eslint-disable-next-line prefer-destructuring
        TEMP_COORD.y = coordinate[1];
      } else if (!(coordinate instanceof maptalks.Coordinate)) {
        coordinate = new maptalks.Coordinate(coordinate);
      }
      const res = map.getGLRes ? map.getGLRes() : map.getGLZoom();
      let p = null;
      if (map.coordToPointAtRes) {
        p = map.pointAtResToCoordinate(isArray ? TEMP_COORD : coordinate, res, TEMP_POINT);
      } else {
        p = map.pointToCoordinate(isArray ? TEMP_COORD : coordinate, res, TEMP_POINT);
      }
      if (out) {
        out.x = p.x;
        out.y = p.y;
        out.z = z;
      }
      return { x: p.x, y: p.y, z };
    };
  }

  switchTemplate(styleList, layerList, callback = null) {
    const layers = layerList || this.layersConfig;
    this.styleList = styleList;
    this.layerHandler.setStyleList(styleList);
    const cityslayers = layers.filter((item) => {
      return item.name === 'fun城市';
    })[0];
    const citys = cityslayers ? cityslayers.layers : null;
    if (citys) {
      this.updateCityStyle(cityslayers);
    }

    const sceneEnv = styleList.find((v) => v.type === 'sceneEnv').config;
    const globalEnv = styleList.find((v) => v.type === 'globalEnv').config;
    const { lights } = sceneEnv;
    const postProcess = globalEnv.specialEffects;
    const { skyBox, ambient } = sceneEnv;
    // 灯光
    if (lights) {
      this.lightHandler.resetLights(lights);
    }
    // postProcess
    if (postProcess) {
      this.postEffect.setSceneConfig(postProcess);
    }
    // skyBox
    if (skyBox) {
      Object.keys(skyBox).forEach((v) => {
        this.envManager.skyBox[v] = skyBox[v];
      });
    }
    // hdr
    if (ambient) {
      this.envManager.setThreeHdr(ambient);
    }
    this.switchBaseMapStyle(styleList, layers).then(() => {
      if (callback) callback();
    });
  }

  switchStyle(state, layerList, styleList, callback = null) {
    const layers = layerList || this.layersConfig;
    this.styleList = styleList;
    this.layerHandler.setStyleList(styleList);
    const cityslayers = layers.filter((item) => {
      return item.name === 'fun城市';
    })[0];
    const citys = cityslayers ? cityslayers.layers : null;
    if (citys) {
      this.updateCityStyle(cityslayers);
    }

    const sceneEnv = styleList.find((v) => v.type === 'sceneEnv').config;
    const globalEnv = styleList.find((v) => v.type === 'globalEnv').config;
    const { lights } = sceneEnv;
    const postProcess = globalEnv.specialEffects;
    const { skyBox, ambient } = sceneEnv;
    // 灯光
    if (lights) {
      // eslint-disable-next-line no-unused-expressions
      state && (state.environment.lights = lights);
      this.lightHandler.resetLights(lights);
    }
    // postProcess
    if (postProcess) {
      // eslint-disable-next-line no-unused-expressions
      state && (state.maptalksMap.options.specialEffects = postProcess);
      this.postEffect.setSceneConfig(postProcess);
    }
    // skyBox
    if (skyBox) {
      // eslint-disable-next-line no-unused-expressions
      state && (state.environment.skyBox = skyBox);
      Object.keys(skyBox).forEach((v) => {
        this.envManager.skyBox[v] = skyBox[v];
      });
    }
    // hdr
    if (ambient) {
      // eslint-disable-next-line no-unused-expressions
      state && (state.environment.ambient = ambient);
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
        return l.dataType === 'base';
      })[0];
      // eslint-disable-next-line sonarjs/cognitive-complexity
      const promiselist = this.layerHandler.labor.tilelayers
        .filter((v) => v.options.layerType === 'wmts')
        .map((tilelayer) => {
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
                tilelayer.options.enable = false;
                tilelayer.reload(tilelayer.options);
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

  updateShadow() {
    const smallerZoom = 22;
    const smallerWidth = 1.03;
    const curzoom = this.map.getZoom();
    if (curzoom < 14) {
      this.overallLight.visible = false;
      return;
    }
    const z = this.viewer.threeLayer.altitudeToVector3(1, 1).x;
    const extent = this.viewer.map.getExtent();
    const lefttop = this.viewer.threeLayer.coordinateToVector3([extent.xmin, extent.ymax], z);
    const leftbottom = this.viewer.threeLayer.coordinateToVector3([extent.xmin, extent.ymin], z);
    const righttop = this.viewer.threeLayer.coordinateToVector3([extent.xmax, extent.ymax], z);
    const width = lefttop.distanceTo(righttop);
    const height = lefttop.distanceTo(leftbottom);
    let maxvalue = Math.max(width, height);
    // if (maxvalue > 300) {
    //   this.overallLight.visible = false;
    //   return;
    // }
    const curmaxwidth = MathTool.calculatePowerOfTwo(smallerWidth, smallerZoom - curzoom) * 2;
    maxvalue = maxvalue > curmaxwidth ? curmaxwidth : maxvalue;

    // console.log(maxvalue);
    const planewidth = maxvalue * 1.4;
    const planGeometry = new THREE.PlaneGeometry(planewidth, planewidth);
    const center = this.viewer.map.getCenter();
    const centervec = this.viewer.threeLayer.coordinateToVector3([center.x, center.y], z);
    const isupdate = this.calcShouldUpdate(maxvalue, centervec);
    if (!isupdate) {
      return;
    }
    // 更新灯光范围
    if (this.overallLight) {
      this.overallLight.visible = true;
      this.overallLight.shadow.camera.left = -maxvalue;
      this.overallLight.shadow.camera.right = maxvalue;
      this.overallLight.shadow.camera.bottom = -maxvalue;
      this.overallLight.shadow.camera.top = maxvalue;
      this.overallLight.shadow.camera.updateProjectionMatrix();
      this.lightHandler.lightUtils.setTargetPosition(this.overallLight, [center.x, center.y, z]);
      this.overallLightConfig.target = [center.x, center.y, z];
      this.lightHandler.updateLightTargetPosition(this.overallLightConfig, this.overallLight);
      this.overallLight.target.updateWorldMatrix();
    }
    if (this.viewer.shadowplane) {
      this.viewer.shadowplane.geometry = planGeometry;
    } else {
      const vertexShader = [
        THREE.ShaderChunk.common,
        THREE.ShaderChunk.bsdfs,
        THREE.ShaderChunk.shadowmap_pars_vertex,
        'void main() {',
        THREE.ShaderChunk.beginnormal_vertex,
        THREE.ShaderChunk.defaultnormal_vertex,

        THREE.ShaderChunk.begin_vertex,
        THREE.ShaderChunk.project_vertex,
        THREE.ShaderChunk.worldpos_vertex,
        THREE.ShaderChunk.shadowmap_vertex,
        '}'
      ].join('\n');
      const uniforms = {
        time: { type: 'f', value: 0 }
      };
      const fragmentShader = [
        THREE.ShaderChunk.common,
        THREE.ShaderChunk.packing,
        THREE.ShaderChunk.bsdfs,
        THREE.ShaderChunk.lights_pars_begin,
        THREE.ShaderChunk.shadowmap_pars_fragment,
        THREE.ShaderChunk.shadowmask_pars_fragment,
        'uniform float opacity;',
        'void main() {',
        '	vec4 ambient = vec4(0.3, 0.3, 0.3, 1.0);',
        '	vec3 col = vec3(getShadowMask());',
        '	vec4 colors = ambient + vec4(col, opacity);',
        '	gl_FragColor = vec4(1.-step(0.,1.-col.x),1.-step(0.,1.-col.x),1.-step(0.,1.-col.x),(1.-col.x)*0.6);',
        '}'
      ].join('\n');
      const material = new THREE.ShaderMaterial({
        side: THREE.DoubleSide,
        uniforms: THREE.UniformsUtils.merge([
          THREE.UniformsLib.fog,
          THREE.UniformsLib.lights,
          uniforms
        ]),
        vertexShader,
        fragmentShader,
        transparent: true,
        uniformsNeedUpdate: true,
        fog: true,
        lights: true
      });
      const shadowplane = new THREE.Mesh(planGeometry, material);
      shadowplane.castShadow = false;
      shadowplane.receiveShadow = true;
      const scene = this.viewer.threeLayer.getScene();
      scene.add(shadowplane);
      Object.defineProperty(this.viewer, 'shadowplane', {
        value: shadowplane,
        enumerable: false,
        writable: false,
        configurable: false
      });
      setInterval(() => {
        material.uniforms.time.value += 0.01;
      }, 100);
    }
    this.viewer.shadowplane.position.set(centervec.x, centervec.y, centervec.z);
  }

  calcShouldUpdate(maxvalue, center) {
    if (!this.viewer.shadowplane) {
      return true;
    }
    const formervalue = this.viewer.shadowplane.geometry.parameters.height;
    if (formervalue / 1.7 > maxvalue) {
      return true;
    }
    const formerCenter = this.viewer.shadowplane.position;
    const longerDistance = Math.max(
      Math.abs(formerCenter.x - center.x),
      Math.abs(formerCenter.y - center.y)
    );

    if (longerDistance + maxvalue / 2 > (formervalue / 2) * 0.8) {
      return true;
    }
    return false;
  }

  removeLayer(lyr) {
    this.layerHandler.removeLayer(lyr);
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
