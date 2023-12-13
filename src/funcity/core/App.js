/*
 * @Author: 苏东鹏
 * @Date: 2023-11-29 15:54:21
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2023-12-12 17:48:25
 * @Description:Funcity 根模块，用于挂载各个组件
 */
/* eslint-disable class-methods-use-this */
import { mapConfig, sceneConfig } from '../config/default';
import EnvManager from './EnvManager';
import Tools from '../utils/Tools';
import FileManager from './FileManager';
import ViewControl from './ViewControl';
import PostEffect from './PostEffect';
import LayerHandler from './LayerHandler';

const { maptalks } = window;
export class Funcity {
  constructor(dom, config) {
    this.map = undefined;
    this.envManager = undefined;
    this.defaultView = undefined;
    this.viewControl = undefined;
    this.postEffect = undefined;
    // if (options && options.defaultView) {
    //   this.defaultView = Tools.copy(options.defaultView);
    // }
    return this.init(dom, config);
  }

  initByConfig(dom, config) {
    const map = new maptalks.Map(dom, {
      ...config.defaultView,
      lights: {
        ...mapConfig.lights
      }
    });

    this.defaultView = config.defaultView;
    const extent = new maptalks.Extent(config.extent);
    map.setMaxExtent(extent);

    const threeLayer = this.initThreeLayer(map);

    const groupLayer = new maptalks.GroupGLLayer('group', [threeLayer], {
      sceneConfig
    });
    groupLayer.addTo(map);
    return map;
  }

  initThreeLayer() {
    return new maptalks.ThreeLayer('threeLayer', {
      forceRenderOnMoving: true,
      forceRenderOnRotating: true,
      animation: true,
      zIndex: 999
    });
  }

  init(dom, config) {
    if (!(dom instanceof HTMLElement)) return undefined;
    const map = config ? this.initByConfig(dom, config) : this.create(dom);
    if (map.isLoaded()) {
      map.options.centerCross = true;

      this.layerHandler = new LayerHandler(map);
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
    }
    this.map = map;
    return this;
  }

  create(dom) {
    const map = new maptalks.Map(dom, Tools.copy(mapConfig));
    this.defaultView = {
      center: [...mapConfig.center],
      zoom: mapConfig.zoom,
      pitch: mapConfig.pitch,
      bearing: mapConfig.bearing
    };
    // 生成默认threeLayer图层
    const threeLayer = new maptalks.ThreeLayer('threeLayer', {
      interactive: true,
      forceRenderOnMoving: true,
      forceRenderOnRotating: true,
      animation: true
    });

    // 根图层-必须
    const groupLayer = new maptalks.GroupGLLayer('group', [threeLayer], {
      sceneConfig
    });
    groupLayer.addTo(map);
    map.groupLayer = groupLayer;
    return map;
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
