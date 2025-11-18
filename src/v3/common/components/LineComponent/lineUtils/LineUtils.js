/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2025-11-13 16:07:50
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2025-11-17 14:18:31
 * @FilePath: \funcity-ide\src\v3\common\components\LineComponent\lineUtils\LineUtils.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import * as THREE from 'three';
import * as maptalks from 'maptalks-gl';
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils';
import * as meshline from 'three.meshline';
import { GeoUtil } from './GeoUtil';

export function mergeLine(lineString, layer, center) {
  let meshes = [];
  const geoutil = new GeoUtil();
  // const positionArr = [];

  const createMeshline = (lines) => {
    const { positionsV } = geoutil._getLinePosition(lines, layer);
    // const { positionsV, positions } = geoutil._getLinePosition(lines, layer);
    // positionArr.push(...positions);
    const positionsVTrans = positionsV.map((v) => {
      const centerPt = layer.coordinateToVector3(center, v.z);
      return v.sub(centerPt);
    });
    const geometry = new THREE.BufferGeometry();
    const pointsArray = [];
    for (let i = 0; i < positionsVTrans.length; i += 1) {
      pointsArray.push(
        new THREE.Vector3(positionsVTrans[i].x, positionsVTrans[i].y, positionsVTrans[i].z)
      );
    }
    geometry.setFromPoints(pointsArray);
    const meshLine = new meshline.MeshLine();
    meshLine.setGeometry(geometry);
    return meshLine;
  };

  // eslint-disable-next-line no-restricted-syntax
  for (const multiLineString of lineString) {
    if (multiLineString instanceof maptalks.MultiLineString) {
      // eslint-disable-next-line no-loop-func
      multiLineString._geometries.forEach((lsg) => {
        const line = createMeshline(lsg);
        meshes.push(line);
      });
    } else {
      const line = createMeshline(multiLineString);
      meshes.push(line);
    }
  }
  const bufferGeometry = BufferGeometryUtils.mergeGeometries(meshes.map((g) => g.geometry));
  meshes.forEach((mesh) => {
    mesh.dispose();
    // mesh = null;
  });
  meshes = null;
  // this.options.positions = positionArr;
  return bufferGeometry;
}

export function computeLineExtent(lineStrings) {
  return lineStrings
    .map((v) => v.getExtent())
    .reduce((prev, cur) => {
      return prev.combine(cur);
    }, new maptalks.Extent());
}

export function computeLinesCenter(lineStrings) {
  const extent = computeLineExtent(lineStrings);
  return extent.getCenter();
}

/**
 * 将 GeoJSON 数据转换为 maptalks.LineString 数组
 */
export function convertGeoJSONToLineStrings(geojson) {
  const lineStrings = [];

  if (!geojson || !geojson.features) {
    console.warn('NormalLineComponent: 无效的 GeoJSON 数据');
    return lineStrings;
  }

  // 提取线要素
  const lineFeatures = geojson.features.filter(
    (feature) =>
      feature.geometry.type === 'LineString' || feature.geometry.type === 'MultiLineString'
  );

  lineFeatures.forEach((feature) => {
    try {
      if (feature.geometry.type === 'LineString') {
        const lineString = new maptalks.LineString(feature.geometry.coordinates);
        lineStrings.push(lineString);
      } else if (feature.geometry.type === 'MultiLineString') {
        const multiLineString = new maptalks.MultiLineString(feature.geometry.coordinates);
        // 将 MultiLineString 分解为多个 LineString
        multiLineString.getGeometries().forEach((geometry) => {
          lineStrings.push(geometry);
        });
      }
    } catch (error) {
      console.error('NormalLineComponent: 处理 GeoJSON 要素时出错:', error);
    }
  });

  console.log(`NormalLineComponent: 从 GeoJSON 转换了 ${lineStrings.length} 条线条`);
  return lineStrings;
}
export default {};
