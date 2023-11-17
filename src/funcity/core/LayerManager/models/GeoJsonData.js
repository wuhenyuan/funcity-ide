/* eslint-disable no-param-reassign */
/*
 * @Author: 苏东鹏
 * @Date: 2023-10-27 15:33:44
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-11-16 17:53:10
 * @Description:  Geojson 数据
 */
import Tools from '../../../utils/Tools';
import Base from './Base';

export default class GeojsonData extends Base {
  constructor(layerData, index) {
    const { _layer: geoLayer } = layerData;
    const { style } = geoLayer.getStyle();
    super({
      zIndex: index || 0,
      visible: geoLayer.options.visible
    });
    try {
      this.label = GeojsonData.getName(geoLayer.options.data || '');
    } catch (error) {
      this.label = 'singleData';
      console.log('error', error);
    }
    this.parent = geoLayer.getId();
    this.pid = layerData.id;
    this.style = Tools.copy(style);
    this.style3d = undefined;
    this.effectType = '2d';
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

  static getName(url) {
    let _url = url;
    if (typeof _url !== 'string') _url = url.name;
    if (_url) {
      // eslint-disable-next-line no-useless-escape
      const pattern = /\/([^\/]+)$/;
      const match = _url.match(pattern);
      if (match) {
        return match[1];
      }
      return _url;
    }
    return '单体数据';
  }
}
