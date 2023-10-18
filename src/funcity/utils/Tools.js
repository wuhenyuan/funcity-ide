/*
 * @Author: 苏东鹏
 * @Date: 2023-10-18 10:03:31
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-10-18 11:11:01
 * @Description:工具类
 */
import { PolygonConfig, LineStringConfig } from '../config/index';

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
}
