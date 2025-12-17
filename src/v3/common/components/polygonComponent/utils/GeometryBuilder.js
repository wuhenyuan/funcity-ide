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
import { getBuffersByOptions } from './BufferBuilder';

// import { BaseObject } from 'maptalks.three';
// import { Static } from 'vue';
// import { setMinioUrl } from '../config';

/**
 * Get Geometries By Options
 * @param {Object} opts The options including feaByOpts and workerManager
 * @returns {Promise<Object>} A promise resolves to an object with geometrys
 * @property {string} key The key of the geometrys
 * @property {Array<THREE.BufferGeometry>} geometrys The array of BufferGeometry
 */
export function getGeometriesByOptions(opts) {
  const feaobjs = getfeaOpts(opts);
  const buffers = getBuffersByOptions(feaobjs);
  console.log('buffers', buffers);

  for (let i = 0; i < buffers.length; i++) {
    const obj = buffers[i];
    buffers[i] = {
      indices: new Uint32Array(obj.indices),
      normal: new Float32Array(obj.normal),
      position: new Float32Array(obj.position),
      uv: new Float32Array(obj.uv),
      feaIndex: new Float32Array(obj.feaIndex),
      feauvs: new Float32Array(obj.feauvs)
    };
  }
  // feakeys.forEach((feakey) => {
  const realHeight = null;
  const topbuffers = buffers[0];
  const sidebuffers = buffers[1];
  const topBufferGeometry = getBufferGeomitry(
    topbuffers.position,
    topbuffers.normal,
    topbuffers.uv,
    topbuffers.indices,
    topbuffers.feaIndex,
    topbuffers.feauvs
  );
  const sideBufferGeometry = getBufferGeomitry(
    topbuffers.position,
    sidebuffers.normal,
    topbuffers.uv,
    sidebuffers.indices,
    topbuffers.feaIndex,
    topbuffers.feauvs
  );
  if (sideBufferGeometry && realHeight) {
    sideBufferGeometry.realHeight = realHeight;
  }
  return [topBufferGeometry, sideBufferGeometry];
  // });
  //     resolve(geometrys);
  //   });
  // });
}

function getfeaOpts(opts) {
  const { feas, layer, curstyle, centerPt } = opts;

  return feas.map((singleFea) => {
    let polygon;
    if (singleFea.geometry.type === 'Polygon') {
      polygon = new maptalks.Polygon(singleFea.geometry.coordinates);
    } else if (singleFea.geometry.type === 'MultiPolygon') {
      polygon = new maptalks.MultiPolygon(singleFea.geometry.coordinates);
    }
    const datas = getPolygonPositions(polygon, layer, centerPt);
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
      feaIndex: singleFea.feaIndex,
      uvs: singleFea.uvs,
      datas
    };
  });
}

function getPolygonPositions(polygon, layer, centerPt) {
  if (!polygon) {
    return null;
  }
  let datas = [];
  if (polygon instanceof maptalks.MultiPolygon) {
    datas = polygon.getGeometries().map((p) => {
      return getSinglePolygonPositions(p, layer, centerPt);
    });
  } else if (polygon instanceof maptalks.Polygon) {
    const data = getSinglePolygonPositions(polygon, layer, centerPt);
    datas.push(data);
  }
  return datas;
}

function getSinglePolygonPositions(polygon, layer, centerPt) {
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

function getBufferGeomitry(position, normal, uv, indices, feaIndex, feauvs) {
  if (!position) return;
  const bufferGeomertry = new THREE.BufferGeometry();
  const color = new Float32Array(position.length);
  color.fill(1, 0, position.length);
  addAttribute(bufferGeomertry, 'color', new THREE.BufferAttribute(color, 3));
  addAttribute(bufferGeomertry, 'normal', new THREE.BufferAttribute(normal, 3));
  addAttribute(bufferGeomertry, 'position', new THREE.BufferAttribute(position, 3));
  if (uv && uv.length) {
    addAttribute(bufferGeomertry, 'uv', new THREE.BufferAttribute(uv, 2));
  }
  if (feaIndex && feaIndex.length) {
    addAttribute(bufferGeomertry, 'feaIndex', new THREE.BufferAttribute(feaIndex, 1));
  }
  if (feaIndex && feaIndex.length) {
    addAttribute(bufferGeomertry, 'feauvs', new THREE.BufferAttribute(feauvs, 2));
  }
  bufferGeomertry.setIndex(new THREE.BufferAttribute(indices, 1));
  return bufferGeomertry;
}

function addAttribute(bufferGeomertry, key, value) {
  if (THREE.REVISION > 109) {
    bufferGeomertry.setAttribute(key, value);
  } else {
    bufferGeomertry.addAttribute(key, value);
  }
  return bufferGeomertry;
}
