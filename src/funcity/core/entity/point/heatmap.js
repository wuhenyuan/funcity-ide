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
import { HeatLayer } from 'maptalks.heatmap';
import { setMinioUrl } from '../../../config';

export default class FtHeatmap {
  constructor(viewer, geojson, options, eventBus) {
    this.viewer = viewer;
    this.geojson = geojson;
    this.extent = turf.bbox(geojson);
    this.map = viewer.map;
    this.eventBus = eventBus;
    this.lyr = this.create(options.config, options.options);
    this.getExtent = () => {
      return new maptalks.Extent(...this.extent);
    };
  }

  // PointLayer实现
  create(config, options) {
    console.log(options);
    const { rightSideOptions } = config;
    const style = rightSideOptions.heatmapStyle;
    const points = this.geojson.features.map((fea) => {
      const value = fea.properties[style.valuefield] ? fea.properties[style.valuefield] : 1;
      return [fea.geometry.coordinates[0], fea.geometry.coordinates[1], value];
    });
    return new HeatLayer(config.id, points, {
      heatValueScale: 1,
      forceRenderOnRotating: true,
      forceRenderOnMoving: true,
      forceRenderOnZooming: true,
      gradient: style.colors1
        ? style.colors1
        : { 0.4: 'blue', 0.6: 'cyan', 0.7: 'lime', 0.8: 'yellow', 1.0: 'red' },
      visible: config.enable,

      radius: style.radius ? style.radius : 15,
      blur: style.blur ? style.blur : 20,
      opacity: style.opacity ? style.opacity : 0.5
    }).addTo(this.map);
  }

  resetHeatmap(rigthopt) {
    const style = rigthopt.rightSideOptions.heatmapStyle;
    const points = this.geojson.features.map((fea) => {
      const value = fea.properties[style.valuefield] ? fea.properties[style.valuefield] : 1;
      return [fea.geometry.coordinates[0], fea.geometry.coordinates[1], value];
    });
    this.lyr.setData(points);
    this.lyr.config({
      gradient: style.colors1
        ? style.colors1
        : { 0.4: 'blue', 0.6: 'cyan', 0.7: 'lime', 0.8: 'yellow', 1.0: 'red' },
      radius: style.radius ? style.radius : 15,
      blur: style.blur ? style.blur : 20
    });
    this.lyr.setOpacity(style.opacity);
  }

  // 更新heatmap的样式
  updateFtSymbol(key, value) {
    switch (key) {
      case 'maxZoom':
      case 'minZoom':
        this.lyr.setOptions({ [key]: value });
        break;
      case 'heatmapradius':
        this.lyr.config({
          radius: value
        });
        break;
      case 'heatmapgradient':
        this.lyr.config({
          gradient: value
        });
        break;
      case 'heatmapblur':
        this.lyr.config({
          blur: value
        });
        break;
      case 'heatmapvaluefield':
        this.resetHeatmap(value);
        break;
      case 'heatmapopacity':
        this.lyr.setOpacity(value);
        break;
      // 更新整个热力图
      case 'ftMarkerType':
        this.resetHeatmap(value);
        break;

      default:
        break;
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
