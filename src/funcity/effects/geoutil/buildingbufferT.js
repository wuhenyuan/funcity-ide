/* eslint-disable no-else-return */
/* eslint-disable no-unused-vars */
/* eslint-disable camelcase */
/*
 * @Description:
 * @Autor: cy
 * @Date: 2024-01-10 17:49:13
 * @LastEditors: cy
 * @LastEditTime: 2024-04-18 16:33:39
 */
/* eslint-disable no-sequences */
/* eslint-disable no-plusplus */
/* eslint-disable no-unused-expressions */

import earcut from 'earcut';
import * as maptalks from 'maptalks-gl';
import * as THREE from 'three';
// import BuildingWorker from 'web-worker:../../workers/buildingBuffer.worker.js';
// import BuildingWorker from '../../workers/buildingBuffer.worker';
// import { BaseObject } from 'maptalks.three';
// import { Static } from 'vue';
// import { setMinioUrl } from '../config';

export default class BuildingBuffer {
  constructor() {}

  static getPolygonPositions(polygon, layer, centerPt) {
    if (!polygon) {
      return null;
    }
    let datas = [];
    if (polygon instanceof maptalks.MultiPolygon) {
      datas = polygon.getGeometries().map((p) => {
        return BuildingBuffer.getSinglePolygonPositions(p, layer, centerPt);
      });
    } else if (polygon instanceof maptalks.Polygon) {
      const data = BuildingBuffer.getSinglePolygonPositions(polygon, layer, centerPt);
      datas.push(data);
    }
    return datas;
  }

  static getSinglePolygonPositions(polygon, layer, centerPt) {
    let shell;
    let holes;
    let center;

    shell = polygon.getShell();
    holes = polygon.getHoles();
    center = polygon.getCenter();
    // centerPt = centerPt || layer.coordinateToVector3(center);
    const outer = layer.coordinatiesToGLArray(shell, centerPt);
    const data = [outer];
    if (holes && holes.length > 0) {
      for (let i = 0, len = holes.length; i < len; i++) {
        const pts = layer.coordinatiesToGLArray(holes[i], centerPt);
        data.push(pts);
      }
    }
    return data;
  }

  static getBufferGeomitry(position, normal, uv, indices, mapindex) {
    if (!position) return;
    const bufferGeomertry = new THREE.BufferGeometry();
    const color = new Float32Array(position.length);
    color.fill(1, 0, position.length);
    BuildingBuffer.addAttribute(bufferGeomertry, 'color', new THREE.BufferAttribute(color, 3));
    BuildingBuffer.addAttribute(bufferGeomertry, 'normal', new THREE.BufferAttribute(normal, 3));
    BuildingBuffer.addAttribute(
      bufferGeomertry,
      'position',
      new THREE.BufferAttribute(position, 3)
    );
    if (uv && uv.length) {
      BuildingBuffer.addAttribute(bufferGeomertry, 'uv', new THREE.BufferAttribute(uv, 2));
    }
    if (mapindex && mapindex.length) {
      BuildingBuffer.addAttribute(
        bufferGeomertry,
        'mapindex',
        new THREE.BufferAttribute(mapindex, 1)
      );
    }
    bufferGeomertry.setIndex(new THREE.BufferAttribute(indices, 1));
    return bufferGeomertry;
  }

  static addAttribute(bufferGeomertry, key, value) {
    if (THREE.REVISION > 109) {
      bufferGeomertry.setAttribute(key, value);
    } else {
      bufferGeomertry.addAttribute(key, value);
    }
    return bufferGeomertry;
  }

  static convertAllDefsToTransferable(rawData) {
    const result = {};
    const transferList = [];

    result.def = rawData.map((item) => {
      const flatCoords = [];
      const shape = []; // 记录每个 polygon 包含的 ring 点数

      item.datas.forEach((ringGroup) => {
        const ringShape = [];
        ringGroup.forEach((ring) => {
          ringShape.push(ring.length); // ring 中有多少点
          ring.forEach(([x, y]) => {
            flatCoords.push(x, y);
          });
        });
        shape.push(ringShape); // 每个 ringGroup 对应一个 shape
      });

      const coordArray = new Float64Array(flatCoords);
      transferList.push(coordArray.buffer);

      return {
        buildingHeight: item.buildingHeight,
        buildingAlt: item.buildingAlt,
        mapindex: item.mapindex,
        coordBuffer: coordArray.buffer,
        coordCount: flatCoords.length / 2,
        shape // 形状信息保留
      };
    });

    return { payload: result, transferList };
  }

  /**
   * Get Geometries By Options
   * @param {Object} opts The options including feaByOpts and workerManager
   * @returns {Promise<Object>} A promise resolves to an object with geometrys
   * @property {string} key The key of the geometrys
   * @property {Array<THREE.BufferGeometry>} geometrys The array of BufferGeometry
   */
  static getGeometriesByOptions(opts) {
    const geometrys = {};
    const { workerManager } = opts;
    const feaobjs = this.getfeaOpts(opts);
    const sendworkerdata = this.convertAllDefsToTransferable(feaobjs);
    return new Promise((resolve) => {
      workerManager.run('building', sendworkerdata).then((buffers) => {
        console.log('buffers', buffers);
        for (const key in buffers) {
          const arr = buffers[key];
          if (!Array.isArray(arr)) continue;

          for (let i = 0; i < arr.length; i++) {
            const obj = arr[i];
            arr[i] = {
              indices: new Uint32Array(obj.indices),
              normal: new Float32Array(obj.normal),
              position: new Float32Array(obj.position),
              uv: new Float32Array(obj.uv),
              mapindex: new Float32Array(obj.mapindex)
            };
          }
        }
        // feakeys.forEach((feakey) => {
        const realHeight = null;
        const topbuffers = buffers[0];
        const sidebuffers = buffers[1];
        const topBufferGeometry = BuildingBuffer.getBufferGeomitry(
          topbuffers.position,
          topbuffers.normal,
          topbuffers.uv,
          topbuffers.indices,
          topbuffers.mapindex
        );
        const sideBufferGeometry = BuildingBuffer.getBufferGeomitry(
          topbuffers.position,
          sidebuffers.normal,
          topbuffers.uv,
          sidebuffers.indices,
          topbuffers.mapindex
        );
        if (sideBufferGeometry && realHeight) {
          sideBufferGeometry.realHeight = realHeight;
        }
        geometrys.def = [topBufferGeometry, sideBufferGeometry];
        // });
        resolve(geometrys);
      });
    });
  }

  static getbuffers(feaobjs) {
    const isrollup = false;
    return new Promise((resolve) => {
      let buildingWorker = null;
      if (isrollup) {
        // buildingWorker = new BuildingWorker();
      } else {
        buildingWorker = new Worker(
          new URL('../../workers/buildingBuffer.worker.js', import.meta.url)
        );
      }
      const startdate = new Date();
      // console.log('worker处理开始');
      buildingWorker.postMessage(feaobjs);
      buildingWorker.onmessage = ({ data }) => {
        const end = new Date();
        // console.log('worker处理耗时'+(end-startdate)/1000);
        resolve(data);
        buildingWorker.terminate();
      };
    });
  }

  static getfeaOpts(opts) {
    const { feas, layer, curstyle, centerPt } = opts;

    return feas.map((singleFea) => {
      let polygon;
      if (singleFea.geometry.type === 'Polygon') {
        polygon = new maptalks.Polygon(singleFea.geometry.coordinates);
      } else if (singleFea.geometry.type === 'MultiPolygon') {
        polygon = new maptalks.MultiPolygon(singleFea.geometry.coordinates);
      }
      const datas = BuildingBuffer.getPolygonPositions(polygon, layer, centerPt);
      // const z = layer.distanceToVector3(options.altitude, options.altitude).x;
      const buildingHeight =
        curstyle.heightKey && singleFea.properties[curstyle.heightKey]
          ? singleFea.properties[curstyle.heightKey] * curstyle.heightVal
          : 0;
      // realHeight = singleFea.properties[curstyle.heightKey];
      const buildingAlt =
        curstyle.altitudeAddkey && singleFea.properties[curstyle.altitudeAddkey]
          ? singleFea.properties[curstyle.altitudeAddkey] + curstyle.altitude
          : curstyle.altitude;

      return {
        buildingHeight: layer.distanceToVector3(buildingHeight, buildingHeight).x,
        buildingAlt: layer.distanceToVector3(buildingAlt, buildingAlt).x,
        mapindex: singleFea.mapindex,
        datas
      };
    });
  }
}
