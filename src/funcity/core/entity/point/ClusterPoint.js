/* eslint-disable guard-for-in */
/* eslint-disable no-undef */
/* eslint-disable no-restricted-syntax */
/* eslint-disable no-continue */
/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-11-29 17:29:33
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-08-06 10:04:42
 * @FilePath: \funcity-ide\src\funcity\core\entity\point\NormalPoint.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { ClusterLayer } from 'maptalks.markercluster';
import * as maptalks from 'maptalks';
import { setMinioUrl } from '../../../config';

export default class ClusterPoint {
  constructor(viewer, geojson, options, eventBus) {
    this.viewer = viewer;
    this.geojson = geojson;
    this.map = viewer.map;
    this.eventBus = eventBus;
    this.lyr = this._create(options.config, options.options);
  }

  createMarkers(config, options) {
    const { rightSideOptions } = config;
    const { clusterStyle } = rightSideOptions;
    this.markers = maptalks.GeoJSON.toGeometry(options.data);
    this.markers.forEach((marker) => {
      marker.setSymbol({
        markerFile: this.setResUrl(
          clusterStyle?.baseMarkerFile || 'version-test/ddb80328-78a2-408b-913e-14981e8ad13b.png'
        ),
        markerWidth: clusterStyle?.baseMarkerWidth || 40,
        markerHeight: clusterStyle?.baseMarkerHeight || 40,
        markerOpacity: 1
      });
      marker
        .on('click', (e) => {
          this.eventBus.activeInfo = {
            name: e.target.properties?.name,
            layer: e.target._layer,
            type: e.target.type,
            options: e.target.properties
          };
          this.eventBus.pointLineChose();
        })
        .setProperties({
          ...marker.getProperties(),
          ...config
        });
    });
  }

  /**
   * 创建聚合点图层
   * config 图层配置
   * options 其他Options
   */
  _create(config, options) {
    this.createMarkers(config, options);

    const { rightSideOptions } = config;
    const { clusterStyle } = rightSideOptions;
    const layer = new ClusterLayer(config.id, this.markers, {
      minZoom: rightSideOptions.minZoom,
      maxZoom: rightSideOptions.maxZoom,
      visible: config.enable,

      maxClusterZoom: clusterStyle?.maxClusterZoom || 18,
      symbol: {
        markerOpacity: clusterStyle?.markerOpacity || 1,
        markerFile: this.setResUrl(
          clusterStyle?.markerFile || 'version-test/ddb80328-78a2-408b-913e-14981e8ad13b.png'
        ),
        markerWidth: clusterStyle?.markerWidth || 40,
        markerHeight: clusterStyle?.markerHeight || 40,
        markerType: 'ellipse',
        markerHorizontalAlignment: 'middle',
        markerVerticalAlignment: 'middle',
        // markerFile: this.setResUrl('version-test/eace8645-4bd8-4477-be24-6c12471a19fb.png'),
        markerFill: '#fff',
        markerFillOpacity: 0.7,
        markerLineOpacity: 1,
        markerLineWidth: 3,
        markerLineColor: '#fff'
      },
      textSymbol: {
        textDy: clusterStyle?.textDy || 0,
        textDx: clusterStyle?.textDx || 0,
        textSize: clusterStyle?.textSize || 12,
        textWeight: ClusterPoint.getTextWeight(clusterStyle?.textWeight || 500),
        textFaceName: 'AlibabaPuHuiTiR,Microsoft YaHei,sans-serif',
        textFill: clusterStyle?.textFill || '#fff'
      },
      noClusterWithOneMarker: false,
      drawClusterText: true,
      geometryEvents: false,
      single: true
    });

    // layer.config({ altitude: rightSideOptions.altitude });
    layer.on('renderercreate', () => {
      if (!options.isinit) {
        this.map.fitExtent(layer.getExtent());
      }
    });
    layer.addTo(this.map);
    return layer;
  }

  /**
   * 更新normalPoint的样式
   */
  updateFtSymbol(k, value) {
    let val = value;
    const key = k;
    if (key === 'markerFile' || key === 'baseMarkerFile') {
      val = this.setResUrl(value);
    }
    switch (key) {
      case 'maxZoom':
      case 'minZoom':
        this.lyr.setOptions({ [key]: val });
        break;
      case 'altitude':
        this.setAltitude(val);
        break;
      case 'markerFile':
        this.setMarkerStyle(key, val);
        break;
      case 'baseMarkerFile':
      case 'baseMarkerHeight':
      case 'baseMarkerWidth':
        this.updateBaseMarker(key, val);
        break;
      case 'markerOpacity':
      case 'markerWidth':
      case 'markerHeight':
        this.setMarkerStyle(key, val);
        break;
      case 'textDx':
      case 'textDy':
      case 'textSize':
      case 'textWeight':
      case 'textFill':
        this.setTextStyle(key, val);
        break;
      default:
        this.setStyle(key, val);
        break;
    }
  }

  /**
   * 更新基础图标样式
   */
  updateBaseMarker(k, val) {
    let key = k;
    if (k === 'baseMarkerFile') {
      key = 'markerFile';
    } else if (key === 'baseMarkerWidth') {
      key = 'markerWidth';
    } else if (key === 'baseMarkerHeight') {
      key = 'markerHeight';
    }
    this.markers.forEach((marker) => {
      marker.updateSymbol({
        [key]: val
      });
    });
  }

  /**
   * 更新字体样式
   */
  setTextStyle(key, val) {
    const symbol = this.lyr.options.textSymbol;
    if (!symbol) {
      console.warn('no textSymbol params');
      return;
    }
    if (key === 'textWeight') {
      // eslint-disable-next-line no-param-reassign
      val = ClusterPoint.getTextWeight(val);
    }
    symbol[key] = val;
    this.lyr.config({ textSymbol: symbol });
    // 刷新lyr cache, 让字体效果和初始化一样回归中心;
    this.lyr.getRenderer()._clusterNeedRedraw = true;
    this.lyr.getRenderer().draw();
  }

  static getTextWeight(val) {
    // eslint-disable-next-line radix
    const a = parseInt(val / 100) * 100;
    // eslint-disable-next-line no-param-reassign, prettier/prettier, no-nested-ternary
    val = a < 100 ? 100 : a > 900 ? 900 : a;
    return val;
  }

  /**
   * 更新聚合时图标样式
   */
  setMarkerStyle(key, val) {
    const { symbol } = this.lyr.options;
    this.lyr.getRenderer()._symbolResourceChecked = JSON.parse(
      JSON.stringify(this.lyr.getRenderer()._symbolResourceChecked)
    );
    if (!symbol) {
      console.warn('no symbol params');
      return;
    }
    symbol[key] = val;

    this.lyr.config({ symbol });
  }

  /**
   * 更新图层属性
   */
  setStyle(key, val) {
    this.lyr.options[key] = val;
  }

  /**
   * 切换类型
   */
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

  fitExtent() {
    this.map.fitExtent(this.lyr.getExtent());
  }

  setAltitude(alt) {
    this.lyr.config({ altitude: alt });
  }

  toggle(isBool) {
    this.lyr[isBool ? 'show' : 'hide']();
  }

  destroy() {
    this.lyr.remove();
  }

  setResUrl(url) {
    return this.viewer.baseUrl ? this.viewer.baseUrl + url : setMinioUrl(url, this.viewer.baseUrl);
  }
}
