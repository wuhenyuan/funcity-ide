/* eslint-disable sonarjs/no-identical-functions */

import { GeoJSONVectorTileLayer } from 'maptalks-gl';
import { setMinioUrl } from '../../../config';

/**
 * TubeLine 类用于在地图上显示三维管线图层。它基于 GeoJSON 数据，通过指定的样式和配置选项，将线条可视化为三维管道。
 */
class TubeLine {
  /**
   * 构造函数，初始化 TubeLine 实例。
   * @param {Object} viewer - 地图视图对象。
   * @param {Object} options - 图层的配置选项。
   * @example
   * {
   *   id: 'layer-id',               // 图层ID
   *   rightSideOptions: {           // 右侧配置项
   *     style_tube: {               // Tube 样式配置
   *       symbol: {                 // 符号样式
   *         linePatternFile: 'url', // 线条样式文件路径
   *         lineWidth: 10           // 线宽
   *       },
   *       altitude: 100,            // 离地高度
   *       dataConfig: {             // 数据配置
   *         type: 'round-tube',     // 管道类型
   *         radialSegments: 8,      // 径向分段数
   *         metric: 'm'             // 度量单位
   *       }
   *     },
   *     minZoom: 3,                 // 最小缩放等级
   *     maxZoom: 18                 // 最大缩放等级
   *   }
   * }
   * @param {Object} data - GeoJSON 数据对象，用于定义管道的地理信息。
   */
  constructor(viewer, options, data) {
    this.viewer = viewer;
    this.layerconfig = options;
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
    const { id, rightSideOptions, enable } = options;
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
    this.lyr[enable ? 'show' : 'hide']();
    this.setAltitude(style_tube.altitude || 1);
  }

  /**
   * 计算 DataConfig 配置。
   * @param {Object} config - 数据配置对象。
   * @returns {Object} 计算后的数据配置对象。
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
   * 设置管道宽度。
   * @param {Object} config - 配置对象。
   * @returns {number|Object} 管道的宽度。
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
        type: 'calculate-expression',
        // String 可选，属性名。如果设置了property，则会读取feature的属性作为输入值，如果不设置，则会用map的zoom作为输入值。
        property: lineWidthKey,
        expression: ['*', lineWidthKey, lineWidthVal]
      };
    } else {
      lineWidth = lineWidthVal;
    }
    return lineWidth;
  }

  /**
   * 设置显示层级（缩放等级）。
   * @param {string} type - 配置类型（minZoom 或 maxZoom）。
   * @param {number} value - 缩放等级的值。
   */
  setZoom(type, value) {
    this.lyr.options[type] = value;
    this.viewer.map.fire('zoomend');
  }

  /**
   * 定位到图层范围。
   */
  fitExtent() {
    if (!this.lyr) return;
    this.viewer.map.fitExtent(this.lyr.getExtent());
  }

  /**
   * 更新图层样式。
   * @param {string} key - 样式属性的键。
   * @param {*} val - 样式属性的值。
   */
  setStyle(key, val) {
    const style = this.lyr.getStyle();
    const target = Array.isArray(style) ? style[0] : style;
    target.symbol[key] = val;
    this.lyr.setStyle([target]);
  }

  /**
   * 更新 DataConfig 配置。
   * @param {string} key - 配置属性的键。
   * @param {*} val - 配置属性的值。
   */
  updateDataConfig(key, val) {
    const style = this.lyr.getStyle();
    const target = Array.isArray(style) ? style[0] : style;
    if (!target.renderPlugin && !target.renderPlugin.dataConfig) throw new Error('没有该属性');
    target.renderPlugin.dataConfig[key] = val;
    this.lyr.setStyle([target]);
  }

  /**
   * 根据面板传值，更新图层样式或配置。
   * @param {string} k - 样式或配置的属性键。
   * @param {*} value - 样式或配置的属性值。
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
    return setMinioUrl(url, this.viewer.baseUrl);
  }

  /**
   * 设置离地高度。
   * @param {number} alt - 离地高度值。
   */
  setAltitude(alt) {
    this.lyr.config({ altitude: alt });
  }

  /**
   * 显示或隐藏图层。
   * @param {boolean} isBool - 是否显示图层。
   */
  toggle(isBool) {
    this.lyr[isBool ? 'show' : 'hide']();
  }

  /**
   * 销毁图层实例。
   */
  destroy() {
    this.lyr.remove();
  }
}

export default TubeLine;
