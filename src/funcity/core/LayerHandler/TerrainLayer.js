/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2024-01-04 10:17:55
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-01-05 17:19:05
 * @FilePath: \funcity-ide\src\funcity\core\LayerHandler\TerrainLayer.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
export default class TerrainLayer {
  constructor(groupLayer) {
    this.groupLayer = groupLayer;
  }

  initTerrain(options) {
    const { urlTemplate } = options.data;
    const terrain = {
      type: 'mapbox',
      tileSize: 256,
      urlTemplate: urlTemplate || `http://10.0.9.231:555/mapserver/pingshan_small/{z}/{x}/{y}.png`,
      subdomains: ['a', 'b', 'c', 'd'],
      shader: 'lit',
      collision: false,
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
      this.terrainOptions = this.groupLayer.getTerrain();
      this.groupLayer.setTerrain(null);
    }
  }

  removeTerrain() {
    this.groupLayer.setTerrain(null);
  }
}
