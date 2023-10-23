/*
 * @Author: 苏东鹏
 * @Date: 2023-10-18 10:03:31
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-10-23 19:03:28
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
    return styleClone;
  }
}
