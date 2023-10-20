/* eslint-disable no-param-reassign */
/*
 * @Author: 苏东鹏
 * @Date: 2023-09-27 17:39:10
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-10-20 15:47:05
 * @Description: 图层管理数据
 */

import Base from './Base';

export default class LayerData extends Base {
  constructor(layer, children, content) {
    super({
      id: Math.random().toString(16).slice(2),
      label: layer.getId(),
      zIndex: layer.getZIndex(),
      visible: layer.isVisible()
    });

    this.children = children; // 子图层
    this.content = content; // 图层内容
    Object.defineProperty(this, '_layer', {
      value: layer,
      enumerable: false,
      writable: false,
      configurable: false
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
        return false;
      }
    });
  }
}
