/* eslint-disable no-param-reassign */
/*
 * @Author: 苏东鹏
 * @Date: 2023-10-19 18:21:38
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-10-23 11:58:55
 * @Description: geometry 数据
 */
import Base from './Base';

export default class GeometryData extends Base {
  constructor(layerData, geometry, index) {
    super({
      label: geometry.getId(),
      zIndex: index,
      visible: geometry.isVisible()
    });
    const { _layer } = layerData;
    this.parent = _layer.getId();
    this.pid = layerData.id;
    Object.defineProperty(this, '_geometry', {
      value: geometry,
      enumerable: false,
      writable: false,
      configurable: false
    });
    return new Proxy(this, {
      get: (target, property) => target[property],
      set: (target, property, value) => {
        target[property] = value;
        if (property === 'visible') {
          this._geometry.updateSymbol({ visible: value });
        }
        return true;
      }
    });
  }
}
