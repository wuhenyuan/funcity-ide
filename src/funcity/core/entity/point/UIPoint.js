/* eslint-disable guard-for-in */
/* eslint-disable no-undef */
/* eslint-disable no-restricted-syntax */
/* eslint-disable no-continue */
/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-11-29 17:29:33
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-06-28 12:08:15
 * @FilePath: \funcity-ide\src\funcity\core\entity\point\NormalPoint.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import * as maptalks from 'maptalks';
import { setMinioUrl } from '../../../config';

export default class UIPoint {
  constructor(viewer, geojson, options, eventBus) {
    this.viewer = viewer;
    this.geojson = geojson;
    this.map = viewer.map;
    this.eventBus = eventBus;
    this.markers = [];
    this._create(options.config, options.options);
    window.pp = this;
  }

  /**
   * @description 根据配置创建UIMarker
   * @param {object} config 配置信息
   * @param {object} options 额外option
   */
  _create(config, options) {
    const { rightSideOptions } = config;
    const style = rightSideOptions.normalStyle || {};

    // 性能测试代码
    // for (let i = 0; i < 1000; i++) {
    //   options.data.features.push({
    //     type: 'Feature',
    //     geometry: {
    //       type: 'Point',
    //       coordinates: [113.56168191051734 + Math.random() * 2, 22.809807951886768 + Math.random() * 2, 15]
    //     },
    //     properties: {}
    //   });
    // }
    const markerList = maptalks.GeoJSON.toGeometry(options.data);
    // 计算extent
    this.computeExtent(markerList);

    const markeFile = this.setResUrl(style.markerFile);
    const markerWidth = style.markerWidth || 40;
    const markerHeight = style.markerHeight || 40;
    markerList.forEach((marker) => {
      const uiMarker = new maptalks.ui.UIMarker(marker.getCoordinates(), {
        minZoom: rightSideOptions.minZoom || 0,
        maxZoom: rightSideOptions.maxZoom || 22,
        altitude: rightSideOptions.altitude || 0,
        content: `<div style='background: url(${markeFile}); width: ${markerWidth}px; height: ${markerHeight}px; background-size: 100% 100%; background-repeat: no-repeat; background-position: center;' />`,
        // content: `<img src=${markeFile} style='width: ${markerWidth}px; height: ${markerHeight}px;'/>`,
        verticalAlignment: 'middle',
        horizontalAlignment: 'middle',
        collision: style.collision || false,
        collisionFadeIn: false,
        visible: config.enable
      });
      uiMarker.properties = config;
      uiMarker.on('click', (e) => {
        this.eventBus.activeInfo = {
          name: e.target.properties?.name,
          layer: e.target.layer,
          type: e.target.type,
          options: e.target.properties
        };
        this.eventBus.pointLineChose();
      });
      this.markers.push(uiMarker);
      uiMarker.addTo(this.map);
    });
  }

  /**
   * @description 计算范围
   * @param {Array} markers markers
   */
  computeExtent(markers) {
    if (markers.length === 0) return;
    let extent = new maptalks.Extent(markers[0].getCoordinates(), markers[0].getCoordinates());
    markers.slice(2).forEach((marker) => {
      extent = extent.combine(marker.getCoordinates());
    });
    this.extent = extent;
  }

  /**
   * @description 更新UIMarker样式
   * @param {string} key 更新key值
   * @param {*} val 更新value值
   */
  updateFtSymbol(key, val) {
    if (key === 'markerWidth') {
      this.markerWidth = val;
    }
    if (key === 'markerHeight') {
      this.markerHeight = val;
    }
    switch (key) {
      case 'maxZoom':
      case 'minZoom':
        this.config(key, val);
        break;
      case 'collision':
        this.setCollision(val);
        break;
      case 'altitude':
        this.setAltitude(val);
        break;
      case 'fitView':
        // this.fitView(this.lyr, val);
        break;
      case 'markerWidth':
      case 'markerHeight':
      case 'markerFile':
        this.setContent(val);
        break;
      default:
        break;
    }
  }

  /**
   * @description 设置碰撞检测
   * @param {Boolean} val 更新value值
   */
  setCollision(val) {
    this.config('collision', val);
    if (!val) {
      this.toggle(true);
    }
  }

  /**
   * @description 设置图标样式
   * @param {object} val normalStyle配置
   */
  setContent(val) {
    const markeFile = this.setResUrl(val.markerFile);
    const { markerWidth, markerHeight } = val;

    const content = `<div style='background: url(${markeFile}); width: ${markerWidth}px; height: ${markerHeight}px; background-size: 100% 100%; background-repeat: no-repeat; background-position: center;' />`;
    // const content = `<img src=${markeFile} style='width: ${markerWidth}px; height: ${markerHeight}px;'/>`;
    this.markers.forEach((marker) => {
      marker.setContent(content);
    });
  }

  /**
   * @description 设置图标options,可更新文档中所有支持的属性
   * @param {string} key key
   * @param {*} val value
   */
  config(key, val) {
    this.markers.forEach((marker) => {
      marker.config({ [key]: val });
    });
  }

  /**
   * @description 点位
   */
  fitExtent() {
    if (!this.extent) return;
    this.map.fitExtent(this.extent);
  }

  /**
   * @description 设置离地高度
   * @param {number} alt 高度值
   */
  setAltitude(alt) {
    this.markers.forEach((marker) => {
      marker.setAltitude(alt);
    });
  }

  /**
   * @description 设置图层显隐
   * @param {Boolean} isBool
   */
  toggle(isBool) {
    this.markers.forEach((marker) => {
      marker[isBool ? 'show' : 'hide']();
    });
  }

  /**
   * @description 销毁图层
   */
  destroy() {
    for (let i = this.markers.length - 1; i >= 0; i -= 1) {
      this.markers[i].remove();
    }
  }

  setResUrl(url) {
    if (!url) return '';
    return this.viewer.baseUrl ? this.viewer.baseUrl + url : setMinioUrl(url, this.viewer.baseUrl);
  }
}
