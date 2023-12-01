/*
 * @Author: 苏东鹏
 * @Date: 2023-11-30 17:42:13
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-12-01 11:39:35
 * @Description:
 */
/* eslint-disable no-param-reassign */
/* eslint-disable sonarjs/no-identical-functions */

import { setMinioUrl } from '@/config';
import GeoPolygon from '../entity/GeoPolygon';

const { maptalks } = window;

class GeoPolygonLayer {
  constructor(map) {
    this.map = map;
    this.controler = undefined;
  }

  async initLayerByConfig(config) {
    this.configs = config;
    const { data, url, name, rightSideOptions } = config;
    // 获取数据
    let geojson = null;
    if (data) {
      geojson = data;
    } else {
      geojson = await fetch(setMinioUrl(url)).then((json) => json.json());
    }

    const layer = new maptalks.GeoJSONVectorTileLayer(name, {
      data: geojson,
      minZoom: rightSideOptions.minZoom,
      maxZoom: rightSideOptions.maxZoom,
      features: true
    });

    const style = [
      {
        filter: true,
        renderPlugin: {
          dataConfig: {
            type: 'fill'
          },
          type: 'fill'
        },
        symbol: {
          polygonFill: '#577570'
        }
      }
    ];
    if (style) layer.setStyle({ style });

    this.controler = new GeoPolygon(layer);
    console.log('geoPolygonControl', this.controler);
    return layer;
  }

  update(id, key, val) {
    const curLayer = this.resource[id];
    curLayer.updateLineSymbol(key, val);
  }

  remove(id) {
    this.resource[id].destroy();
    delete this.resource[id];
  }
}

export default GeoPolygonLayer;
