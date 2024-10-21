/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-11-07 16:07:10
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-09-09 17:29:04
 * @FilePath: \funcity-ide\src\funcity\core\vtLayer\geoPointLayer.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */

import * as maptalks from 'maptalks';
import { PointLayer } from '@maptalks/gl-layers';
import ModelPoint from '../entity/point/ModelPoint';
import { setMinioUrl } from '../../config';
import NormalPoint from '../entity/point/NormalPoint';
import ClusterPoint from '../entity/point/ClusterPoint';
import UIPoint from '../entity/point/UIPoint';
import FtHeatmap from '../entity/point/heatmap';
import Heatmap3D from '../entity/point/Heatmap3D';
import SparkPoint from '../entity/point/SparkPoint';
// import { get } from '../../utils/axios';
import GeoJsonDecryptor from '../../utils/GeoJsonDecryptor';

class GeoPointLayer {
  constructor(viewer) {
    this.viewer = viewer;
    this.eventBus = viewer.layerClickHandle;
    this.map = viewer.map;
    this.resource = {};
  }

  /**
   * @description 初始化PointLayer，marker的方式
   */
  static createDefaultLayer(map) {
    const data = {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [120.1862434, 30.31784858, 100]
          },
          properties: {}
        },
        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [120.194314, 30.34644838, 100]
          },
          properties: {}
        },
        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [120.1911453, 30.33728535, 100]
          },
          properties: {}
        },
        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [120.1924787, 30.32657846, 300]
          },
          properties: {}
        },
        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [120.1723801, 30.27646996, 300]
          },
          properties: {}
        }
      ]
    };
    for (let i = 0; i < 5000; i += 1) {
      data.features.push({
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: [120.1723801 + Math.random(), 30.27646996 + Math.random(), 300]
        },
        properties: {}
      });
    }
    const layer = new PointLayer('point');

    layer.setStyle([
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
        symbol: {
          markerBloom: true,
          markerType: 'ellipse',
          markerFill: '#1bbc9b',
          markerHeight: 21,
          markerWidth: 21
        }
      }
    ]);
    layer.config({ altitude: 200 });
    maptalks.GeoJSON.toGeometry(data).forEach((marker) => {
      marker
        .on('mouseenter', (e) => {
          const { target } = e;
          target.updateSymbol({
            markerHeight: target._sizeSymbol.markerHeight * 1.5,
            markerWidth: target._sizeSymbol.markerWidth * 1.5
          });
        })
        .on('mouseout', (e) => {
          const { target } = e;
          target.updateSymbol({
            markerHeight: target._sizeSymbol.markerHeight / 1.5,
            markerWidth: target._sizeSymbol.markerWidth / 1.5
          });
          // 单体自己有symbol，则显示自己的symbol，否则则显示图层style的symbol，所以需要删除；
          delete target._symbol;
          console.log(target);
        });
      marker.addTo(layer);
    });
    layer.on('renderercreate', () => {
      map.fitExtent(layer.getExtent());
    });
    layer.addTo(map.getLayer('group'));
    return layer;
  }

  async initLayerByConfig(config, options = {}) {
    this.configs = config;
    const { data, url } = config;
    // 获取数据
    let geojson = null;
    if (data) {
      geojson = data;
    } else {
      // geojson = await get(setMinioUrl(url, this.viewer.baseUrl));
      const decryptor = new GeoJsonDecryptor();
      try {
        // 使用 await 等待 loadFile 方法完成;
        // geojson = await decryptor.loadFile(setMinioUrl(url, this.viewer.baseUrl));
        const { decrypte, decryptTime } = await decryptor.loadFile(
          setMinioUrl(url, this.viewer.baseUrl)
        );
        geojson = decrypte;
        window.totalDecryptTime += decryptTime;
      } catch (error) {
        console.error('处理文件时发生错误:', error);
        // 可以选择处理错误的情况，例如设置 geojson 为一个默认值
        geojson = {};
      }
    }
    this.createPoint(geojson, config, options);
  }

  fitExtent(layer) {
    if (!(this.map && this.map.getLayer('group'))) return;
    const layer3d = this.resource[layer.id];
    if (!layer3d) {
      return;
    }
    if (layer3d.getExtent) {
      this.map.fitExtent(this.resource[layer.id].getExtent());
    } else if (layer3d.fitExtent) {
      layer3d.fitExtent();
    }
  }

  createPoint(geojson, config, options) {
    const { renderType } = config.rightSideOptions;
    if (
      ['常规点', '点聚合', '热力图', '海量点', '模型点', '三维热力', '柱状热力', '荧光点'].includes(
        renderType
      )
    ) {
      const optionsCopy = options;
      optionsCopy.data = geojson;
      const data = {
        config,
        options: optionsCopy
      };

      let np = null;
      if (renderType === '常规点') {
        np = new UIPoint(this.viewer, data, this.eventBus);
      } else if (renderType === '点聚合') {
        np = new ClusterPoint(this.viewer, data, this.eventBus);
      } else if (renderType === '热力图') {
        np = new FtHeatmap(this.viewer, data, this.eventBus);
      } else if (renderType === '海量点') {
        np = new NormalPoint(this.viewer, data, this.eventBus);
      } else if (renderType === '模型点') {
        np = new ModelPoint(this.viewer, data, this.eventBus);
      } else if (renderType === '三维热力') {
        np = new Heatmap3D(this.viewer, data, this.eventBus);
      } else if (renderType === '柱状热力') {
        np = new FtHeatmap(this.viewer, data, this.eventBus, 'col');
      } else if (renderType === '荧光点') {
        np = new SparkPoint(this.viewer, data, this.eventBus);
      }
      this.resource[config.id] = np;
    }
    if (options.onload) {
      options.onload();
    }
  }

  update(id, key, val) {
    const curLayer = this.resource[id];
    if (!curLayer) {
      console.warn('没有该点图层');
      return;
    }
    if (key === 'renderType') {
      this.changeRenderType(id, val);
      return;
    }
    curLayer.updateFtSymbol(key, val);
  }

  changeRenderType(id, changeObj) {
    const entity = this.resource[id];
    if (!entity) return;
    this.remove(id);
    this.initLayerByConfig(changeObj, { isinit: true });
  }

  toggle(id, isBool) {
    this.resource[id].toggle(isBool);
  }

  remove(id) {
    this.resource[id].destroy();
    delete this.resource[id];
  }

  getEntityById(id) {
    return this.resource[id];
  }
}

export default GeoPointLayer;
