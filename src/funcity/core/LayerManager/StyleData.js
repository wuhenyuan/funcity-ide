/*
 * @Author: 苏东鹏
 * @Date: 2023-10-20 10:31:19
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-10-20 14:56:27
 * @Description: 矢量切片图层的数据
 */
/* eslint-disable no-param-reassign */
/* eslint-disable guard-for-in */
/* eslint-disable no-restricted-syntax */
import { MaptalksMvtTypes } from '../../config/index';
import Tools from '../../utils/Tools';

const en2CN = {};
for (const key in MaptalksMvtTypes) {
  en2CN[MaptalksMvtTypes[key][0]] = key;
}

export default class StyleData {
  constructor(layer, style, index) {
    this.id = Math.random().toString(16).slice(2);
    this.zIndex = index;
    this.type = undefined; // 'water'
    this.label = undefined;
    this.color = undefined;
    this.dataType = style.renderPlugin.type; // line || fill
    this.visible = style.symbol.visible;
    Object.defineProperty(this, '_layer', {
      value: layer,
      enumerable: false,
      writable: false,
      configurable: false
    });
    this.getBaseInfo(style.filter);
    this.getColor(style.symbol);
    return new Proxy(this, {
      get: (target, value) => target[value],
      set: (target, property, value) => {
        target[property] = value;
        if (property === 'visible') {
          this._layer.updateSymbol(this.zIndex, { visible: value });
        }
        return true;
      }
    });
  }

  getBaseInfo(filter) {
    const layer = filter[1][2];
    this.type = layer;
    this.label = en2CN[this.type] || this.type;
  }

  getColor(symbol) {
    const check = {
      line: 'lineColor',
      fill: 'polygonFill'
    };
    const key = check[this.dataType];
    const color = symbol[key];
    if (color instanceof Array) {
      const rgb = Tools.resolveRGB(color[0], color[1], color[2]);
      this.color = Tools.stringifyColor(rgb);
      return this;
    }
    this.color = symbol[key];
    return this;
  }
}
