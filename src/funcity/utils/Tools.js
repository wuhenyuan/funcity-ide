/*
 * @Author: 苏东鹏
 * @Date: 2023-10-18 10:03:31
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2023-10-18 15:55:16
 * @Description:工具类
 */
import { PolygonConfig, LineStringConfig, default3dStyle, MaptalksMvtTypes } from '../config/index';

export default class Tools {
  static normalizeRGB(red, green, blue) {
    const normalizedRed = red / 255;
    const normalizedGreen = green / 255;
    const normalizedBlue = blue / 255;
    return [normalizedRed, normalizedGreen, normalizedBlue];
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
