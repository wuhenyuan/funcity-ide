/*
 * @Description:
 * @Autor: cy
 * @Date: 2023-12-01 15:40:35
 * @LastEditors: cy
 * @LastEditTime: 2023-12-26 09:48:35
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
    this.initlayer();
  }

  initlayer() {
    const opts = {
      urlTemplate: this.options.rightSideOptions.url,
      layers: this.options.rightSideOptions.layerName,
      styles: '',
      version: '1.3.0',
      format: this.options.rightSideOptions.layerFormat,
      transparent: true,
      uppercase: true,
      ...this.options.rightSideOptions
    };
    this.layer = new maptalks.WMSTileLayer(
      this.options.id ? this.options.id : generateRandom(),
      opts
    );
    if (this.options.rightSideOptions.isBaseLayer) {
      this.map.setBaseLayer(this.layer);
    } else {
      this.layer.addTo(this.viewer.groupLayer);
    }
  }

  switchVisible(isShow) {
    this.layer.setOptions({
      visible: isShow
    });
  }

  remove() {
    this.viewer.groupLayer.removeLayer(this.layer);
  }
}
