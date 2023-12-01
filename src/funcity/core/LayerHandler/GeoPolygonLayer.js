/*
 * @Author: 苏东鹏
 * @Date: 2023-11-30 17:42:13
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-12-01 17:18:47
 * @Description:GeoPolygon 集合
 */
/* eslint-disable no-param-reassign */
/* eslint-disable sonarjs/no-identical-functions */

import { setMinioUrl } from '@/config';
import renderPlugins from '../../config/renderPlugins';
import GeoPolygon from '../entity/GeoPolygon';

const { maptalks } = window;

class GeoPolygonLayer {
  constructor(map) {
    this.map = map;
    this.entities = new Map();
  }

  async initLayerByConfig(config) {
    console.log('config', config);
    this.configs = config;
    const { data, url, name, rightSideOptions, renderType } = config;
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
    const style = [];

    // 区域面 || 建筑效果 || 水体效果
    // const handleStyle = {
    //   区域面: () => {},
    //   建筑效果: () => {},
    //   水体效果: () => {}
    // };

    const testStyle = [];
    Object.keys(rightSideOptions.style).forEach((key) => {
      const _data = rightSideOptions.style[key];
      const cache = {
        filter: true,
        renderPlugin: {
          dataConfig: {
            type: 'fill'
          },
          type: 'fill'
        },
        symbol: Object.assign(_data.config, { visible: _data.enable })
      };
      if (key === 'fillEffect') {
        cache.renderPlugin = renderPlugins.polygon.fill;
      }
      if (key === 'outline') {
        cache.renderPlugin = renderPlugins.line.line;
      }
      if (['window', 'ssr', 'aoEffect'].includes(key)) {
        cache.renderPlugin = renderPlugins.polygon.lit;
      }
      testStyle.push(cache);
    });

    console.log('testStyle', testStyle);
    if (style) layer.setStyle({ style: testStyle });
    this.entities.set(name, new GeoPolygon(layer, renderType));
    return layer;
  }

  update(id, key, val) {
    console.log('id, key, val', id, key, val);
    return this;
  }

  remove(id) {
    this.resource[id].destroy();
    delete this.resource[id];
  }
}

export default GeoPolygonLayer;
