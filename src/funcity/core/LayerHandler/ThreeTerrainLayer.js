/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2025-04-24 17:36:43
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2025-04-25 11:22:16
 * @FilePath: \funcity-ide\src\funcity\core\LayerHandler\ThreeTerrainLayer.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { ThreeTerrainPlugin } from 'maptalks-three-proxy';
import { MeshLambertMaterial } from '../../lib/three144';

export default class ThreeTerrainLayer {
  constructor(viewer) {
    this.viewer = viewer;
    this.groupLayer = viewer.groupLayer;
  }

  get terrainLayer() {
    return this.groupLayer.getTerrain();
  }

  initLayerByConfig(config) {
    const { rightSideOptions, onload } = config;
    const terrain = {
      type: 'mapbox',
      tileSize: 256,
      urlTemplate:
        rightSideOptions.url || `http://10.0.9.231:555/mapserver/pingshan_small/{z}/{x}/{y}.png`,
      subdomains: ['0', '1', '2', '3', '4', '5', '6', '7']
    };
    this.groupLayer.setTerrain(terrain);
    this.terrainOptions = this.groupLayer.getTerrain();
    // 注册插件
    this.injectPlugin();
    if (onload) {
      onload();
    }
  }

  injectPlugin() {
    this.terrainPlugin = new ThreeTerrainPlugin();
    this.terrainPlugin.group.name = 'terrainLayerMesh';
    this.terrainPlugin.defaultMaterial = new MeshLambertMaterial();
    this.terrainPlugin.install(this.groupLayer, this.viewer.threeLayer);
  }

  toggle(isBool) {
    if (isBool) {
      this.groupLayer.setTerrain(this.terrainOptions);
      // 注册插件
      this.injectPlugin();
    } else {
      this.remove();
    }
  }

  update(id, key, value) {
    if (key === 'url') {
      this.remove();
      this.terrainOptions.urlTemplate = value;
      this.groupLayer.setTerrain(this.terrainOptions);
      // 注册插件
      this.injectPlugin();
    }
  }

  remove() {
    this.groupLayer.setTerrain(null);
    this.terrainPlugin = null;
  }
}
