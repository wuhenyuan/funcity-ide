/* eslint-disable no-param-reassign */
/* eslint-disable no-unused-expressions */
/* eslint-disable class-methods-use-this */
import renderPlugins from './renderPlugins';
import symbols from './symbols';
import LayerData from '../LayerManager/models/LayerData';

// const DataType = ['line', 'point', 'Polygon'];
export default class GeoVTControl {
  constructor() {
    // 当前图层
    this.selectedLayer = undefined;
    // geojson 数据
    this.geojsonData = undefined;
    // 当前style
    this.curStyle = undefined;
    // 当前的数据类型
    this.curDataType = undefined;
    return this;
  }

  static isTargetLayer(layer) {
    return layer.getJSONType() === 'GeoJSONVectorTileLayer';
  }

  select(layerData) {
    if (layerData instanceof LayerData && GeoVTControl.isTargetLayer(layerData._layer)) {
      this.selectedLayer = layerData._layer;
      // eslint-disable-next-line prefer-destructuring
      this.geojsonData = layerData.content[0];
      this.curStyle = this.geojsonData.style();
      this.curDataType = layerData.dataType || undefined;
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

  // 基础设置
  setRenderPlugin(dataType, pluginType) {
    const plugins = renderPlugins[dataType];
    if (plugins && plugins[pluginType]) {
      this.curStyle[0] = [pluginType];
      this.selectedLayer.setStyle({ style: this.curStyle[0] });
    }
    return `renderPlugin: ${pluginType} 为不支持的渲染插件`;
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

  // 效果设置
  switchSymbol(dataType, pluginType, styleType) {
    const targetSymbol = symbols[dataType];
    if (!targetSymbol) throw new Error(`dataType: ${dataType}不是有效类型`);
    const _styleType = Object.keys(targetSymbol);
    if (!_styleType.includes(styleType)) throw new Error(`styleType: ${styleType}不是有效类型`);

    const strategy = {
      polygon: () => {
        if (pluginType === 'lit' || pluginType === 'phong') {
          this.curStyle[0].symbol.material = symbols[dataType][styleType];
        }
      },
      line: () => {}
    };
    strategy[dataType]();
    this.selectedLayer.setStyle({ style: this.curStyle[0] });
  }

  setFillColor() {}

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
