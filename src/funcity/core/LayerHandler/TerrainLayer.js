/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2024-01-04 10:17:55
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-01-05 17:19:05
 * @FilePath: \funcity-ide\src\funcity\core\LayerHandler\TerrainLayer.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
export default class TerrainLayer {
  constructor(viewer) {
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
      // shader: 'lit',
      // collision: true,
      // material: {
      //   baseColorFactor: [1, 1, 1, 1],
      //   outputSRGB: 1,
      //   roughnessFactor: 0.69,
      //   metallicFactor: 0
      // }
    };
    this.groupLayer.setTerrain(terrain);
    onload();
  }

  toggle(isBool) {
    if (isBool) {
      this.groupLayer.setTerrain(this.terrainOptions);
    } else {
      this.terrainOptions = this.groupLayer.getTerrain();
      this.groupLayer.setTerrain(null);
    }
  }

  remove() {
    this.groupLayer.setTerrain(null);
  }
}
