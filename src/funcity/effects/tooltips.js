import * as maptalks from 'maptalks-gl';
// import { GeoUtil } from '@/funcity/effects/geoutil';
// tooltips
class FTToolTips {
  constructor(viewer, positionConfig, domConfig) {
    this.positionConfig = positionConfig;
    this.domConfig = domConfig;
    this.viewer = viewer;
    this.creatTooltips();
  }

  creatTooltips() {
    if (this.marker) this.marker.remove();
    const { positionConfig, domConfig } = this;
    const { coordinate } = positionConfig;
    const { element, boxOffsetX, boxOffsetY } = domConfig;
    this.marker = new maptalks.ui.UIMarker(coordinate, {
      draggable: true,
      content: element,
      dx: boxOffsetX,
      dy: boxOffsetY
    }).addTo(this.viewer.map);
  }
}

export default FTToolTips;
