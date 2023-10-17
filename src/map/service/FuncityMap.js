/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-10-07 15:03:45
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2023-10-17 16:07:25
 * @FilePath: \funcity-ide\src\map\service\initMap.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import defaultMapJson from '../data/map.json';
import { generateInitStyle } from '../utils';

const { maptalks } = window;

// const defaultOptions = {
//   data_type: 'vt'
// };
class FuncityMap {
  constructor(domId) {
    this.map = null;
    const style = generateInitStyle([
      ['expressway', 'LineString'],
      ['entertainment', 'Polygon'],
      ['entertainment', 'Polygon']
    ]);
    this.initMap(domId, {
      type: 'mvt',
      urlTemplate: 'http://tile.maptalks.com/test/planet-single/{z}/{x}/{y}.mvt',
      style
    });
  }

  /**
   * @description 创建map
   */
  initMap(domId, opts) {
    const { type } = opts;
    if (type === 'mvt') {
      this.map = FuncityMap.createMapByMvt(domId);
      const vtLayer = FuncityMap.createVtLayer(opts);
      vtLayer.addTo(this.map);
    }
  }

  /**
   * @description 根据矢量切片服务创建map
   */
  static createMapByMvt(domId) {
    const mapjsonClone = JSON.parse(JSON.stringify(defaultMapJson));
    return maptalks.Map.fromJSON(domId, mapjsonClone);
  }

  /**
   * @description 根据矢量切片服务创建vtLayer
   */
  static createVtLayer(opts) {
    const { urlTemplate, spatialReference, style } = opts;
    if (!urlTemplate) alert('请输入矢量切片地址');
    return new maptalks.VectorTileLayer('vt', {
      urlTemplate,
      spatialReference: spatialReference || 'preset-vt-3857',
      style: style ? { style } : {}
    });
  }
}

export default FuncityMap;
