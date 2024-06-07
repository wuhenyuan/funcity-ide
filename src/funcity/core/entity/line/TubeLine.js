/* eslint-disable sonarjs/no-identical-functions */

import { GeoJSONVectorTileLayer } from '@maptalks/gl-layers';
import { setMinioUrl } from '../../../config';

export default class TubeLine {
  constructor(viewer, options) {
    this.viewer = viewer;
    this.create(options);
  }

  fixUrl(url) {
    if (url.indexOf('http:') > -1) {
      return url;
    }
    return this.setResUrl(url);
  }

  // 创建普通线
  create(options) {
    const { id, rightSideOptions, url } = options;
    // eslint-disable-next-line camelcase
    const { style_tube } = JSON.parse(JSON.stringify(rightSideOptions));
    if (style_tube.symbol.linePatternFile)
      style_tube.symbol.linePatternFile = this.setResUrl(style_tube.symbol.linePatternFile);
    const style = [
      {
        filter: true,
        renderPlugin: {
          dataConfig: style_tube.dataConfig,
          sceneConfig: {},
          type: 'tube'
        },
        symbol: style_tube.symbol
      }
    ];
    const { minZoom, maxZoom } = rightSideOptions;
    this.lyr = new GeoJSONVectorTileLayer(id, {
      data: this.fixUrl(url),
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

  setZoom(type, value) {
    this.lyr.options[type] = value;
    this.viewer.map.fire('zoomend');
  }

  fitExtent() {
    if (!this.lyr) return;
    this.viewer.map.fitExtent(this.lyr.getExtent());
  }

  // 更新某个层级的style
  setStyle(key, val) {
    const style = this.lyr.getStyle();
    const target = Array.isArray(style) ? style[0] : style;
    target.symbol[key] = val;
    this.lyr.setStyle([target]);
  }

  updateDataConfig(key, val) {
    const style = this.lyr.getStyle();
    const target = Array.isArray(style) ? style[0] : style;
    if (!target.renderPlugin && !target.renderPlugin.dataConfig) throw new Error('没有该属性');
    target.renderPlugin.dataConfig[key] = val;
    this.lyr.setStyle([target]);
  }

  // 更新属性-样式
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
      default:
        this.setStyle(key, val);
        break;
    }
  }

  setResUrl(url) {
    if (!url) return '';
    return this.viewer.baseUrl ? this.viewer.baseUrl + url : setMinioUrl(url, this.viewer.baseUrl);
  }

  setAltitude(alt) {
    this.lyr.config({ altitude: alt });
  }

  toggle(isBool) {
    this.lyr[isBool ? 'show' : 'hide']();
  }

  destroy() {
    this.lyr.remove();
  }
}
