/* eslint-disable no-prototype-builtins */
/* eslint-disable no-restricted-syntax */
/* eslint-disable sonarjs/cognitive-complexity */
/*
 * @Author: 苏东鹏
 * @Date: 2023-10-18 10:03:31
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2023-10-25 11:21:53
 * @Description:工具类
 */
import { PolygonConfig, LineStringConfig, default3dStyle, MaptalksMvtTypes } from '../config/index';

export default class Tools {
  /**
   * 归一化rgb值
   * @param {*} red
   * @param {*} green
   * @param {*} blue
   * @returns
   */
  static normalizeRGB(red, green, blue) {
    const normalizedRed = red / 255;
    const normalizedGreen = green / 255;
    const normalizedBlue = blue / 255;
    return [normalizedRed, normalizedGreen, normalizedBlue];
  }

  /**
   * 解析归一化的rgb值
   * @param {*} nR
   * @param {*} nG
   * @param {*} nB
   * @returns
   */
  static resolveRGB(nR, nG, nB) {
    const r = nR * 255;
    const g = nG * 255;
    const b = nB * 255;
    return [r, g, b];
  }

  /**
   * 将字符串转为数组
   * @param {String} rgb
   * @returns Array
   */
  static parseColor(rgb) {
    if (rgb instanceof String) return undefined;
    const rgbString = rgb;
    const regex = /rgb\((\d+(\.\d+)?),\s*(\d+(\.\d+)?),\s*(\d+(\.\d+)?)\)/;
    const matches = rgbString.match(regex);
    if (matches) {
      const r = parseFloat(matches[1]);
      const g = parseFloat(matches[3]);
      const b = parseFloat(matches[5]);
      return [r, g, b];
    }
    return new Error('字符串不匹配');
  }

  /**
   * 将数组转为字符串
   * @param {Array} arr
   * @returns sring
   */
  static stringifyColor(arr) {
    if (!(arr instanceof Array)) return undefined;
    const value = arr.join(',');
    return `rgb(${value})`;
  }

  static generateRandom() {
    return Math.random().toString(16).slice(2);
  }

  /**
   * @description '#fff' --> [1,1,1]
   */
  static hexToRgb(hex1) {
    let hex = hex1;
    // 去除颜色代码中的 #
    hex = hex.replace('#', '');

    // 如果颜色代码为缩写形式（如 #fff），则将其扩展为完整形式（如 #ffffff）
    if (hex.length === 3) {
      hex = hex.replace(/./g, '$&$&');
    }
    // 拆分颜色代码的 R、G、B 分量
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);

    // 返回 RGB 数组
    return [r / 255, g / 255, b / 255];
  }

  /**
   * @description [1,1,1] --> '#fff'
   */
  static rgbToHex(rgba) {
    const rgbaValues = rgba;
    rgbaValues[0] = Math.round(rgbaValues[0] * 255);
    rgbaValues[1] = Math.round(rgbaValues[1] * 255);
    rgbaValues[2] = Math.round(rgbaValues[2] * 255);
    const r = parseInt(rgbaValues[0], 10);
    const g = parseInt(rgbaValues[1], 10);
    const b = parseInt(rgbaValues[2], 10);
    let hexA = '';
    if (rgba[3]) {
      const a = parseFloat(rgbaValues[3]);
      hexA = Math.round(a * 255)
        .toString(16)
        .padStart(2, '0');
    }

    const hexR = r.toString(16).padStart(2, '0');
    const hexG = g.toString(16).padStart(2, '0');
    const hexB = b.toString(16).padStart(2, '0');

    return `#${hexR}${hexG}${hexB}${hexA}`;
  }

  /**
   * @description 生成默认的二维渲染style
   */
  static generateInitStyle(keys) {
    const styles = [];
    keys.forEach(([name, type]) => {
      const polygon = JSON.parse(JSON.stringify(PolygonConfig));
      const line = JSON.parse(JSON.stringify(LineStringConfig));
      if (type === 'Polygon') {
        const filter = ['all', ['==', '$layer', name], ['==', '$type', 'Polygon']];
        polygon.filter = filter;
        styles.push(polygon);
        line.filter = filter;
        styles.push(line);
      } else if (type === 'LineString') {
        line.filter = ['all', ['==', '$layer', name], ['==', '$type', 'LineString']];
        styles.push(line);
      } else if (type === '') {
        line.filter = ['all', ['==', '$layer', name]];
        styles.push(line);
      }
    });
    return styles;
  }

  /**
   * @description 生成默认的三维渲染style
   */
  static generateDefault3DStyle(name) {
    const [key, mvtType] = MaptalksMvtTypes[name];
    const styleClone = JSON.parse(JSON.stringify(default3dStyle));
    styleClone.filter[1][2] = key;
    if (mvtType) {
      styleClone.filter[2][2] = mvtType;
    } else {
      styleClone.filter.splice(2, 1);
    }
    styleClone.renderPlugin.dataConfig.type = `${mvtType === 'Polygon' ? '3d' : 'line'}-extrusion`;

    // 如果是lineString或''
    if (mvtType !== 'Polygon') {
      styleClone.symbol.lineWidth = 2;
      styleClone.symbol.lineOpacity = 1;
      delete styleClone.symbol.polygonOpacity;
    }
    return styleClone;
  }

  static copy(source, cache) {
    if (!cache) {
      // eslint-disable-next-line no-param-reassign
      cache = new Map();
    }
    if (source instanceof Object) {
      // 不考虑跨 iframe
      if (cache.get(source)) {
        return cache.get(source);
      }
      let result;
      if (source instanceof Function) {
        if (source.prototype) {
          // 有 prototype 就是普通函数
          result = function () {
            // eslint-disable-next-line prefer-rest-params
            return source.apply(this, arguments);
          };
        } else {
          result = (...args) => {
            return source.call(undefined, ...args);
          };
        }
      } else if (source instanceof Array) {
        result = [];
      } else if (source instanceof Date) {
        result = new Date(source - 0);
      } else if (source instanceof RegExp) {
        result = new RegExp(source.source, source.flags);
      } else {
        result = {};
      }
      cache.set(source, result);
      for (const key in source) {
        if (source.hasOwnProperty(key)) {
          result[key] = Tools.copy(source[key], cache);
        }
      }
      return result;
    }
    return source;
  }
}
