/* eslint-disable no-new */
/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-11-28 14:36:33
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-01-05 17:21:38
 * @FilePath: \funcity-ide\src\funcity\core\LayerHandler\index.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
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
    layers.forEach((layer) => {
      this.loadLayerByType(layer);
    });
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
        break;
      default:
        break;
    }
  }
}
