/*
 * @Author: 苏东鹏
 * @Date: 2023-11-29 15:54:21
 * @LastEditors: cy
 * @LastEditTime: 2024-01-09 15:09:45
 * @Description:Funcity 根模块，用于挂载各个组件
 */
/* eslint-disable class-methods-use-this */

import * as maptalks from 'maptalks';
import { GroupGLLayer } from '@maptalks/gl-layers';
import { ThreeLayer } from 'maptalks.three';
import { mapConfig, sceneConfig } from '../config/default';
import EnvManager from './EnvManager';
import Tools from '../utils/Tools';
import FileManager from './FileManager';
import ViewControl from './ViewControl';
import PostEffect from './PostEffect';
import LayerHandler from './LayerHandler';

export class Funcity {
  constructor(dom, config, baseUrl) {
    this.map = null;
    this.envManager = null;
    this.defaultView = null;
    this.viewControl = null;
    this.postEffect = null;
    // if (options && options.defaultView) {
    //   this.defaultView = Tools.copy(options.defaultView);
    // }
    const result = this.formatConfig(config);
    console.log(result);
    return this.init(dom, result, baseUrl);
  }

  formatConfig(config) {
    // const state = {};
    const params = config;
    console.log(config);

    const { bearing, center, pitch, zoom, ambient, dirctionLight, shadow, skybox, viewpoint } =
      params.maptalksMap.options;

    const data = {
      defaultView: {
        bearing,
        center,
        pitch,
        zoom
      },
      extent: params.maptalksMap.extent || { xmin: 0, ymin: 0, xmax: 180, ymax: 90 },
      ambient,
      dirctionLight,
      shadow,
      skybox,
      viewpoint
    };
    return {
      layers: params.layers,
      ...data
    };
  }

  initByConfig(dom, config, baseUrl) {
    const viewer = {};
    Object.defineProperty(viewer, 'document', {
      value: dom,
      enumerable: false,
      writable: false,
      configurable: false
    });
    const map = new maptalks.Map(dom, {
      ...config.defaultView,
      lights: {
        ...mapConfig.lights
      }
    });
    Object.defineProperty(viewer, 'map', {
      value: map,
      enumerable: false,
      writable: false,
      configurable: false
    });
    this.defaultView = config.defaultView;
    const extent = new maptalks.Extent(config.extent);
    map.setMaxExtent(extent);

    const threeLayer = this.initThreeLayer(map);

    const groupLayer = new GroupGLLayer('group', [threeLayer], {
      sceneConfig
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
      forceRenderOnMoving: true,
      forceRenderOnRotating: true,
      animation: true,
      zIndex: 999
    });
  }

  init(dom, config, baseUrl) {
    if (!(dom instanceof HTMLElement)) return undefined;
    const viewer = config ? this.initByConfig(dom, config, baseUrl) : this.create(dom, baseUrl);
    const { map } = viewer;
    if (map.isLoaded()) {
      map.options.centerCross = true;

      this.layerHandler = new LayerHandler(viewer);
      this.layerHandler.initLayers(config.layers);
      // 环境模块
      this.envManager = new EnvManager(map);
      Object.keys(this.envManager).forEach((key) => {
        Object.keys(this.envManager[key]).forEach((subKey) => {
          this.envManager[key][subKey] = config[key][subKey];
        });
      });
      // 视角模块
      this.viewControl = new ViewControl(map);

      // 后处理
      this.postEffect = new PostEffect(map);

      // 初始化视角
      this.viewControl.flyViews(config.viewpoint.roams);
    }
    this.map = map;
    this.viewer = viewer;
    return this;
  }

  create(dom, baseUrl) {
    const viewer = {};
    Object.defineProperty(viewer, 'document', {
      value: dom,
      enumerable: false,
      writable: false,
      configurable: false
    });
    const map = new maptalks.Map(dom, Tools.copy(mapConfig));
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
      animation: true
    });

    // 根图层-必须
    const groupLayer = new GroupGLLayer('group', [threeLayer], {
      sceneConfig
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
}

export default { Funcity };
