/* eslint-disable class-methods-use-this */
import { mapConfig, sceneConfig } from '../config/default';

const { maptalks } = window;
export default class App {
  constructor(dom) {
    return this.init(dom);
  }

  init(dom) {
    if (!dom || !(dom instanceof HTMLElement)) return undefined;
    const map = new maptalks.Map(dom, mapConfig);
    const tileLayer = new maptalks.TileLayer('base', {
      urlTemplate: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
      subdomains: ['a', 'b', 'c', 'd'],
      attribution:
        '&copy; <a href="http://osm.org">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/">CARTO</a>'
    });
    const threeLayer = new maptalks.ThreeLayer('three');
    const groupLayer = new maptalks.GroupGLLayer('group', [tileLayer, threeLayer], { sceneConfig });
    groupLayer.addTo(map);

    if (import.meta.env.DEV) window.map = map;
    return map;
  }
}
