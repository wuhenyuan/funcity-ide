/* eslint-disable no-param-reassign */
/*
 * @Author: 苏东鹏
 * @Date: 2023-10-27 15:33:44
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-11-09 17:17:07
 * @Description:  Geojson 数据
 */
import Tools from '../../../utils/Tools';
import Base from './Base';

export default class GeojsonData extends Base {
  constructor(layerData, index) {
    const { _layer: geoLayer } = layerData;
    const data = geoLayer.getData();
    const style = geoLayer.getStyle();
    super({
      zIndex: index,
      visible: geoLayer.options.visible
    });
    if (!data) return undefined;
    this.label = data.name;
    this.parent = geoLayer.getId();
    this.pid = layerData.id;
    this.style = Tools.copy(style);
    this.data = Tools.copy(data);
    return new Proxy(this, {
      get: (target, property) => target[property],
      set: (target, property, value) => {
        target[property] = value;
        if (property === 'visible') {
          geoLayer.options.visible = target[property];
        }
        if (property === 'label') {
          geoLayer.options.data.name = target[property];
        }
        return true;
      }
    });
  }
}
