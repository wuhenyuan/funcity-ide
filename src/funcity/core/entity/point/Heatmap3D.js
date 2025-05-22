/* eslint-disable guard-for-in */
/* eslint-disable no-undef */
/* eslint-disable no-restricted-syntax */
/* eslint-disable no-continue */
/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-11-29 17:29:33
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-09-13 18:03:59
 * @FilePath: \funcity-ide\src\funcity\core\entity\point\NormalPoint.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import * as maptalks from 'maptalks-gl';
import * as THREE from 'three';
import { setMinioUrl } from '../../../config';

/**
 * Heatmap3D 类，用于在 Map 中管理和渲染3D热力图。
 */
class Heatmap3D {
  /**
   * 3D热力图
   * @param {funcity.viewer} viewer - Viewer 对象。
   * @param {Object} options - 配置选项，包括以下属性：
   * @param {Object} options.config - 图层的样式配置选项。
   * @param {Object} options.options - 图层的其他选项。
   * @param {GeoJSON} options.options.data - 需要展示的数据，通常为 GeoJSON 格式的数组。
   */
  constructor(viewer, options) {
    this.viewer = viewer;
    this.geojson = options.options.data;
    this.map = viewer.map;
    this.layerconfig = options.config;
    // this.eventBus = eventBus;
    this.markers = [];
    this._create(options.config, options.options);
    this.toggle(options.config.enable);
  }

  /**
   * @description 根据配置创建3D热力图
   * @param {object} config 配置信息
   * @param {object} options 额外option
   */
  _create(config, options) {
    const { rightSideOptions } = config;
    const style = rightSideOptions.heatmap3DStyle || {};

    const markerList = maptalks.GeoJSON.toGeometry(options.data);
    // 计算extent
    this.computeExtent(markerList);
    this.dataProps = Object.keys(markerList[0].properties);
    const hasCountProperty = !!style.countProperty;
    const data = options.data.features.slice(0, Infinity).map(function (dataItem) {
      return {
        coordinate: dataItem.geometry.coordinates,
        count: hasCountProperty ? dataItem.properties[style.countProperty] : 1
      };
    });
    // 纹理
    this.material = new THREE.MeshBasicMaterial({
      transparent: true,
      wireframe: style.wireframe || false,
      color: '#fff',
      opacity: style.opacity || 0.5
    });
    const max = hasCountProperty
      ? Heatmap3D.getMaxValue(this.geojson.features, style.countProperty)
      : 100;

    this.heatmap = this.viewer.threeLayer.toHeatMap(
      data,
      {
        max,
        gridScale: style.gridScale || 10,
        size: style.size || 5,
        gradient: style.colors ||
          style.gradient || {
            0.25: 'rgb(0,1,200)',
            0.55: 'rgb(0,255,0)',
            0.85: 'yellow',
            1.0: 'rgb(255,0,0)'
          }
      },
      this.material
    );
    this.viewer.threeLayer.addMesh(this.heatmap);
    this.heatmap.getObject3d().scale.z = style.height || 1;
    this.setAltitude(style.altitude || 1);
    window.htmap = this.heatmap;
    window.htmaper = this;
  }

  static getMaxValue(arr, key) {
    const max = arr.reduce((prev, cur) => {
      return Math.max(cur.properties[key], prev);
    }, 0);
    // eslint-disable-next-line no-restricted-properties
    return window.isNaN(max) ? 100 : max;
  }

  /**
   * @description 设置层级
   * @param {string} type minZoom maxZoom
   * @param {number} value value
   */
  setZoom(type, value) {
    this.heatmap.options[type] = value;
    this.viewer.map.fire('zoomend');
  }

  /**
   * @description 更新纹理
   * @param {string} key key
   * @param {*} value value
   */
  updateMaterial(key, value) {
    this.material[key] = value;
  }

  /**
   * @description 高度拉伸
   * @param {Number} value value
   */
  setHeight(value) {
    this.heatmap.getObject3d().scale.z = value;
  }

  /**
   * @description 重新生成heatmap
   * @param {Object} style heatmap3DStyle
   */
  reBuildHeatmap(style) {
    // 删除原来heatmap
    this.viewer.threeLayer.removeMesh(this.heatmap);

    // 重新生成heatmap
    const hasCountProperty = !!style.countProperty;
    // eslint-disable-next-line sonarjs/no-identical-functions
    const data = this.geojson.features.slice(0, Infinity).map((dataItem) => {
      return {
        coordinate: dataItem.geometry.coordinates,
        count: hasCountProperty ? dataItem.properties[style.countProperty] : 1
      };
    });

    const max = hasCountProperty
      ? Heatmap3D.getMaxValue(this.geojson.features, style.countProperty)
      : 100;

    this.heatmap = this.viewer.threeLayer.toHeatMap(
      data,
      {
        max,
        gridScale: style.gridScale || 10,
        size: style.size || 5,
        gradient: style.colors ||
          style.gradient || {
            0.25: 'rgb(0,1,200)',
            0.55: 'rgb(0,255,0)',
            0.85: 'yellow',
            1.0: 'rgb(255,0,0)'
          }
      },
      this.material
    );

    this.updateMaterial('opacity', Number(style.opacity));
    this.updateMaterial('wireframe', !!style.wireframe);
    this.viewer.threeLayer.addMesh(this.heatmap);
    this.heatmap.getObject3d().scale.z = style.height || 1;
    this.setAltitude(style.altitude || 1);
  }

  /**
   * @description 计算范围
   * @param {Array} markers markers
   */
  computeExtent(markers) {
    if (markers.length === 0) return;
    let extent = new maptalks.Extent(markers[0].getCoordinates(), markers[0].getCoordinates());
    markers.slice(1).forEach((marker) => {
      extent = extent.combine(marker.getCoordinates());
    });
    this.extent = extent;
  }

  /**
   * @description 更新3D heatmap样式
   * @param {string} key 更新key值
   * @param {*} val 更新value值
   */
  updateFtSymbol(key, val) {
    switch (key) {
      case 'maxZoom':
      case 'minZoom':
        this.setZoom(key, val);
        break;
      case 'size':
      case 'gridScale':
      case 'countProperty':
      case 'colors':
      case 'gradient':
        this.reBuildHeatmap(val);
        break;
      case 'altitude':
        this.setAltitude(val);
        break;
      case 'height':
        this.setHeight(val);
        break;
      case 'opacity':
      case 'wireframe':
        this.updateMaterial(key, val);
        break;
      default:
        break;
    }
  }

  /**
   * @description 定位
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
    this.heatmap.setAltitude(alt);
  }

  /**
   * @description 设置图层显隐
   * @param {Boolean} isBool
   */
  toggle(isBool) {
    this.heatmap[isBool ? 'show' : 'hide']();
  }

  /**
   * @description 销毁图层
   */
  destroy() {
    this.viewer.threeLayer.removeMesh(this.heatmap);
  }

  setResUrl(url) {
    if (!url) return '';
    return setMinioUrl(url, this.viewer.baseUrl);
  }
}

export default Heatmap3D;
