/* eslint-disable no-new */
/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-11-28 14:36:33
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-02-02 10:06:59
 * @FilePath: \funcity-ide\src\funcity\core\LayerHandler\index.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import DataGenerator from '@/funcity/utils/DataGenerator';
import GeoLineLayer from '../vtLayer/geoLineLayer';
import GeoPolygonLayer from '../vtLayer/GeoPolygonLayer';
import GeoPointLayer from '../vtLayer/geoPointLayer';
import FTTileLayer from '../tileLayer/tileLayer';
import FTWmsTileLayer from '../tileLayer/wmsTileLayer';
import TerrainLayer from './TerrainLayer';

export default class LayerHandler {
  constructor(viewer) {
    this.viewer = viewer;
    this.map = viewer.map;
    this.labor = {
      tilelayers: []
    };
    this.initLabor();
    this.terrainLayer = new TerrainLayer(this.map.getLayer('group'));
  }

  // 初始化图层
  initLayers(layers = []) {
    if (!Array.isArray(layers)) return;
    const lyrs = this.formatLayerData(layers);
    console.log(lyrs);
    lyrs.forEach((layer) => {
      this.loadLayerByType(layer);
    });
  }

  formatLayerData(layers) {
    let data = [];
    layers.forEach((lyr) => {
      if (lyr.dataType === 'custom') {
        data = [...data, ...lyr.layers.map((v) => JSON.parse(v))];
      } else if (lyr.dataType === 'system') {
        lyr.layers.forEach((city) => {
          city.layers.forEach((v, i) => {
            if (v.minioUrl === null) return;
            if (!(i === 11 || i === 8 || i === 9 || i === 0 || i === 1 || i === 4)) return;
            const styleParams = LayerHandler.getDefaultParams(v);
            const param = {
              ...styleParams,
              fileName: v.name,
              name: v.name,
              url:
                styleParams.dataType === 'polygon'
                  ? `version-test/${v.minioUrl}`
                  : `${this.viewer.baseUrl}version-test/${v.minioUrl}`,
              fileType: 'geojson',
              id: v.id
            };
            data.push(param);
          });
        });
      }
    });
    console.log(data);
    return data;
  }

  static getDefaultParams(lyr) {
    const polygonTypes = ['建筑', '绿地', '水系', '区划'];
    const lineTypes = [
      '地铁',
      '铁路',
      '一级道路',
      '人行道',
      '高速公路',
      '国道',
      '其他道路',
      '省道',
      '县道'
    ];
    let dataType = '';
    if (polygonTypes.includes(lyr.name)) {
      dataType = 'polygon';
    } else if (lineTypes.includes(lyr.name)) {
      dataType = 'line';
    }
    if (!dataType) return null;
    const formSet = {
      type: 'geojson',
      name: '线数据',
      enable: true,
      dataType
    };
    formSet.rightSideOptions = DataGenerator.genGeojsonOptionsByDataType(dataType);
    return formSet;
  }

  // 根据不同图层初始化
  loadLayerByType(config) {
    switch (config.type) {
      case 'geojson':
        this.loadGeojson(config, { isinit: true });
        break;
      case 'TileLayer':
        this.loadTiles(config);
        break;
      case '矢量切片':
        break;
      case '地形服务':
        break;
      default:
        break;
    }
  }

  // 加载geojson数据
  loadGeojson(data, options) {
    if (data.dataType === 'line') {
      this.labor.geoLineLabor.initLayerByConfig(data, { isinit: options.isinit });
    } else if (data.dataType === 'point') {
      this.labor.geoPointLabor.initLayerByConfig(data, { isinit: options.isinit });
    }
    if (data.dataType === 'polygon') {
      this.labor.geoPolygonLabor.initLayerByConfig(data, { isinit: options.isinit });
    }
  }

  // 加载tiles数据
  loadTiles(data) {
    switch (data.layerType) {
      case 'wmts':
        this.labor.tilelayers.push(new FTTileLayer(this.viewer, data));
        break;
      case 'wms':
        this.labor.tilelayers.push(new FTWmsTileLayer(this.viewer, data));

        break;
      default:
        break;
    }
  }

  // 加载地形服务
  loadTerrain(data) {
    this.terrainLayer.initTerrain(data);
  }

  // labor是不同图层的主管集合，有需要可以加
  initLabor() {
    const threeLayer = this.map.getLayer('group').getLayer('threeLayer');
    this.labor.geoPolygonLabor = new GeoPolygonLayer(this.viewer);
    this.labor.geoLineLabor = new GeoLineLayer(this.viewer, threeLayer);
    this.labor.geoPointLabor = new GeoPointLayer(this.viewer);
  }

  // 根据数据类型获取主管labor
  getLaborByType(lyr) {
    let labor = null;
    if (lyr.type === 'geojson' && lyr.dataType === 'line') {
      labor = this.labor.geoLineLabor;
    }
    if (lyr.type === 'geojson' && lyr.dataType === 'polygon') {
      labor = this.labor.geoPolygonLabor;
    }
    if (lyr.type === 'geojson' && lyr.dataType === 'point') {
      labor = this.labor.geoPointLabor;
    }
    return labor;
  }

  getTileByOpt(layer) {
    return this.labor.tilelayers.filter((lyr) => {
      return lyr.options.id === layer.id;
    })[0];
  }

  // 跳转到图层范围
  fitExtentToLayer(layer) {
    if (!layer) return;
    switch (layer.type) {
      case 'geojson':
        this.getLaborByType(layer).fitExtent(layer);
        break;
      case '瓦片图层':
        break;
      case '矢量切片':
        break;
      case '地形服务':
        break;
      default:
        break;
    }
  }

  // 控制图层显示隐藏
  toggleLayer(layer, isBool) {
    console.log(layer);
    if (!layer) return;
    switch (layer.type) {
      case 'geojson':
        this.getLaborByType(layer).toggle(layer.id, isBool);
        break;
      case 'TileLayer':
        this.getTileByOpt(layer).switchVisible(isBool);
        break;
      case '矢量切片':
        break;
      case '地形服务':
        this.terrainLayer.toggle(isBool);
        break;
      default:
        break;
    }
  }

  // 删除图层
  remove(lyr) {
    console.log(lyr);
    switch (lyr.type) {
      case 'geojson':
        this.getLaborByType(lyr).remove(lyr.id);
        break;
      case 'TileLayer':
        this.getTileByOpt(lyr).remove();
        this.labor.tilelayers.splice(
          this.labor.tilelayers.findIndex((v) => v.options.id === lyr.id),
          1
        );
        break;
      default:
        break;
    }
  }
}
