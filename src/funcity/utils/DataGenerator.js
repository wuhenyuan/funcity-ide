/*
 * @Author: Su
 * @Date: 2023-11-24 14:23:35
 * @LastEditTime: 2024-10-11 15:04:17
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @Description:
 * @FilePath: \funcity-ide\src\funcity\utils\DataGenerator.js
 */

import { cloneDeep } from 'lodash';
import { GeoJSONUtil } from 'maptalks.three';
import {
  ArcTilesDefault,
  BimDefault,
  effectPlane,
  flylineConfig,
  GaussianSplatsDefault,
  Geo3DTilesDefault,
  LineGeojsonRightOptions,
  PointCloudDefault,
  PointGeojsonRightOptions,
  PolygonGeojsonRightOptions,
  RainConfig,
  riseNodeConfig,
  SnowConfig,
  TerrainDefault,
  Tiledefault,
  WeatherConfig,
  WmsTilesDefault,
  ParticleEmitterConfig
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
    let defaultData;
    switch (data.type) {
      case 'wmts':
        defaultData = cloneDeep(Tiledefault);
        defaultData.layerType = data.type;
        defaultData.rightSideOptions.zIndex = data.zIndex;
        defaultData.rightSideOptions.url = data.url;
        defaultData.rightSideOptions.layerName = data.layer;
        defaultData.rightSideOptions.layerFormat = data.format;
        defaultData.rightSideOptions.crs = data.crs;
        defaultData.rightSideOptions.token = data.token;
        break;
      case 'wms':
        defaultData = cloneDeep(WmsTilesDefault);
        defaultData.layerType = data.type;
        defaultData.rightSideOptions.zIndex = data.zIndex;
        defaultData.rightSideOptions.urlTemplate = data.urlTemplate;
        defaultData.rightSideOptions.layers = data.layers;
        defaultData.rightSideOptions.format = data.format;
        defaultData.rightSideOptions.crs = data.crs;
        defaultData.rightSideOptions.style = data.style;
        defaultData.rightSideOptions.version = data.version;
        defaultData.rightSideOptions.transparent = data.transparent;
        break;
      case 'arcgis':
        defaultData = cloneDeep(ArcTilesDefault);
        defaultData.rightSideOptions.zIndex = data.zIndex;
        defaultData.layerType = data.type;
        defaultData.rightSideOptions.urlTemplate = data.url;
        break;
      default:
        break;
    }
    return defaultData;
  }

  // 静态方法 generate3DTilesDefault，用于生成默认的 3D 瓦片数据结构
  // 并根据传入的数据进行修改
  static generate3DTilesDefault(data) {
    // 使用 cloneDeep 对 Geo3DTilesDefault 对象进行深拷贝，确保生成的数据不会
    // 改变原始的 Geo3DTilesDefault 对象。深拷贝可以确保对对象中嵌套的数据结构进行独立复制。
    const defaultData = cloneDeep(Geo3DTilesDefault);

    // 将传入的 data 对象中的 url 属性赋值给深拷贝后的 defaultData 对象的 rightSideOptions.url
    // 这样可以保留其他默认的配置选项，只修改 URL。
    defaultData.rightSideOptions.url = data.url;

    // 返回修改后的 defaultData 对象，包含了新的 URL
    return defaultData;
  }

  // 00点云
  static generatePointCloudDefault(data) {
    const defaultData = cloneDeep(PointCloudDefault);
    defaultData.rightSideOptions.url = data.url;
    return defaultData;
  }

  static generateTerrainDefault(data) {
    const defaultData = cloneDeep(TerrainDefault);
    defaultData.rightSideOptions.url = data.url;
    defaultData.rightSideOptions.token = data.token;
    return defaultData;
  }

  static generateBimDefault(data) {
    const defaultData = cloneDeep(BimDefault);
    defaultData.rightSideOptions.url = data.url;
    return defaultData;
  }

  static generateGaussianDefault(data) {
    const defaultData = cloneDeep(GaussianSplatsDefault);
    defaultData.rightSideOptions.url = data.url;
    return defaultData;
  }

  static generateRainDefault() {
    const defaultData = cloneDeep(WeatherConfig);
    defaultData.rightSideOptions = cloneDeep(RainConfig);
    const { x, y } = window.viewer.map.getCenter();
    defaultData.rightSideOptions.position = [x, y, RainConfig.position[2]];
    return defaultData;
  }

  static generateSnowDefault() {
    const defaultData = cloneDeep(WeatherConfig);
    defaultData.dataType = 'snow';
    defaultData.name = '雪';
    defaultData.rightSideOptions = cloneDeep(SnowConfig);
    const { x, y } = window.viewer.map.getCenter();
    defaultData.rightSideOptions.position = [x, y, SnowConfig.position[2]];
    return defaultData;
  }

  static generateRiseNodeDefault() {
    const defaultData = cloneDeep(riseNodeConfig);
    const { x, y } = window.viewer.map.getCenter();
    defaultData.rightSideOptions.center.x = x;
    defaultData.rightSideOptions.center.y = y;
    return defaultData;
  }

  static generateFlyLineDefault() {
    const defaultData = cloneDeep(flylineConfig);
    const { x, y } = window.viewer.map.getCenter();
    defaultData.rightSideOptions.center.x = x;
    defaultData.rightSideOptions.center.y = y;
    return defaultData;
  }

  static generateSpaceEffectsDefault() {
    const defaultData = cloneDeep(effectPlane);
    const { x, y } = window.viewer.map.getCenter();
    defaultData.rightSideOptions.center.x = x;
    defaultData.rightSideOptions.center.y = y;
    return defaultData;
  }

  static generateParticleEmitterDefault() {
    const defaultData = cloneDeep(ParticleEmitterConfig);
    const { x, y } = window.viewer.map.getCenter();
    const z = defaultData.rightSideOptions.particlePosition[2];
    defaultData.rightSideOptions.particlePosition = [x, y, z];
    return defaultData;
  }
}
