/*
 * @Description:
 * @Autor: cy
 * @Date: 2023-12-01 15:40:35
 * @LastEditors: cy
 * @LastEditTime: 2023-12-25 11:33:30
 */
/* eslint-disable sonarjs/no-identical-functions */
import * as maptalks from 'maptalks';
import { generateRandom } from '../../utils/common';

export default class FTTileLayer {
  constructor(viewer, options) {
    this.viewer = viewer;
    this.map = viewer.map;
    this.options = options;
    this.tileLayer = null;
    this.initlayer();
  }

  initlayer() {
    const opts = {
      urlTemplate: this.options.rightSideOptions.url,
      ...this.options.rightSideOptions,
      zIndex: 199
    };
    this.tileLayer = new maptalks.TileLayer(
      this.options.id ? this.options.id : generateRandom(),
      opts
    );

    // if (this.options.rightSideOptions.isBaseLayer) {
    //   this.tileLayer.addTo(this.viewer.groupLayer);
    // } else {
    this.tileLayer.addTo(this.viewer.groupLayer);
    // }
  }

  switchVisible(isShow) {
    this.tileLayer.setOptions({
      visible: isShow
    });
  }

  remove() {
    this.viewer.groupLayer.removeLayer(this.tileLayer);
  }
}
