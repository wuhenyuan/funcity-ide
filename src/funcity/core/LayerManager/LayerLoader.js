/*
 * @Author: 苏东鹏
 * @Date: 2023-10-17 17:24:17
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2023-10-30 14:22:06
 * @Description: 图层加载器 耦合关联LayerManager
 */

/* eslint-disable no-return-await */
/* eslint-disable class-methods-use-this */
import Tools from '../../utils/Tools';
import { MaptalksMvtTypes } from '../../config';

const { maptalks } = window;
export default class LayerLoader {
  constructor(map, layerManager) {
    if (!map) {
      return new Error('map未初始化');
    }
    if (!layerManager) {
      return new Error('图层管理器未初始化');
    }
    this.map = map;
    this.layerManager = layerManager;
    return this;
  }

  // 示例参数
  // https://t0.tianditu.gov.cn/img_w/wmts?
  // service=WMTS&version=1.0.0&request=GetTile&tilematrix={z}&layer=img&style=default&tilerow={x}&tilecol={y}&tilematrixset=w&format=tiles&tk=bcc62222fc634ec736589c483de933e6

  loadWMTS(
    data = {
      type: 'wmts',
      crs: 'EPSG:4326',
      url: undefined,
      layer: '',
      style: 'default',
      tileMatrixSetID: '',
      format: 'image/png',
      token: undefined
    }
  ) {
    const { url: baseURL } = data;
    console.log('baseURL', baseURL);
    if (!baseURL) return undefined;
    const name = `wmts_${Tools.generateRandom().slice(0, 5)}`;
    const layer = new maptalks.TileLayer(name, { urlTemplate: '' });
    if (baseURL.includes('tianditu')) {
      const token = data.token || baseURL.slice(baseURL.indexOf('tk='));
      if (!token) return new Error('没有获取到token');
      const resultURL = `${baseURL}&request=GetCapabilities&service=wmts`;
      maptalks.SpatialReference.loadWMTS(resultURL, (err, conf) => {
        if (err) {
          throw new Error(err);
        }
        const params = conf[0];
        params.urlTemplate += `&${token}`;
        layer.clear();
        layer.setOptions(params);
        layer.forceReload();
        this.layerManager.add(layer);
      });
    } else {
      const querys = {
        SERVICE: data.type, // 指定服务类型，对于WMTS，该值应为"WMTS"。
        REQUEST: 'GetTile', // 指定请求类型，常见的值包括"GetCapabilities"（获取服务能力文档）、"GetTile"（获取地图切片）和"GetFeatureInfo"（获取切片信息）。
        VERSION: '1.0.0', // 指定WMTS版本号，例如"1.0.0"或"1.3.0"。
        LAYER: data.layer, // 指定地图图层的名称或标识符。
        STYLE: 'default', // 指定地图图层的样式。
        TILEMATRIXSET: data.tileMatrixSetID || '', // 指定瓦片矩阵集的名称或标识符。
        TILEMATRIX: '{z}', // 指定所请求地图切片的瓦片矩阵级别。
        TILEROW: '{x}', // 指定所请求地图切片的瓦片行号。
        TILECOL: '{y}', // 指定所请求地图切片的瓦片列号。
        FORMAT: data.format, // 指定所请求地图切片的图像格式，例如"image/png"或"image/jpeg"。
        WIDTH: '256', // 指定所请求地图切片的宽度（以像素为单位）。
        HEIGHT: '256', // 指定所请求地图切片的高度（以像素为单位）。
        CRS: data.crs, // 指定地图切片的坐标参考系统。
        TK: data.token || ''
      };
      const connected = Object.entries(querys)
        .map(([key, value]) => `${key}=${value}`)
        .join('&');
      const patrol = baseURL.includes('http') ? '' : 'http:';
      const resultURL = `${patrol + baseURL}?${connected}`;
      console.log('resultURL', resultURL);
      layer.clear();
      layer.setOptions({
        urlTemplate: resultURL,
        errorUrl: `${window.location.origin}/images/error.svg`
      });
      layer.forceReload();
      this.layerManager.add(layer);
      layer.forceReload();
    }
    // 传出layer本身
    return layer;
  }

  loadGeoJson(
    dataOrUrl,
    name,
    styles = {
      custom: undefined,
      point: {
        markerType: 'ellipse',
        markerFill: '#1bbc9b',
        markerHeight: 21,
        markerWidth: 21
      },
      line: {
        lineColor: '#E2E2E2',
        lineOpacity: 1,
        lineWidth: 2
      },
      polygon: {
        polygonFill: '#577570'
      }
    }
  ) {
    const _name = name || `geojson_${Tools.generateRandom().slice(0, 5)}`;
    const layer = new maptalks.GeoJSONVectorTileLayer(_name, {
      data: dataOrUrl
    });
    layer.setStyle({
      style: styles.custom || [
        // 点
        {
          filter: true,
          renderPlugin: {
            dataConfig: {
              type: 'point'
            },
            sceneConfig: {
              collision: true,
              fading: false,
              depthFunc: 'always'
            },
            type: 'icon'
          },
          symbol: styles.point
        },
        // 线
        {
          filter: true,
          renderPlugin: {
            dataConfig: {
              type: 'line'
            },
            sceneConfig: {},
            type: 'line'
          },
          symbol: styles.line
        },
        // 面
        {
          filter: true,
          renderPlugin: {
            dataConfig: {
              type: 'fill'
            },
            type: 'fill'
          },
          symbol: styles.polygon
        }
      ]
    });
    this.layerManager.add(layer);
    return layer;
  }

  fetchGeoJson(url, handle) {
    return fetch(url)
      .then((res) => res.json())
      .then((result) => {
        return maptalks.GeoJSON.toGeometry(result, (geometry) => {
          // TODO 针对单个图形进行处理
          if (handle) handle(geometry);
          console.log('geometry', geometry);
        });
      });
  }

  /**
   * @description 根据矢量切片服务创建vtLayer
   */
  loadVectorTileLayer(opts) {
    const { urlTemplate, spatialReference, checkData } = opts;
    const _name = `vt_${Tools.generateRandom().slice(0, 5)}`;
    // 处理参数--
    let style = {};
    const keys = checkData.map((v) => MaptalksMvtTypes[v]);
    style = Tools.generateInitStyle(keys);

    if (!urlTemplate) return new Error('请输入矢量切片地址');
    const layer = new maptalks.VectorTileLayer(_name, {
      urlTemplate,
      spatialReference: spatialReference || 'preset-vt-3857',
      style: style ? { style } : {}
    });

    this.layerManager.add(layer);
    window.vtLayer = layer;
    return layer;
  }
}
