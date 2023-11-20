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
  displayZoom(min, max) {
    if (this.selectedLayer) {
      this.selectedLayer.setOptions(
        Object.assign(this.selectedLayer.options, {
          minZoom: min,
          maxZoom: max
        })
      );
    }
  }

  setLayerOpacity(val) {
    if (typeof val !== 'number') return '非法值。';
    if (this.selectedLayer) {
      this.selectedLayer.setOptions(
        Object.assign(this.selectedLayer.options, {
          visible: val
        })
      );
    }
    return this.selectedLayer.options;
  }

  setOutlineWidth(val) {
    const index =
      this.curStyle && this.curStyle.findIndex((item) => item.renderPlugin.type === 'line');
    if (index && index !== -1) {
      this.curStyle[index].symbol.lineWidth = val;
      this.selectedLayer.setStyle({ style: this.curStyle });
      return this.selectedLayer.options;
    }
    return '没有设置线段渲染插件';
  }

  setBloom(isBloom) {
    this.curStyle &&
      this.curStyle.forEach((element) => {
        element.symbol.bloom = isBloom;
      });

    this.selectedLayer.setStyle({ style: this.curStyle });
  }
}
