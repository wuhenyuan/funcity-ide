/* eslint-disable no-param-reassign */
/* eslint-disable no-unused-expressions */
/* eslint-disable class-methods-use-this */
import LayerData from '../LayerManager/models/LayerData';

// const DataType = ['line', 'point', 'Polygon'];
export default class GeoVTControl {
  constructor() {
    this.layerData = undefined;
    // 当前图层
    this.selectedLayer = undefined;
    // geojson 数据
    this.geojsonData = undefined;
    return this;
  }

  static isTargetLayer(layer) {
    return layer.getJSONType() === 'GeoJSONVectorTileLayer';
  }

  select(layerData) {
    console.log('layerData', layerData);
    if (layerData instanceof LayerData && GeoVTControl.isTargetLayer(layerData._layer)) {
      this.layerData = layerData;
      this.selectedLayer = layerData._layer;
      // eslint-disable-next-line prefer-destructuring
      this.geojsonData = layerData.content[0];
    }
    return this.selectedLayer;
  }

  // 多级设置
  displayZoom(min = 0, max) {
    if (this.selectedLayer) {
      this.selectedLayer.setOptions(
        Object.assign(this.selectedLayer.options, {
          minZoom: min,
          maxZoom: max || 22
        })
      );
    }
  }
}
