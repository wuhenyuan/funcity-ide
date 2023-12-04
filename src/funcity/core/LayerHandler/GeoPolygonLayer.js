/* eslint-disable class-methods-use-this */
/*
 * @Author: 苏东鹏
 * @Date: 2023-11-30 17:42:13
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-12-04 16:21:28
 * @Description:GeoPolygon 集合
 */
/* eslint-disable no-param-reassign */
/* eslint-disable sonarjs/no-identical-functions */

import { setMinioUrl } from '@/config';
import renderPlugins from '../../config/renderPlugins';
import Tools from '../../utils/Tools';
import GeoPolygon from '../entity/polygon/GeoPolygon';

const { maptalks } = window;

class GeoPolygonLayer {
  constructor(map) {
    this.map = map;
    this.entities = new Map();
  }

  handleOptionStyle(rightSideOptions) {
    const result = new Map();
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
      if (rightSideOptions.renderType === '区域面') {
        cache.renderPlugin.dataConfig.top = _data.enable;
        cache.renderPlugin.dataConfig.side = false;
      }
      if (key === 'topPolygon') {
        cache.renderPlugin = Tools.copy(renderPlugins.polygon.lit);
      }
      if (key === 'sidePolygon') {
        cache.renderPlugin = Tools.copy(renderPlugins.polygon.lit);
      }
      if (key === 'outline') {
        cache.renderPlugin = Tools.copy(renderPlugins.line.line);
      }
      if (['ssr', 'aoEffect'].includes(key)) {
        cache.renderPlugin = Tools.copy(renderPlugins.polygon.lit);
      }
      if (key === 'water') {
        cache.renderPlugin = Tools.copy(renderPlugins.polygon.water);
      }
      result.set(key, cache);
    });
    return result;
  }

  async initLayerByConfig(config) {
    console.log('config', config);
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
    const styleMap = this.handleOptionStyle(rightSideOptions);
    console.log('testStyle', styleMap);

    if (styleMap) layer.setStyle({ style: [...styleMap.values()] });
    const entity = new GeoPolygon(layer, rightSideOptions.renderType, styleMap);
    entity.switchRenderType(rightSideOptions.renderType);
    this.entities.set(name, entity);
    return layer;
  }

  switchLayerType(entityId, renderType) {
    const entity = this.entities.get(entityId);
    if (renderType) entity.renderType = renderType;
  }

  fitExtent() {
    // handle
    console.log('fit');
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
