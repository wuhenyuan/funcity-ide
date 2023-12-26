/*
 * @Description:
 * @Autor: cy
 * @Date: 2023-12-01 15:40:35
 * @LastEditors: cy
 * @LastEditTime: 2023-12-26 09:47:56
 */
/* eslint-disable sonarjs/no-identical-functions */
import { VectorTileLayer } from '@maptalks/gl-layers';
import { generateRandom } from '../../utils/common';

export default class FTVectorTileLayer {
  constructor(viewer, options) {
    this.viewer = viewer;
    this.map = viewer.map;
    this.options = options;
    this.layer = null;
    this.initlayer();
  }

  initlayer() {
    this.layer = new VectorTileLayer(
      this.options.id ? this.options.id : generateRandom(),
      this.options.rightSideOptions
    );
    if (this.options.rightSideOptions.isBaseLayer) {
      this.map.setBaseLayer(this.layer);
    } else {
      this.layer.addTo(this.viewer.groupLayer);
    }
  }
}
