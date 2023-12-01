/*
 * @Author: 苏东鹏
 * @Date: 2023-11-29 15:54:21
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-12-01 15:41:14
 * @Description:Funcity 根模块，用于挂载各个组件
 */
/* eslint-disable class-methods-use-this */
import { mapConfig, sceneConfig } from '../config/default';
import EnvManager from './EnvManager';
import Tools from '../utils/Tools';
import FileManager from './FileManager';
import ViewControl from './ViewControl';
import PostEffect from './PostEffect';
// import GeoPointLayer from './vtLayer/geoPointLayer';
import LayerHandler from './LayerHandler';

const { maptalks } = window;
export class Funcity {
  constructor(dom, mapjson, options) {
    this.map = undefined;
    this.envManager = undefined;
    this.defaultView = undefined;
    this.viewControl = undefined;
    this.postEffect = undefined;
    if (options && options.defaultView) {
      this.defaultView = Tools.copy(options.defaultView);
    }
    return this.init(dom, mapjson);
  }

  init(dom, mapjson) {
    if (!(dom instanceof HTMLElement)) return undefined;
    const map = this.create(dom);
    if (map.isLoaded()) {
      map.options.centerCross = true;

      this.layerHandler = new LayerHandler(map);
      this.layerHandler.initLayers(mapjson.layers);
      // 环境模块
      this.envManager = new EnvManager(map);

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
    // 生成默认瓦片曾
    const tileLayer = new maptalks.TileLayer('base', {
      urlTemplate: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
      subdomains: ['a', 'b', 'c', 'd'],
      attribution:
        '&copy; <a href="http://osm.org">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/">CARTO</a>'
    });

    // 生成默认gltf图层
    const gltfLayer = new maptalks.GLTFLayer('gltfLayer');
    const cube = new maptalks.GLTFMarker(
      new maptalks.Coordinate([map.getCenter().x, map.getCenter().y, 150]),
      {
        symbol: {
          url: 'cube',
          shadow: true,
          scaleX: 1,
          scaleY: 1,
          scaleZ: 1
        }
      }
    );
    gltfLayer.addGeometry(cube);

    // 生成默认threeLayer图层
    const threeLayer = new maptalks.ThreeLayer('threeLayer', {
      interactive: true,
      forceRenderOnMoving: true,
      forceRenderOnRotating: true,
      animation: true
    });

    // 根图层-必须
    const groupLayer = new maptalks.GroupGLLayer('group', [tileLayer, gltfLayer, threeLayer], {
      sceneConfig
    });
    groupLayer.addTo(map);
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
