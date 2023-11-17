/* eslint-disable no-param-reassign */
/* eslint-disable no-unused-expressions */
/* eslint-disable class-methods-use-this */
import renderPlugins from './renderPlugins';
import LayerData from '../LayerManager/models/LayerData';
import Tools from '../../utils/Tools';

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

  // 更新symbol
  matchSymbol(dataType, pluginType) {
    const symbols = {
      polygon: {
        lit: {
          material: {
            baseColorFactor: [0.66, 0.55, 0.99, 1],
            roughnessFactor: 1,
            metallicFactor: 1
          }
        },
        water: {
          texWaveNormal: `${window.location.origin}/images/maps/texWaveNormal.png`,
          texWavePerturbation: `${window.location.origin}/images/maps/texWavePerturbation.png`,
          waterBaseColor: [0.611764705882353, 0.7529411764705882, 0.9764705882352941, 1],
          contrast: 1.425,
          hsv: [0, -0.596, 0],
          uvScale: 3,
          animation: true,
          waterSpeed: 1,
          waterDirection: 0
        }
      },
      line: {}
    };

    const data = symbols[dataType];
    if (data && Object.keys(data).includes(pluginType)) {
      return Object.assign(data[pluginType], this.geojsonData.style[0].symbol);
    }
    return this.geojsonData.style[0].symbol;
  }

  // 基础设置-图层类型  关联symbol更新
  setRenderPlugin(dataType, pluginType) {
    const plugins = renderPlugins[dataType];
    if (!(plugins && plugins[pluginType])) return `renderPlugin: ${pluginType} 为不支持的渲染插件`;
    if (pluginType === 'fill') {
      this.geojsonData.style[0].renderPlugin = plugins[pluginType];
      this.selectedLayer.setStyle({ style: this.geojsonData.style });
      this.geojsonData.effectType = '2d';
      return this.geojsonData.style;
    }

    this.geojsonData.style3d
      ? (this.geojsonData.style3d[0].renderPlugin = plugins[pluginType])
      : (() => {
          this.geojsonData.style3d = [
            {
              filter: ['all', ['==', '$type', 'Polygon']],
              renderPlugin: plugins[pluginType],
              symbol: {}
            }
          ];
        })();
    this.geojsonData.effectType = '3d';
    const targetSymbol = this.matchSymbol(dataType, pluginType);
    this.geojsonData.style3d[0].symbol = targetSymbol;
    this.selectedLayer.setStyle({ style: this.geojsonData.style3d });
    return this.geojsonData.style3d;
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
  switchSymbol(effectType) {
    switch (effectType) {
      case '2d':
        this.selectedLayer.setStyle({ style: this.geojsonData.style });
        break;
      case '3d':
        this.selectedLayer.setStyle({ style: this.geojsonData.style3d });
        break;
      default:
        console.warn('unknow effectType');
        break;
    }
  }

  setFillColor(rgb) {
    const { effectType } = this.geojsonData;
    if (effectType === '2d') {
      this.geojsonData.style[0].symbol.polygonFill = rgb;
      this.selectedLayer.setStyle({ style: this.geojsonData.style });
    }
    if (effectType === '3d') {
      const normalizeRgb = Tools.normalizeRGB(Tools.parseColor(rgb));
      normalizeRgb &&
        (this.geojsonData.style3d[0].symbol.material.baseColorFactor = normalizeRgb.push(1));
      this.selectedLayer.setStyle({ style: this.geojsonData.style3d });
    }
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
