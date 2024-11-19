/* eslint-disable guard-for-in */
/* eslint-disable no-undef */
/* eslint-disable no-restricted-syntax */
/* eslint-disable no-continue */
/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-11-29 17:29:33
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-10-24 14:31:54
 * @FilePath: \funcity-ide\src\funcity\core\entity\point\NormalPoint.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { ClusterLayer } from 'maptalks.markercluster';
import * as maptalks from 'maptalks';
import { setMinioUrl } from '../../../config';
/**
 * ClusterPoint 类，用于在 Map 中管理和渲染聚合点图层。
 */
class ClusterPoint {
  /**
   * 构造函数，初始化聚合点图层。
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
    this.dataProps = Object.keys(maptalks.GeoJSON.toGeometry(options.options.data)[0].properties);
  }

  createMarkers(config, options) {
    const { rightSideOptions } = config;
    const { clusterStyle } = rightSideOptions;
    this.markers = maptalks.GeoJSON.toGeometry(options.data);
    this.markers.forEach((marker) => {
      marker.setSymbol({
        markerFile: this.setResUrl(clusterStyle?.baseMarkerFile),
        //  || 'version-test/ddb80328-78a2-408b-913e-14981e8ad13b.png'
        markerWidth: clusterStyle?.baseMarkerWidth || 40,
        markerHeight: clusterStyle?.baseMarkerHeight || 40,
        markerOpacity: 1
      });
      marker
        .on('click', (e) => {
          if (this.eventBus) {
            this.eventBus.activeInfo = {
              name: e.target.properties?.name,
              layer: e.target._layer,
              type: e.target.type,
              options: e.target.properties,
              coordinate: e.coordinate
            };
            this.eventBus.pointLineChose();
          }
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
      crossOrigin: 'Anonymous',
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
        textDy: -1 * clusterStyle?.textDy || 0,
        textDx: clusterStyle?.textDx || 0,
        textSize: clusterStyle?.textSize === undefined ? 12 : clusterStyle.textSize,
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
    this.computeExtent(layer._geoList);
    layer.addTo(this.map);
    return layer;
  }

  /**
   * 更新聚合图层的样式
   * @param {string} k - 要更新的样式键。
   * @param {any} value - 要应用的新值。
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
   * @param {string} k - 样式键，指定要更新的属性。
   * @param {any} val - 新的样式值。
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
   * @param {string} key - 要更新的字体样式属性。
   * @param {any} val - 新的字体样式值。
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
    if (key === 'textDy') {
      // eslint-disable-next-line no-param-reassign
      val = -val;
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
   * @param {string} key - 要更新的图标样式属性。
   * @param {any} val - 新的图标样式值。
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
   * @param {string} key - 要更新的图层属性。
   * @param {any} val - 新的属性值。
   */
  setStyle(key, val) {
    this.lyr.options[key] = val;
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

  computeExtent(markers) {
    if (markers.length === 0) return;
    let extent = new maptalks.Extent(markers[0].getCoordinates(), markers[0].getCoordinates());
    markers.slice(1).forEach((marker) => {
      extent = extent.combine(marker.getCoordinates());
    });
    this.extent = extent;
  }

  /**
   * 适配视图到图层的范围
   */
  fitExtent() {
    this.map.fitExtent(this.extent);
  }

  /**
   * 设置图层的海拔高度
   * @param {number} alt - 海拔高度值。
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
   * 销毁图层，移除图层并清理资源。
   */
  destroy() {
    this.lyr.remove();
  }

  setResUrl(url) {
    return this.viewer.baseUrl ? this.viewer.baseUrl + url : setMinioUrl(url, this.viewer.baseUrl);
  }
}

export default ClusterPoint;
