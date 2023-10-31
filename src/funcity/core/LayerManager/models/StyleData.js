/* eslint-disable prefer-destructuring */
/* eslint-disable class-methods-use-this */
/* eslint-disable no-param-reassign */
/* eslint-disable guard-for-in */
/* eslint-disable no-restricted-syntax */
/*
 * @Author: 苏东鹏
 * @Date: 2023-10-20 10:31:19
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-10-30 15:51:22
 * @Description: 矢量切片图层的数据
 */

import Base from './Base';
import { MaptalksMvtTypes } from '../../../config/index';
import Tools from '../../../utils/Tools';

const en2CN = {};
for (const key in MaptalksMvtTypes) {
  en2CN[MaptalksMvtTypes[key][0]] = key;
}

const filterCheck = {
  Polygon: 'fill',
  LineString: 'line'
};

export default class StyleData extends Base {
  constructor(layerData, style, index) {
    super({
      zIndex: index,
      visible: style.symbol.visible
    });
    const { _layer } = layerData;
    this.type = undefined;
    this.dataType = style.renderPlugin.type; // line || fill
    this.parent = _layer.getId();
    this.pid = layerData.id;
    this.label_en = style.filter[1][2];
    this.label = this.getLabel(style.filter);
    this.color = this.getColor(this.dataType, style.symbol);
    Object.defineProperty(this, '_layer', {
      value: _layer,
      enumerable: false,
      writable: false,
      configurable: false
    });
    return new Proxy(this, {
      get: (target, property) => target[property],
      set: (target, property, value) => {
        target[property] = value;
        if (property === 'visible') {
          const { style: styleList } = this._layer.getStyle();
          try {
            const ind = styleList.findIndex((item) => item.filter[1][2] === this.label_en);
            if (ind !== -1) {
              this._layer.updateSymbol(ind, { visible: value });
            }
          } catch (error) {
            console.log('未查询到目标样式');
          }
        }
        return true;
      }
    });
  }

  static isPass(style) {
    const filterInfo = style.filter[2];
    if (filterInfo) {
      const fitlerType = filterInfo[2];
      return (
        style.renderPlugin.dataConfig.type === filterCheck[fitlerType] ||
        style.renderPlugin.dataConfig.type === '3d-extrusion'
      );
    }
    return true;
  }

  getLabel(filter) {
    const layer = filter[1][2];
    this.type = layer;
    return en2CN[this.type] || this.type;
  }

  getColor(dataType, symbol) {
    const check = {
      line: 'lineColor',
      fill: 'polygonFill'
    };
    const key = check[dataType];
    const color = symbol[key];
    if (color instanceof Array) {
      const rgb = Tools.resolveRGB(color[0], color[1], color[2]);
      return Tools.stringifyColor(rgb);
    }
    return symbol[key];
  }
}
