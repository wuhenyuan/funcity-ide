/* eslint-disable class-methods-use-this */
import { mapConfig, sceneConfig } from '../config/default';
import LayerManager from './LayerManager';
import EnvManager from './EnvManager';
import Tools from '../utils/Tools';
import FileManager from './FileManager';

const { maptalks } = window;
export class Funcity {
  constructor(dom, mapjson) {
    this.map = undefined;
    this.layerManager = undefined;
    this.envManager = undefined;
    return this.init(dom, mapjson);
  }

  init(dom, mapjson) {
    if (!(dom instanceof HTMLElement)) return undefined;
    const map = mapjson ? FileManager.input(dom, mapjson) : this.create(dom);
    if (map.isLoaded()) {
      map.options.centerCross = true;
      // 图层管理模块
      this.layerManager = new LayerManager(map);
      this.layerManager.log();
      // 环境模块
      this.envManager = new EnvManager(map);
    }
    this.map = map;
    return this;
  }

  create(dom) {
    const map = new maptalks.Map(dom, Tools.copy(mapConfig));
    // 生成默认group
    const tileLayer = new maptalks.TileLayer('base', {
      urlTemplate: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
      subdomains: ['a', 'b', 'c', 'd'],
      attribution:
        '&copy; <a href="http://osm.org">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/">CARTO</a>'
    });
    const groupLayer = new maptalks.GroupGLLayer('group', [tileLayer], { sceneConfig });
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

  remove() {
    this.layerManager.list = [];
    this.envManager = undefined;
    this.map.remove();
    this.map = null;
  }
}

export default { Funcity };
