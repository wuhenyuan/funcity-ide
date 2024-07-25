/* eslint-disable sonarjs/no-identical-functions */

import { GeoJSONVectorTileLayer } from '@maptalks/gl-layers';
import { setMinioUrl } from '../../../config';

window.GeoJSONVectorTileLayer = GeoJSONVectorTileLayer;
export default class TubeLine {
  constructor(viewer, options, data) {
    this.viewer = viewer;
    this.create(options, data);
  }

  fixUrl(url) {
    if (url.indexOf('http:') > -1) {
      return url;
    }
    return this.setResUrl(url);
  }

  /**
   * 根据属性创建Tube
   * @param {*} options
   * @param {*} data
   */
  create(options, data) {
    const { id, rightSideOptions } = options;
    // eslint-disable-next-line camelcase
    const { style_tube } = JSON.parse(JSON.stringify(rightSideOptions));
    if (style_tube.symbol.linePatternFile)
      style_tube.symbol.linePatternFile = this.setResUrl(style_tube.symbol.linePatternFile);
    // 设置线宽
    const lineWidth = TubeLine.getLineWidth(style_tube.dataConfig);
    style_tube.symbol.lineWidth = lineWidth;
    const style = [
      {
        filter: true,
        renderPlugin: {
          dataConfig: TubeLine.getDataConfig(style_tube.dataConfig),
          sceneConfig: {},
          type: 'tube'
        },
        symbol: style_tube.symbol
      }
    ];
    const { minZoom, maxZoom } = rightSideOptions;
    this.lyr = new GeoJSONVectorTileLayer(id, {
      data,
      style,
      collision: false,
      // debug: true,
      repatWorld: false,
      minZoom,
      maxZoom
    });
    this.lyr.addTo(this.viewer.map.getLayer('group'));
    this.setAltitude(style_tube.altitude || 1);
  }

  /**
   * 计算DataConfig
   * @param {Object} config config
   */
  static getDataConfig(config) {
    const { type, radialSegments, metric } = config;
    return {
      type: type || 'round-tube',
      radialSegments: radialSegments || 8,
      metric: metric || 'm'
    };
  }

  /**
   * 设置管道宽度
   */
  static getLineWidth(config) {
    const { lineWidthKey, lineWidthVal } = config;
    let lineWidth = null;
    if (lineWidthKey) {
      // lineWidth = {
      //   type: 'identity',
      //   property: lineWidthKey
      // };
      lineWidth = {
        default: 10,
        type: 'calculate-interpolate',
        // String 可选，属性名。如果设置了property，则会读取feature的属性作为输入值，如果不设置，则会用map的zoom作为输入值。
        property: lineWidthKey,
        stops: ['*', lineWidthKey, lineWidthVal]
      };
    } else {
      lineWidth = lineWidthVal;
    }
    return lineWidth;
  }

  /**
   * 设置显示层级
   */
  setZoom(type, value) {
    this.lyr.options[type] = value;
    this.viewer.map.fire('zoomend');
  }

  /**
   * 定位到图层
   */
  fitExtent() {
    if (!this.lyr) return;
    this.viewer.map.fitExtent(this.lyr.getExtent());
  }

  /**
   * 更新某个层级的style
   * @param {*} key 属性key
   * @param {*} val 属性值
   */
  setStyle(key, val) {
    const style = this.lyr.getStyle();
    const target = Array.isArray(style) ? style[0] : style;
    target.symbol[key] = val;
    this.lyr.setStyle([target]);
  }

  /**
   * 更新dataConfig
   * @param {*} key 属性key
   * @param {*} val 属性值
   */
  updateDataConfig(key, val) {
    const style = this.lyr.getStyle();
    const target = Array.isArray(style) ? style[0] : style;
    if (!target.renderPlugin && !target.renderPlugin.dataConfig) throw new Error('没有该属性');
    target.renderPlugin.dataConfig[key] = val;
    this.lyr.setStyle([target]);
  }

  /**
   * 根据面板传值，更新图层
   * @param {*} k 属性key
   * @param {*} val 属性值
   */
  updateFtSymbol(k, value) {
    let val = value;
    const key = k;
    if (key === 'linePatternFile') {
      val = this.setResUrl(value);
    }
    switch (key) {
      case 'maxZoom':
      case 'minZoom':
        this.setZoom(key, value);
        break;
      case 'altitude':
        this.setAltitude(val);
        break;
      case 'type':
      case 'radialSegments':
      case 'metric':
        this.updateDataConfig(key, val);
        break;
      case 'lineWidthKey':
      case 'lineWidthVal':
        this.setStyle('lineWidth', TubeLine.getLineWidth(val));
        break;
      default:
        this.setStyle(key, val);
        break;
    }
  }

  setResUrl(url) {
    if (!url) return '';
    return this.viewer.baseUrl ? this.viewer.baseUrl + url : setMinioUrl(url, this.viewer.baseUrl);
  }

  /**
   * 设置离地高度
   * @param {number} alt 离地高度
   */
  setAltitude(alt) {
    this.lyr.config({ altitude: alt });
  }

  /**
   * 显示隐藏
   * @param {boolean} isBool
   */
  toggle(isBool) {
    this.lyr[isBool ? 'show' : 'hide']();
  }

  destroy() {
    this.lyr.remove();
  }
}
