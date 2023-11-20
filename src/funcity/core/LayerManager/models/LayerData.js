/* eslint-disable no-param-reassign */
/*
 * @Author: 苏东鹏
 * @Date: 2023-09-27 17:39:10
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-10-27 18:10:19
 * @Description: 图层管理数据
 */

import Base from './Base';

export default class LayerData extends Base {
  constructor(layer, children) {
    super({
      label: layer.getId(),
      zIndex: layer.getZIndex(),
      visible: layer.isVisible()
    });

    this.children = children; // 子图层
    this.content = undefined; // 图层内容
    Object.defineProperty(this, '_layer', {
      value: layer,
      enumerable: false,
      writable: false,
      configurable: true
    });
    return new Proxy(this, {
      get: (target, property) => target[property],
      set: (target, property, value) => {
        if (property === 'visible') {
          target.visible = value;
          try {
            target._layer.setOptions({ visible: value });
          } catch (error) {
            console.log('error', error);
          }
          return true;
        }
        if (property === 'zIndex') {
          target.zIndex = value;
          target._layer.setZIndex(value);
          return true;
        }
        if (property === 'label') {
          target.label = value;
          target._layer.setId(value);
          return true;
        }
        if (property === 'content') {
          target.content = value;
          return true;
        }
        return false;
      }
    });
  }

  // 设置多级显示
  setDisplayZoom(min = 0, max) {
    this._layer.setOptions(
      Object.assign(this._layer.options, {
        minZoom: min,
        maxZoom: max || 22
      })
    );
  }
}
