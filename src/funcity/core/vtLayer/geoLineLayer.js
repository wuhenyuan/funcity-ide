/* eslint-disable no-param-reassign */
/* eslint-disable sonarjs/no-identical-functions */
/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-11-07 16:07:10
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-06-07 16:27:29
 * @FilePath: \funcity-ide\src\funcity\core\vtLayer\geoPointLayer.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */

import * as maptalks from 'maptalks-gl';
import * as turf from '@turf/turf';
import ODLine from '../entity/line/ODLine';
// import { get } from '../../utils/axios';
import { setMinioUrl } from '../../config';
import NormalLine from '../entity/line/NormalLine';
import RippleWallLine from '../entity/line/RippleWallLine';
import TubeLine from '../entity/line/TubeLine';
import GeoJsonDecryptor from '../../utils/GeoJsonDecryptor';

class GeoLineLayer {
  constructor(viewer, lyr) {
    this.viewer = viewer;
    this.map = viewer.map;
    this.eventBus = viewer.layerClickHandle;
    // threeLayer
    this.lyr = lyr;
    this.resource = {};
  }

  async initLayerByConfig(config, options = {}) {
    const { map } = this;
    this.configs = config;
    const { data, url, rightSideOptions } = config;
    const { renderType } = rightSideOptions;

    // 获取数据
    // 获取文件的后缀名
    let geojson = null;
    if (data) {
      geojson = data;
    } else {
      // const startTime = performance.now();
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
      // const urlSuffix = window.typeUrl.split('.').pop().toLowerCase();
      // if (fileType === 'geojson' || urlSuffix === 'json' || urlSuffix === 'geojson') {
      //   geojson = await get(setMinioUrl(url, this.viewer.baseUrl));
      // } else if (urlSuffix === 'ftg') {
      //   // const startTime = performance.now();
      //   const decryptor = new GeoJsonDecryptor();
      //   try {
      //     // 使用 await 等待 loadFile 方法完成;
      //     // geojson = await decryptor.loadFile(setMinioUrl(url, this.viewer.baseUrl));
      //     const { decrypte, decryptTime } = await decryptor.loadFile(
      //       setMinioUrl(url, this.viewer.baseUrl)
      //     );
      //     geojson = decrypte;
      //     window.totalDecryptTime += decryptTime;
      //   } catch (error) {
      //     console.error('处理文件时发生错误:', error);
      //     // 可以选择处理错误的情况，例如设置 geojson 为一个默认值
      //     geojson = {};
      //   }
      // }
    }

    if (renderType === '地下管线') {
      this.createTileLine(config, options, geojson);
    } else {
      // 生成Line
      // console.log(geojson, 'geojson');
      const LineStrings = maptalks.GeoJSON.toGeometry(geojson);
      // console.log('LineStrings', LineStrings);
      if (LineStrings.length === 0) return;
      this.curExtent = GeoLineLayer.computeLineExtent(LineStrings);
      const center = turf.center(geojson);
      config.center = center.geometry.coordinates;
      if (!options.isinit) {
        map.fitExtent(this.curExtent);
      }
      this.createLine(LineStrings, config, options.onload);
    }
  }

  getEntityById(id) {
    return this.resource[id];
  }

  // 之前的
  // async initLayerByConfig(config, options = {}) {
  //   const { map } = this;
  //   this.configs = config;
  //   // config.minioUrl
  //   const { data, url, rightSideOptions } = config;
  //   // console.log('minioUrl', minioUrl);
  //   console.log('url', url);
  //   const { renderType } = rightSideOptions;
  //   // console.log('geoLineLayer', config, data, url, rightSideOptions);
  //   // 获取数据
  //   let geojson = null;
  //   if (data) {
  //     geojson = data;
  //   } else {
  //     // 00之前的
  //     // geojson = await get(setMinioUrl(url, this.viewer.baseUrl));
  //     const decryptor = new GeoJsonDecryptor();
  //     decryptor
  //       .loadFile(setMinioUrl(url, this.viewer.baseUrl))
  //       .then((geojsons) => {
  //         console.log('解密后的 GeoJSON 数据:', geojsons);
  //         geojson = geojsons;
  //         // 在这里处理解密后的 GeoJSON 数据
  //       })
  //       .catch((error) => {
  //         console.error('处理文件时发生错误:', error);
  //       });
  //     console.log('11', decryptor.loadFile(setMinioUrl(url, this.viewer.baseUrl)));
  //     // geojson = await this.getGeojsonData(setMinioUrl(url, this.viewer.baseUrl));
  //   }

  //   if (renderType === '地下管线') {
  //     this.createTileLine(config, options, geojson);
  //   } else {
  //     // 生成Line

  //     console.log(geojson, 'geojson');
  //     const LineStrings = maptalks.GeoJSON.toGeometry(geojson);
  //     console.log('LineStrings', LineStrings);
  //     if (LineStrings.length === 0) return;
  //     this.curExtent = GeoLineLayer.computeLineExtent(LineStrings);
  //     const center = turf.center(geojson);
  //     config.center = center.geometry.coordinates;
  //     if (!options.isinit) {
  //       map.fitExtent(this.curExtent);
  //     }
  //     this.createLine(LineStrings, config, options.onload);
  //   }
  // }

  // async getGeojsonData(url) {
  //   let geojson = null;
  //   if (url.indexOf('blob') > -1) {
  //     geojson = await Axios({
  //       method: 'get',
  //       url: setMinioUrl(url, this.viewer.baseUrl),
  //       responseType: 'blob'
  //     });
  //     geojson = await Promise.resolve(
  //       new Promise((resolve, reject) => {
  //         const reader = new FileReader();
  //         reader.onload = function (event) {
  //           const blobData = event.target.result;
  //           const jsonData = JSON.parse(blobData);
  //           resolve(jsonData);
  //         };
  //         reader.onerror = function () {
  //           // eslint-disable-next-line prefer-promise-reject-errors
  //           reject('读取数据失败');
  //         };
  //         reader.readAsText(geojson.data);
  //       })
  //     );
  //   } else {
  //     geojson = await get(setMinioUrl(url, this.viewer.baseUrl));
  //   }
  //   return geojson;
  // }

  static computeLineExtent(lineStrings) {
    return lineStrings
      .map((v) => v.getExtent())
      .reduce((prev, cur) => {
        return prev.combine(cur);
      }, new maptalks.Extent());
  }

  fitExtent(layer) {
    if (!this.resource[layer.id]) return;
    if (this.resource[layer.id].fitExtent) {
      this.resource[layer.id].fitExtent();
      return;
    }
    this.map.fitExtent(this.resource[layer.id].extent);
  }

  // 创建 管线
  createTileLine(config, options, data) {
    const entity = new TubeLine(this.viewer, config, data);
    if (!options.isinit) {
      this.viewer.map.fitExtent(this.curExtent);
    }
    this.resource[config.id] = entity;
    if (options.onload) {
      options.onload();
    }
  }

  // 创建 普通线/3D围栏
  createLine(LineStrings, config, callback) {
    const { renderType } = config.rightSideOptions;
    let entity = null;
    if (renderType === '普通线') {
      entity = new NormalLine(
        this.lyr,
        {
          lineStrings: LineStrings,
          config
        },
        this.eventBus
      );
    } else if (renderType === '3D飞线') {
      entity = new ODLine(
        this.lyr,
        {
          lineStrings: LineStrings,
          config
        },
        this.eventBus
      );
    } else if (renderType === '3D围栏') {
      entity = new RippleWallLine(this.lyr, {
        lineStrings: LineStrings,
        config
      });
    }
    entity.extent = this.curExtent;
    this.resource[config.id] = entity;
    if (callback) {
      callback();
    }
  }

  changeRenderType(id, changeObj) {
    const entity = this.resource[id];
    if (!entity) return;
    this.remove(id);
    this.initLayerByConfig(changeObj, { isinit: true });
  }

  update(id, key, val) {
    if (key === 'renderType') {
      this.changeRenderType(id, val);
      return;
    }
    const curLayer = this.resource[id];
    curLayer.updateFtSymbol(key, val);
  }

  toggle(id, isBool) {
    if (this.resource[id]) {
      this.resource[id].toggle(isBool);
    }
  }

  remove(id) {
    this.resource[id].destroy();
    delete this.resource[id];
  }
}

export default GeoLineLayer;
