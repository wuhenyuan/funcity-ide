/* eslint-disable guard-for-in */
/* eslint-disable no-undef */
/* eslint-disable no-restricted-syntax */
/* eslint-disable no-continue */
/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-11-29 17:29:33
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-11-20 16:06:39
 * @FilePath: \funcity-ide\src\funcity\core\entity\point\NormalPoint.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { GeoJSONVectorTileLayer, PointLayer } from 'maptalks-gl';
import * as maptalks from 'maptalks';
import { setMinioUrl } from '../../../config';

/**
 * NormalPoint 类，用于在 Map 中管理和渲染点图层，他支持加载海量点，性能较好。
 */
class NormalPoint {
  /**
   * 初始化NormalPoint图层。
   * @param {funcity.viewer} viewer - Viewer 对象。
   * @param {Object} options - 配置选项，包括以下属性：
   * @param {Object} options.config - 图层的样式配置选项。
   * @param {Object} options.options - 图层的其他选项。
   * @param {GeoJSON} options.options.data - 需要展示的数据，通常为 GeoJSON 格式的数组。
   * @param {boolean} options.options.isinit - 是否初始化地图视图，`true` 表示初始化，`false` 表示不初始化。
   * @param {Object} eventBus - 用于事件传递的事件总线，可选项
   */
  constructor(viewer, options, eventBus) {
    this.viewer = viewer;
    this.geojson = options.options.data;
    this.map = viewer.map;
    this.eventBus = eventBus;
    this.lyr = this._create(options.config, options.options);
  }

  create(config, options) {
    const { rightSideOptions } = config;
    const layer = new GeoJSONVectorTileLayer(config.id, {
      minZoom: rightSideOptions.minZoom,
      maxZoom: rightSideOptions.maxZoom,
      data: options.data,
      collision: false,
      maxAvailableZoom: 20,
      visible: config.enable,
      zIndex: 200
    });
    const style = rightSideOptions.style[rightSideOptions.ftMarkerType];
    const symbol = this.setFtSymbol(style);
    symbol.markerOpacity = rightSideOptions.markerFillOpacity;
    layer.setStyle([
      {
        filter: true,
        renderPlugin: {
          dataConfig: {
            type: 'point'
          },
          sceneConfig: {
            collision: true,
            fading: false,
            depthFunc: 'always'
          },
          type: 'icon'
        },
        symbol
      }
    ]);
    layer.config({ altitude: rightSideOptions.altitude });
    layer.on('dataload', () => {
      if (!options.isinit) {
        this.map.fitExtent(layer.getExtent());
      }
      this.toggle(config.enable);
    });
    layer.addTo(this.map.getLayer('group'));
    // 处理fitView/bringToFront
    if (style.bringToFront) {
      layer.bringToFront();
    }
    this.fitViewValue = style.fitView;
    this.markerWidth = symbol.markerWidth;
    this.markerHeight = symbol.markerHeight;
    if (style.fitView) {
      this.fitView(layer, style.fitView);
    }
    return layer;
  }

  // PointLayer实现
  _create(config, options) {
    const { rightSideOptions } = config;
    const layer = new PointLayer(config.id, {
      minZoom: rightSideOptions.minZoom,
      maxZoom: rightSideOptions.maxZoom,
      visible: config.enable,
      zIndex: 1001
    });
    const style = rightSideOptions.style[rightSideOptions.ftMarkerType];
    const symbol = this.setFtSymbol(style);
    symbol.markerFillOpacity = rightSideOptions.markerFillOpacity;
    layer.setStyle([
      {
        filter: true,
        renderPlugin: {
          dataConfig: {
            type: 'point'
          },
          sceneConfig: {
            collision: true,
            fading: false,
            depthFunc: 'always'
          },
          type: 'icon'
        },
        cursor: 'pointer',
        symbol
      }
    ]);
    this.markerWidth = symbol.markerWidth;
    this.markerHeight = symbol.markerHeight;
    layer.config({ altitude: rightSideOptions.altitude });
    const markerList = maptalks.GeoJSON.toGeometry(options.data);
    this.dataProps = Object.keys(markerList[0].properties);
    markerList.forEach((marker) => {
      marker
        .on('mouseenter', (e) => {
          const { target } = e;
          target.updateSymbol({
            markerHeight: target._sizeSymbol.markerHeight * 1.5,
            markerWidth: target._sizeSymbol.markerWidth * 1.5
          });
        })
        .on('mouseout', (e) => {
          const { target } = e;
          target.updateSymbol({
            markerHeight: target._sizeSymbol.markerHeight / 1.5,
            markerWidth: target._sizeSymbol.markerWidth / 1.5
          });
          // 单体自己有symbol，则显示自己的symbol，否则则显示图层style的symbol，所以需要删除；
          delete target._symbol;
        })
        .on('click', (e) => {
          if (this.eventBus) {
            this.eventBus.activeInfo = {
              name: e.target.properties?.name,
              layer: e.target.layer,
              type: e.target.type,
              options: e.target.properties,
              data: e.target.properties.jsonProperties,
              coordinate: e.coordinate
            };
            this.eventBus.pointLineChose();
          }
        })
        .setProperties({
          jsonProperties: marker.getProperties(),
          ...config
        });
      marker.addTo(layer);
    });
    // eslint-disable-next-line sonarjs/no-identical-functions
    layer.on('renderercreate', () => {
      if (!options.isinit) {
        this.map.fitExtent(layer.getExtent());
      }
    });
    if (style.fitView) {
      this.fitView(layer, style.fitView);
    }
    layer.addTo(this.map.getLayer('group'));
    return layer;
  }

  // eslint-disable-next-line class-methods-use-this
  setFtSymbol(symbol) {
    const data = {};
    for (const key in symbol) {
      if (['bringToTop', 'fitView'].includes(key)) continue;
      if (key === 'markerFile') {
        data[key] = this.setResUrl(symbol[key]);
        continue;
      }
      data[key] = symbol[key];
    }
    return data;
  }

  // 更新某个层级的style
  setStyle(key, val) {
    const style = this.lyr.getStyle();
    const target = Array.isArray(style) ? style[0] : style;
    target.symbol[key] = val;
    this.lyr.setStyle([target]);
  }

  /**
   * @description 更新normalPoint的样式
   * @param {string} key 更新key值
   * @param {*} val 更新value值
   */
  updateFtSymbol(k, value) {
    let val = value;
    let key = k;
    if (key === 'markerFile') {
      val = this.setResUrl(value);
    }
    if (key === 'markerFillOpacity') {
      key = 'markerOpacity';
    }
    if (key === 'markerWidth') {
      this.markerWidth = val;
    }
    if (key === 'markerHeight') {
      this.markerHeight = val;
    }
    switch (key) {
      case 'maxZoom':
      case 'minZoom':
        this.lyr.setOptions({ [key]: val });
        break;
      case 'altitude':
        this.setAltitude(val);
        break;
      case 'bringToTop':
        this.lyr.bringToFront();
        break;
      case 'fitView':
        this.fitViewValue = val;
        this.fitView(this.lyr, val);
        break;
      case 'ftMarkerType':
        this.changeFtMarkerType(val);
        break;
      default:
        this.setStyle(key, val);
        break;
    }
    if ((key === 'markerWidth' || key === 'markerHeight') && this.fitViewValue) {
      this.fitView(this.lyr, true);
    }
  }

  fitView(layer, isBool) {
    const style = layer.getStyle();
    const target = Array.isArray(style) ? style[0] : style;
    if (isBool) {
      const widthList = new Array(9).fill(1).map((v, i) => (i + 1) * 0.1);

      target.symbol.markerHeight = {
        stops: widthList.map((v) => [v * 22, this.markerHeight * v])
      };
      target.symbol.markerWidth = {
        stops: widthList.map((v) => [v * 22, this.markerWidth * (v + 0.1)])
      };
    } else {
      target.symbol.markerHeight = this.markerHeight;
      target.symbol.markerWidth = this.markerWidth;
    }
    layer.setStyle([target]);
  }

  changeFtMarkerType(layer) {
    const { rightSideOptions } = layer;
    const symbols = rightSideOptions.style[rightSideOptions.ftMarkerType];
    const symbol = this.setFtSymbol(symbols);
    symbol.markerOpacity = rightSideOptions.markerFillOpacity;
    const styles = this.lyr.getStyle();
    const target = Array.isArray(styles) ? styles[0] : styles;
    target.symbol = symbol;
    this.lyr.setStyle([target]);
  }

  /**
   * @description 适配视图到图层的范围
   */
  fitExtent() {
    this.map.fitExtent(this.lyr.getExtent());
  }

  /**
   * @description 设置离地高度
   * @param {number} alt 高度值
   */
  setAltitude(alt) {
    this.lyr.config({ altitude: alt });
  }

  /**
   * 切换图层的显示状态
   * @param {boolean} isBool - 是否显示图层，true 表示显示，false 表示隐藏。
   */
  toggle(isBool) {
    this.lyr[isBool ? 'show' : 'hide']();
  }

  /**
   * @description 销毁图层，移除图层并清理资源。
   */
  destroy() {
    this.lyr.remove();
  }

  setResUrl(url) {
    if (!url) return '';
    return this.viewer.baseUrl ? this.viewer.baseUrl + url : setMinioUrl(url, this.viewer.baseUrl);
  }
}

export default NormalPoint;
