/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-10-17 16:08:43
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-10-17 17:29:04
 * @FilePath: \funcity-ide\src\class\LayerManager\LayerLoader.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
/* eslint-disable no-return-await */
/* eslint-disable class-methods-use-this */
import { generateRandom } from '@/utils/util';
import { MaptalksMvtTypes } from '@/map/data/config';
import { generateInitStyle } from '../../../map/utils';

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
      crs: undefined,
      url: undefined,
      layer: undefined,
      style: undefined,
      tileMatrixSetID: 'w',
      format: 'tiles',
      token: undefined
    }
  ) {
    const { url: baseURL } = data;
    console.log('baseURL', baseURL);
    if (!baseURL) return undefined;
    const name = `wmts_${generateRandom().slice(0, 5)}`;
    if (baseURL.includes('tianditu')) {
      const resultURL = `${baseURL}&request=GetCapabilities&service=wmts`;
      const token = data.token || baseURL.slice(baseURL.indexOf('tk='));
      if (!token) return new Error('没有获取到token');
      maptalks.SpatialReference.loadWMTS(resultURL, (err, conf) => {
        if (err) {
          throw new Error(err);
        }
        const params = conf[0];
        params.urlTemplate += `&${token}`;
        const layer = new maptalks.TileLayer(name, params);
        this.layerManager.add(layer);
      });
    } else {
      const resultURL = `${
        baseURL.includes('http') ? '' : 'http:'
      }${baseURL}?service=WMTS&tilematrix={z}&tilerow={x}&tilecol={y}&tilematrixset=${
        data.tileMatrixSetID
      }&format=tiles&layer=img&style=${data.style || 'default'}&tk=${data.token || ''}`;
      const layer = new maptalks.TileLayer(name, {
        urlTemplate: resultURL,
        errorUrl: `${window.location.origin}/images/error.svg`
      });
      setTimeout(() => {
        this.layerManager.add(layer);
      });
    }
    // BUG 传出layer本身是undefined；
    return name;
  }

  loadGeoJson(
    url,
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
    const _name = name || `geojson_${generateRandom().slice(0, 5)}`;
    const layer = new maptalks.GeoJSONVectorTileLayer(_name, {
      data: url
    });
    layer.setStyle(
      styles.custom || [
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
    );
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
    const _name = `vt_${generateRandom().slice(0, 5)}`;
    // 处理参数--
    let style = {};
    const keys = checkData.map((v) => MaptalksMvtTypes[v]);
    style = generateInitStyle(keys);

    if (!urlTemplate) return new Error('请输入矢量切片地址');
    const layer = new maptalks.VectorTileLayer(_name, {
      urlTemplate,
      spatialReference: spatialReference || 'preset-vt-3857',
      style: style ? { style } : {}
    });

    this.layerManager.add(layer);
    return layer;
  }
}
