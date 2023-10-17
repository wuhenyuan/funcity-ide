/* eslint-disable no-param-reassign */
/*
 * @Author: 苏东鹏
 * @Date: 2023-09-27 17:39:10
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-09-27 17:39:20
 * @Description: 图层管理数据
 */
export default class LayerData {
  constructor(layer, children) {
    this.id = Math.random().toString(16).slice(2);
    this.label = layer.getId();
    this.layer = layer; // 指向真实的图层
    this.children = children;
    this.zIndex = layer.getZIndex();
    this.visible = layer.isVisible();
    return new Proxy(this, {
      get: (target, property) => target[property],
      set: (target, property, value) => {
        if (property === 'visible') {
          target.visible = value;
          try {
            target.layer.setOptions({ visible: value });
          } catch (error) {
            console.log('error', error);
          }
          return true;
        }
        if (property === 'zIndex') {
          target.zIndex = value;
          target.layer.setZIndex(value);
          return true;
        }
        if (property === 'label') {
          target.label = value;
          target.layer.setId(value);
          return true;
        }
        return false;
      }
    });
  }
}
