/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2024-01-04 10:17:55
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-01-04 18:02:03
 * @FilePath: \funcity-ide\src\funcity\core\LayerHandler\TerrainLayer.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
export default class TerrainLayer {
  constructor(groupLayer, options) {
    this.groupLayer = groupLayer;
    this.terrainOptions = options;
    this.initTerrain(options);
  }

  initTerrain() {
    const terrain = {
      type: 'mapbox',
      tileSize: 256,
      urlTemplate: `http://10.0.9.231:555/mapserver/pingshan_small/{z}/{x}/{y}.png`,
      subdomains: ['a', 'b', 'c', 'd'],
      shader: 'lit',
      debug: true,
      collision: true,
      material: {
        baseColorFactor: [1, 1, 1, 1],
        outputSRGB: 1,
        roughnessFactor: 0.69,
        metallicFactor: 0
      }
    };
    this.groupLayer.setTerrain(terrain);
  }

  toggle(isBool) {
    if (isBool) {
      this.groupLayer.setTerrain(this.terrainOptions);
    } else {
      this.groupLayer.setTerrain(null);
    }
  }

  removeTerrain() {
    this.groupLayer.setTerrain(null);
  }
}
