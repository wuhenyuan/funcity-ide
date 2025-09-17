/* eslint-disable no-prototype-builtins */
/* eslint-disable no-restricted-syntax */
/* eslint-disable sonarjs/cognitive-complexity */
/*
 * @Author: 苏东鹏
 * @Date: 2023-10-18 10:03:31
 * @LastEditors: cy
 * @LastEditTime: 2024-04-09 15:32:48
 * @Description:工具类
 */
// eslint-disable-next-line import/extensions
import { RGBELoader } from '../lib/examples/jsm/loaders/RGBELoader.js';
import { PolygonConfig, LineStringConfig, default3dStyle, MaptalksMvtTypes } from '../config/index';
import * as THREE from 'three';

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

  static loadHdr(url, callback) {
    // 引入Three.js
    if (!THREE) return new Error('THREE is undefined');

    // 创建RGBELoader实例
    const loader = new RGBELoader();

    // 加载HDR图片
    return loader.load(
      // HDR图片的URL
      url,
      (texture) => {
        // 创建一个新的Canvas元素
        const canvas = document.createElement('canvas');
        canvas.width = texture.image.width;
        canvas.height = texture.image.height;

        // 创建一个WebGL渲染器
        const renderer = new THREE.WebGLRenderer({ canvas });
        renderer.setSize(texture.image.width, texture.image.height);

        // 创建一个场景和相机
        const scene = new THREE.Scene();
        const camera = new THREE.Camera();
        scene.add(camera);

        // 创建一个平面几何体和材质
        const geometry = new THREE.PlaneGeometry(2, 2);
        const material = new THREE.MeshBasicMaterial({ map: texture });
        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);

        // 渲染场景到Canvas
        renderer.render(scene, camera);

        // 将Canvas转换为Base64编码
        const base64 = canvas.toDataURL('image/jpeg');
        callback(base64);
      },
      undefined,
      (error) => {
        console.error('An error occurred loading the HDR image.', error);
      }
    );
  }

  static replaceCharAtIndex(str, index, newChar) {
    if (index >= str.length || index < 0) {
      // 索引超出字符串范围，不执行替换
      return str;
    }

    const chars = str.split(''); // 将字符串转换为字符数组
    chars[index] = newChar; // 替换特定索引处的字符
    return chars.join(''); // 将字符数组转换回字符串
  }

  static iterativeId(id, list) {
    const baseId = id;
    let counter = 1;
    let index = list.findIndex((item) => item.label === `${baseId}_copy${counter}`);
    while (index !== -1) {
      counter += 1;
      // eslint-disable-next-line no-loop-func
      index = list.findIndex((item) => item.label === `${baseId}_copy${counter}`);
    }
    return `${baseId}_copy${counter}`;
  }

  static getFCoordinate(geo) {
    if (geo.features.length === 0) return null;
    const coord = geo.features[0].geometry.coordinates[0][0];
    if (Array.isArray(coord[0])) {
      return coord[0];
    }
    return coord;
  }

  static isImageLoaded(imageUrl) {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = imageUrl;
      img.onload = () => {
        resolve(true);
      };
      img.onerror = () => {
        resolve(false);
      };
    });
  }

  static loadImageAsBase64(imageUrl) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;

        const context = canvas.getContext('2d');
        context.drawImage(img, 0, 0);

        const dataURL = canvas.toDataURL('image/png'); // 可根据需要改变图片格式

        resolve(dataURL);
      };
      img.onerror = (err) => {
        reject(new Error('无法加载图片', err));
      };
      img.src = imageUrl;
    });
  }

  /**
   * 解析浮点数值
   *
   * @param {number|string} value - 要解析的值
   * @param {number} defaultValue - 如果解析失败时返回的默认值
   * @param {number} [fixed] - 可选参数，指定小数位数
   * @returns {number} 解析后的浮点数或默认值
   */
  static parseFloat(value, defaultValue, fixed) {
    // 如果指定了小数位数
    if (Tools.isNumber(fixed)) {
      // 先解析为浮点数，然后固定小数位数，最后再次解析为浮点数
      return parseFloat(parseFloat(value).toFixed(fixed));
    }
    // 如果值是数字或数字字符串
    if (Tools.isNumber(value) || Tools.isNumberString(value)) {
      // 直接解析为浮点数
      return parseFloat(value);
    }
    // 如果无法解析，返回默认值
    return defaultValue;
  }

  static isNumber(value) {
    return typeof value === 'number';
  }

  static isNumberString(value) {
    const reg = /^(\+|-)?\d+($|\.\d+$)/;
    if (reg.test(value)) {
      return true;
    }
    return false;
  }

  static upsertAttribute(geometry, key, array, itemSize = 1) {
    const attr = geometry.getAttribute(key);

    if (attr) {
      // 1. 如果长度一致，直接覆盖
      if (attr.array.length === array.length) {
        attr.array.set(array);
        attr.needsUpdate = true;
      } else {
        // 2. 长度不一致，重新创建 attribute（老的要手动 dispose）
        if (attr.dispose) attr.dispose();
        geometry.setAttribute(key, new THREE.BufferAttribute(array, itemSize));
      }
    } else {
      // 3. 没有就新建
      geometry.setAttribute(key, new THREE.BufferAttribute(array, itemSize));
    }
  }
}
