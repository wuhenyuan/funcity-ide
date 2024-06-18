/*
 * @Description:
 * @Autor: cy
 * @Date: 2023-12-01 15:40:35
 * @LastEditors: Liu
 * @LastEditTime: 2024-06-18 10:54:23
 */
/* eslint-disable sonarjs/no-identical-functions */
import * as maptalks from 'maptalks';
import { generateRandom } from '../../utils/common';

export default class FTWmsTileLayer {
  constructor(viewer, options) {
    this.viewer = viewer;
    this.map = viewer.map;
    this.options = options;
    this.layer = null;
    this.initOpts();
    this.initLayer();
  }

  initOpts(options) {
    const { crs, format, layers, style, transparent, urlTemplate, version } =
      options ?? this.options.rightSideOptions;
    this.opts = {
      crs,
      format,
      layers,
      style,
      transparent,
      urlTemplate,
      version,
      onload: this.options.onload
    };
    if (options) {
      this.remove();
      this.initLayer();
    }
  }

  initLayer(key, value) {
    if (key) {
      this.opts[key] = value;
    }
    this.layer = new maptalks.WMSTileLayer(
      this.options.id ? this.options.id : generateRandom(),
      this.opts
    );
    if (this.options.rightSideOptions.isBaseLayer) {
      this.map.setBaseLayer(this.layer);
    } else {
      this.layer.addTo(this.viewer.groupLayer);
    }
    if (this.opts.onload) {
      this.opts.onload();
    }
  }

  switchVisible(isShow) {
    this.layer.setOptions({
      visible: isShow
    });
  }

  update(key, value) {
    switch (key) {
      case 'rightSideOptions':
        this.initOpts(value);
        break;
      case 'crs':
      case 'format':
      case 'layers':
      case 'style':
      case 'transparent':
      case 'urlTemplate':
      case 'version':
        this.remove();
        this.initLayer(key, value);
        break;
      default:
        break;
    }
  }

  remove() {
    this.viewer.groupLayer.removeLayer(this.layer);
  }
}
