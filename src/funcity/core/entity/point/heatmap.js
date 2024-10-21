/* eslint-disable class-methods-use-this */
/* eslint-disable guard-for-in */
/* eslint-disable no-undef */
/* eslint-disable no-restricted-syntax */
/* eslint-disable no-continue */
/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-11-29 17:29:33
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-06-04 11:38:01
 * @FilePath: \funcity-ide\src\funcity\core\entity\point\NormalPoint.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
// import { HeatLayer } from 'maptalks.heatmap';
import * as turf from '@turf/turf';
import * as maptalks from 'maptalks';
// import { HeatLayer } from 'maptalks.heatmap';
import FtThreeHeatmap from './ftHeatmap';
import FtColHeatmap from './ftColHeatmap';
import { setMinioUrl } from '../../../config';

/**
 * FtHeatmap 类，用于管理和渲染热力图。
 */
class FtHeatmap {
  /**
   * 构造函数，初始化热力图。
   * @param {Object} viewer - Viewer 对象，包含 MapTalks 地图实例和 Three.js 相关信息。
   * @param {Object} options - 配置选项，包括以下属性：
   * @param {Object} options.config - 热力图的配置选项。
   * @param {Object} options.options - 热力图的其他选项，包括以下属性：
   * @param {Array} options.options.data - 需要展示的 GeoJSON 数据数组。
   * @param {Object} eventBus - 用于事件传递的事件总线，可选项
   */
  constructor(viewer, options, eventBus, type = 'normal') {
    this.viewer = viewer;
    this.geojson = options.options.data;
    this.extent = turf.bbox(this.geojson);
    this.map = viewer.map;
    this.eventBus = eventBus;
    this.type = type;
    this.lyr = this.createByThree(options.config);
    this.toggle(options.config.enable);
    this.dataProps = Object.keys(maptalks.GeoJSON.toGeometry(options.options.data)[0].properties);
    this.getExtent = () => {
      return new maptalks.Extent(...this.extent);
    };
  }

  // // PointLayer实现
  // create(config, options) {
  //   console.log(options);
  //   const { rightSideOptions } = config;
  //   const style = rightSideOptions.heatmapStyle;
  //   const points = this.geojson.features.map((fea) => {
  //     const value = fea.properties[style.valuefield] ? fea.properties[style.valuefield] : 1;
  //     return [fea.geometry.coordinates[0], fea.geometry.coordinates[1], value];
  //   });
  //   return new HeatLayer(config.id, points, {
  //     heatValueScale: 1,
  //     forceRenderOnRotating: true,
  //     forceRenderOnMoving: true,
  //     forceRenderOnZooming: true,
  //     gradient: style.colors
  //       ? style.colors
  //       : { 0.4: 'blue', 0.6: 'cyan', 0.7: 'lime', 0.8: 'yellow', 1.0: 'red' },
  //     visible: config.enable,

  //     radius: style.radius ? style.radius : 15,
  //     blur: style.blur ? style.blur : 20,
  //     opacity: style.opacity ? style.opacity : 0.5
  //   }).addTo(this.map);
  // }

  // three实现
  createByThree(config) {
    const heatmap =
      this.type === 'col'
        ? new FtColHeatmap({ threeLayer: this.viewer.threeLayer }, this.geojson, {
            config
          })
        : new FtThreeHeatmap({ threeLayer: this.viewer.threeLayer }, this.geojson, {
            config
          });
    heatmap.addTo(this.viewer.threeLayer);
    return heatmap;
  }

  /**
   * 重置热力图。
   * @param {Object} rigthopt - 新的热力图配置选项。
   */
  resetHeatmap(rigthopt) {
    this.lyr.remove();
    this.viewer.threeLayer.removeMesh([this.lyr]);
    const heatmap =
      this.type === 'col'
        ? new FtColHeatmap({ threeLayer: this.viewer.threeLayer }, this.geojson, {
            config: {
              rightSideOptions: rigthopt
            }
          })
        : new FtThreeHeatmap({ threeLayer: this.viewer.threeLayer }, this.geojson, {
            config: {
              rightSideOptions: rigthopt
            }
          });

    heatmap.addTo(this.viewer.threeLayer);

    this.lyr = heatmap;
  }

  /**
   * 更新热力图的样式。
   * @param {string} key - 要更新的样式属性名称。
   * @param {any} value - 要更新的样式属性值。
   */
  updateFtSymbol(key, value) {
    switch (key) {
      case 'maxZoom':
      case 'minZoom':
        this.lyr.setOption(key, value);
        break;
      case 'heatmapradius':
        this.lyr.setOption(key, value);
        break;
      case 'heatmapgradient':
        this.lyr.setOption(key, value);
        break;
      case 'altitude':
        this.lyr.setOption(key, value);
        break;

      case 'heatmapblur':
        this.lyr.setOption(key, value);
        break;
      case 'heatmapvaluefield':
        this.resetHeatmap(value);
        break;
      case 'heatmapopacity':
        this.lyr.setOption('opacity', value);
        break;
      // 更新整个热力图
      case 'ftMarkerType':
        this.resetHeatmap(value);
        break;
      case 'gridPattern':
        this.lyr.setOption(key, value);
        break;
      case 'colHeight':
        this.lyr.setOption(key, value);
        break;
      case 'gridSize':
        this.lyr.setOption(key, value);
        break;
      default:
        break;
    }
  }

  /**
   * 切换热力图的显示状态。
   * @param {boolean} isBool - `true` 表示显示热力图，`false` 表示隐藏热力图。
   */
  toggle(isBool) {
    this.lyr[isBool ? 'show' : 'hide']();
  }

  /**
   * 销毁热力图层并清理相关资源。
   */
  destroy() {
    this.lyr.remove();
    this.viewer.threeLayer.removeMesh([this.lyr]);
  }

  setResUrl(url) {
    return this.viewer.baseUrl ? this.viewer.baseUrl + url : setMinioUrl(url, this.viewer.baseUrl);
  }
}

export default FtHeatmap;
