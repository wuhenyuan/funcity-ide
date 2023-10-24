/* eslint-disable class-methods-use-this */
import { mapConfig, sceneConfig } from '../config/default';
import LayerManager from './LayerManager';
import EnvManager from './EnvManager';
import Tools from '../utils/Tools';

const { maptalks } = window;
export class Funcity {
  constructor(dom) {
    this.layerManager = undefined;
    this.envManager = undefined;
    return this.init(dom);
  }

  init(dom) {
    if (!dom || !(dom instanceof HTMLElement)) return undefined;
    const map = new maptalks.Map(dom, Tools.copy(mapConfig));
    if (map.isLoaded()) {
      // 生成默认group
      const tileLayer = new maptalks.TileLayer('base', {
        urlTemplate: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
        subdomains: ['a', 'b', 'c', 'd'],
        attribution:
          '&copy; <a href="http://osm.org">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/">CARTO</a>'
      });
      const groupLayer = new maptalks.GroupGLLayer('group', [tileLayer], { sceneConfig });
      groupLayer.addTo(map);

      // 图层管理模块
      this.layerManager = new LayerManager(map);
      this.layerManager.log();
      // 环境模块
      this.envManager = new EnvManager(map);
    }
    this.map = map;
    return this;
  }

  remove() {
    this.layerManager.list = [];
    this.envManager = undefined;
    this.map.remove();
    this.map = null;
  }
}

export default { Funcity };
