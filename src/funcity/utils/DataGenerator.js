/*
 * @Author: Su
 * @Date: 2023-11-24 14:23:35
 * @LastEditTime: 2024-03-26 10:52:47
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\funcity\utils\DataGenerator.js
 */

import { cloneDeep } from 'lodash';
import { GeoJSONUtil } from 'maptalks.three';
import {
  Geo3DTilesDefault,
  LineGeojsonRightOptions,
  PointGeojsonRightOptions,
  PolygonGeojsonRightOptions,
  Tiledefault
} from '../config/default';

export default class DataGenerator {
  static generateGeojson(data) {
    const feature = typeof data === 'object' ? data.features[0] : JSON.parse(data).features[0];
    const dataType = DataGenerator.getGeojsonType(feature);
    const formSet = {
      type: 'geojson',
      name: '线数据',
      enable: true,
      dataType
    };
    formSet.rightSideOptions = DataGenerator.genGeojsonOptionsByDataType(dataType);
    return formSet;
  }

  static genGeojsonOptionsByDataType(dataType) {
    if (dataType === 'line') return LineGeojsonRightOptions;
    if (dataType === 'point') return PointGeojsonRightOptions;
    if (dataType === 'polygon') return PolygonGeojsonRightOptions;
    return [];
  }

  static getGeojsonType(feature) {
    if (GeoJSONUtil.isGeoJSONPoint(feature)) return 'point';
    if (GeoJSONUtil.isGeoJSONLine(feature)) return 'line';
    if (GeoJSONUtil.isGeoJSONPolygon(feature)) return 'polygon';
    return '';
  }

  static getPointStyleByType(type) {
    let config = {};
    // 矢量
    if (type === 0) {
      config = {
        // 图形
        markerType: null, // ellipse, cross, x, diamond, bar, square, triangle, pin, pie, rectangle
        // 填充
        markerFill: [0.53, 0.77, 0.94, 1],
        // 宽度
        markerWidth: 20,
        // 高度
        markerHeight: 20,
        // 描边宽度
        markerLineWidth: 1,
        // 描边
        markerLineColor: [0.2, 0.29, 0.39, 1],
        // 泛光
        markerBloom: false,
        // 随视图缩放
        fitView: false,
        // 总是在最前面
        bringToTop: false
      };
    }
    // 图片
    if (type === 1) {
      config = {
        // 填充
        markerFile: '',
        // 宽度
        markerWidth: 20,
        // 高度
        markerHeight: 20,
        // 颜色叠加
        markerFill: [0.53, 0.77, 0.94, 1],
        // 泛光
        markerBloom: false,
        // 随视图缩放
        fitView: false,
        // 总是在最前面
        bringToTop: false
      };
    }
    return config;
  }

  static generateTileDefault(data) {
    const defaultdata = cloneDeep(Tiledefault);
    defaultdata.layerType = data.type;
    defaultdata.rightSideOptions.url = data.url;
    defaultdata.rightSideOptions.layerName = data.layer;
    defaultdata.rightSideOptions.layerFormat = data.format;
    defaultdata.rightSideOptions.crs = data.crs;
    defaultdata.rightSideOptions.token = data.token;
    return defaultdata;
  }

  static generate3DTilesDefault(data) {
    const defaultdata = cloneDeep(Geo3DTilesDefault);
    defaultdata.rightSideOptions.url = data.url;
    return defaultdata;
  }
}
