import * as maptalks from 'maptalks-gl';
// import { GeoUtil } from '@/funcity/effects/geoutil';
// tooltips
class FTToolTips {
  constructor(map) {
    this.map = map;
  }

  creatTooltips(domConfig) {
    if (this.marker) this.marker.remove();
    const { element, boxOffsetX, boxOffsetY, coordinate } = domConfig;
    this.marker = new maptalks.ui.UIMarker(coordinate, {
      draggable: true,
      content: element,
      dx: boxOffsetX,
      dy: boxOffsetY
    }).addTo(this.map);
  }
}

export default FTToolTips;
