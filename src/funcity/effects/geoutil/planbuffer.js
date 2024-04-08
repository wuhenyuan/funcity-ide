/* eslint-disable no-else-return */
/* eslint-disable no-unused-vars */
/* eslint-disable camelcase */
/*
 * @Description:
 * @Autor: cy
 * @Date: 2024-01-10 17:49:13
 * @LastEditors: cy
 * @LastEditTime: 2024-03-01 17:38:45
 */
/* eslint-disable no-sequences */
/* eslint-disable no-plusplus */
/* eslint-disable no-unused-expressions */
// import * as THREE from '@/funcity/lib/three144';

import * as THREE from '@/funcity/lib/three144';
import earcut from 'earcut';
import * as maptalks from 'maptalks';
import * as maptalksthree from 'maptalks.three';

// import { BaseObject } from 'maptalks.three';
// import { Static } from 'vue';
// import { setMinioUrl } from '../config';

export default class PlanBuffer {
  constructor() {}

  static getExtrudeGeometryParams(polygon, height, alt, layer, centerPt) {
    const datas = PlanBuffer.getPolygonPositions(polygon, layer, centerPt);
    const shapes = datas;
    //Possible later use of geojson
    if (!shapes) return null;
    //Reduce height and repeat calculation

    const { position, normal, uv, indices } = PlanBuffer.polygonsBuffer(shapes, {
      depth: height,
      altitude: alt
    });
    return {
      position,
      normal,
      uv,
      indices
    };
  }

  static polygonsBuffer(polygons, options) {
    options = Object.assign(
      {},
      {
        depth: 2,
        altitude: 0
      },
      options
    );
    var results = polygons.map(function (polygon) {
      for (var i = 0, len = polygon.length; i < len; i++) {
        var ring = polygon[i];
        PlanBuffer.validateRing(ring);

        if (i === 0) {
          if (!PlanBuffer.isClockwise(ring)) {
            polygon[i] = ring.reverse();
          }
        } else if (PlanBuffer.isClockwise(ring)) {
          polygon[i] = ring.reverse();
        }

        if (PlanBuffer.isClosedRing(ring)) {
          ring.splice(ring.length - 1, 1);
        }
      }

      var result = PlanBuffer.flatVertices(polygon, options);
      result.polygon = polygon;
      var triangles = earcut(result.flatVertices, result.holes, 2);
      PlanBuffer.generateTopAndBottom(result, triangles);
      result.position = new Float32Array(result.points);
      result.indices = new Uint32Array(result.index);
      result.uv = new Float32Array(result.uvs);
      result.normal = PlanBuffer.generateNormal(result.indices, result.position);
      return result;
    });
    var result = PlanBuffer.merge(results);
    result.polygons = polygons;
    return result;
  }

  static generateTopAndBottom(result, triangles) {
    var index = [];

    for (var i = 0, len = triangles.length; i < len; i += 3) {
      // top
      var a = triangles[i],
        b = triangles[i + 1],
        c = triangles[i + 2];
      index[i] = a;
      index[i + 1] = b;
      index[i + 2] = c;
    }

    result.index = index;
  }

  static getPolygonPositions(polygon, layer, centerPt) {
    if (!polygon) {
      return null;
    }
    let datas = [];
    if (polygon instanceof maptalks.MultiPolygon) {
      datas = polygon.getGeometries().map((p) => {
        return PlanBuffer.getSinglePolygonPositions(p, layer, centerPt);
      });
    } else if (polygon instanceof maptalks.Polygon) {
      const data = PlanBuffer.getSinglePolygonPositions(polygon, layer, centerPt);
      datas.push(data);
    }
    return datas;
  }

  static getSinglePolygonPositions(polygon, layer, centerPt) {
    let shell, holes, center;

    shell = polygon.getShell();
    holes = polygon.getHoles();
    center = polygon.getCenter();
    // centerPt = centerPt || layer.coordinateToVector3(center);
    let outer = layer.coordinatiesToGLArray(shell, centerPt);
    const data = [outer];
    if (holes && holes.length > 0) {
      for (let i = 0, len = holes.length; i < len; i++) {
        let pts = layer.coordinatiesToGLArray(holes[i], centerPt);
        data.push(pts);
      }
    }
    return data;
  }

  static mergeBufferGeometries(geometries) {
    const { position, normal, uv, indices } = PlanBuffer.mergeBufferGeometriesAttribute(geometries);
    const bufferGeomertry = new THREE.BufferGeometry();
    const color = new Float32Array(position.length);
    color.fill(1, 0, position.length);
    addAttribute(bufferGeomertry, 'color', new THREE.BufferAttribute(color, 3));
    addAttribute(bufferGeomertry, 'normal', new THREE.BufferAttribute(normal, 3));
    addAttribute(bufferGeomertry, 'position', new THREE.BufferAttribute(position, 3));
    if (uv && uv.length) {
      addAttribute(bufferGeomertry, 'uv', new THREE.BufferAttribute(uv, 2));
    }
    bufferGeomertry.setIndex(new THREE.BufferAttribute(indices, 1));
    return bufferGeomertry;
  }

  static mergeBufferGeometriesAttribute(geometries) {
    const attributes = {};
    const attributesLen = {};
    for (let i = 0; i < geometries.length; ++i) {
      const geometry = geometries[i];
      for (const name in geometry) {
        if (attributes[name] === undefined) {
          attributes[name] = [];
          attributesLen[name] = 0;
        }
        attributes[name].push(geometry[name]);
        attributesLen[name] += geometry[name].length;
      }
    }
    // merge attributes
    const mergedGeometry = {};
    let indexOffset = 0;
    const mergedIndex = new Uint32Array(attributesLen['indices']);
    for (const name in attributes) {
      if (name === 'indices') {
        const indices = attributes[name];
        let iIndex = 0;
        for (let i = 0, len = indices.length; i < len; i++) {
          const index = indices[i];
          for (let j = 0, len1 = index.length; j < len1; j++) {
            mergedIndex[iIndex] = index[j] + indexOffset;
            iIndex++;
            // mergedIndex.push(index[j] + indexOffset);
          }
          indexOffset += attributes['position'][i].length / 3;
        }
      } else {
        const mergedAttribute = PlanBuffer.mergeBufferAttributes(
          attributes[name],
          attributesLen[name]
        );
        if (!mergedAttribute) return null;
        mergedGeometry[name] = mergedAttribute;
      }
    }
    mergedGeometry['indices'] = mergedIndex;
    return mergedGeometry;
  }

  static mergeBufferAttributes(attributes, arrayLength) {
    const array = new Float32Array(arrayLength);
    let offset = 0;
    for (let i = 0; i < attributes.length; ++i) {
      array.set(attributes[i], offset);
      offset += attributes[i].length;
    }
    return array;
  }

  static flatVertices(polygon, options) {
    var count = PlanBuffer.calPolygonPointsCount(polygon);
    var len = polygon.length;
    var holes = [],
      flatVertices = new Float32Array(count * 2),
      points = [],
      uvs = [];
    var alt = options.altitude;
    var idx0 = 0,
      idx1 = 0,
      idx2 = 0;

    for (var i = 0; i < len; i++) {
      var ring = polygon[i];

      if (i > 0) {
        holes.push(idx0 / 2);
      }

      var j = 0;
      var len1 = ring.length;

      while (j < len1) {
        var c = ring[j];
        var x = c[0],
          y = c[1];
        flatVertices[idx0++] = x;
        flatVertices[idx0++] = y; // top vertices

        points[idx1] = x;
        points[idx1 + 1] = y;
        points[idx1 + 2] = alt; // bottom vertices
        uvs[idx2] = x;
        uvs[idx2 + 1] = y;
        idx1 += 3;
        idx2 += 2;
        j++;
      }
    }

    return {
      flatVertices: flatVertices,
      holes: holes,
      points: points,
      count: count,
      uvs: uvs
    };
  }

  static earcut(data, holeIndices, dim) {
    dim = dim || 2;
    var hasHoles = holeIndices && holeIndices.length,
      outerLen = hasHoles ? holeIndices[0] * dim : data.length,
      outerNode = linkedList(data, 0, outerLen, dim, true),
      triangles = [];
    if (!outerNode || outerNode.next === outerNode.prev) return triangles;
    var minX, minY, maxX, maxY, x, y, invSize;
    if (hasHoles) outerNode = eliminateHoles(data, holeIndices, outerNode, dim); // if the shape is not too simple, we'll use z-order curve hash later; calculate polygon bbox

    if (data.length > 80 * dim) {
      minX = maxX = data[0];
      minY = maxY = data[1];

      for (var i = dim; i < outerLen; i += dim) {
        x = data[i];
        y = data[i + 1];
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      } // minX, minY and invSize are later used to transform coords into integers for z-order calculation

      invSize = Math.max(maxX - minX, maxY - minY);
      invSize = invSize !== 0 ? 32767 / invSize : 0;
    }

    earcutLinked(outerNode, triangles, dim, minX, minY, invSize, 0);
    return triangles;
  } // create a circular doubly linked list from polygon points in the specified winding order

  static validateRing(ring) {
    if (!PlanBuffer.isClosedRing(ring)) {
      ring.push(ring[0]);
    }
  }

  static calPolygonPointsCount(polygon) {
    var count = 0;
    var i = 0;
    var len = polygon.length;

    while (i < len) {
      count += polygon[i].length;
      i++;
    }

    return count;
  }

  static isClosedRing(ring) {
    var len = ring.length;
    var _ring$ = ring[0],
      x1 = _ring$[0],
      y1 = _ring$[1],
      _ring = ring[len - 1],
      x2 = _ring[0],
      y2 = _ring[1];
    return x1 === x2 && y1 === y2;
  }

  static generateNormal(indices, position) {
    const v3Set = (p, a, b, c) => {
      p[0] = a;
      p[1] = b;
      p[2] = c;
    };

    const v3Sub = (out, v1, v2) => {
      out[0] = v1[0] - v2[0];
      out[1] = v1[1] - v2[1];
      out[2] = v1[2] - v2[2];
      return out;
    };

    const v3Normalize = (out, v) => {
      var x = v[0];
      var y = v[1];
      var z = v[2];
      var d = Math.sqrt(x * x + y * y + z * z) || 1;
      out[0] = x / d;
      out[1] = y / d;
      out[2] = z / d;
      return out;
    };

    const v3Cross = (out, v1, v2) => {
      var ax = v1[0],
        ay = v1[1],
        az = v1[2],
        bx = v2[0],
        by = v2[1],
        bz = v2[2];
      out[0] = ay * bz - az * by;
      out[1] = az * bx - ax * bz;
      out[2] = ax * by - ay * bx;
      return out;
    };

    var p1 = [];
    var p2 = [];
    var p3 = [];
    var v21 = [];
    var v32 = [];
    var n = [];
    var len = indices.length;
    var normals = new Float32Array(position.length);
    var f = 0;

    while (f < len) {
      // const i1 = indices[f++] * 3;
      // const i2 = indices[f++] * 3;
      // const i3 = indices[f++] * 3;
      // const i1 = indices[f];
      // const i2 = indices[f + 1];
      // const i3 = indices[f + 2];
      var a = indices[f],
        b = indices[f + 1],
        c = indices[f + 2];
      var i1 = a * 3,
        i2 = b * 3,
        i3 = c * 3;
      v3Set(p1, position[i1], position[i1 + 1], position[i1 + 2]);
      v3Set(p2, position[i2], position[i2 + 1], position[i2 + 2]);
      v3Set(p3, position[i3], position[i3 + 1], position[i3 + 2]);
      v3Sub(v32, p3, p2);
      v3Sub(v21, p1, p2);
      v3Cross(n, v32, v21); // Already be weighted by the triangle area

      for (var _i = 0; _i < 3; _i++) {
        normals[i1 + _i] += n[_i];
        normals[i2 + _i] += n[_i];
        normals[i3 + _i] += n[_i];
      }

      f += 3;
    }

    var i = 0;
    var l = normals.length;

    while (i < l) {
      v3Set(n, normals[i], normals[i + 1], normals[i + 2]);
      v3Normalize(n, n);
      normals[i] = n[0] || 0;
      normals[i + 1] = n[1] || 0;
      normals[i + 2] = n[2] || 0;
      i += 3;
    }

    return normals;
  }

  static merge(results) {
    if (results.length === 1) {
      var _result = {
        position: results[0].position,
        normal: results[0].normal,
        uv: results[0].uv,
        indices: results[0].indices,
        results: results
      };
      return _result;
    }

    var plen = 0,
      ilen = 0;

    for (var i = 0, len = results.length; i < len; i++) {
      var _results$i = results[i],
        position = _results$i.position,
        indices = _results$i.indices;
      plen += position.length;
      ilen += indices.length;
    }

    var result = {
      position: new Float32Array(plen),
      normal: new Float32Array(plen),
      uv: new Float32Array((plen / 3) * 2),
      indices: new Uint32Array(ilen),
      results: results
    };
    var pOffset = 0,
      pCount = 0,
      iIdx = 0,
      uvOffset = 0;

    for (var _i2 = 0, _len = results.length; _i2 < _len; _i2++) {
      var _results$_i = results[_i2],
        _position = _results$_i.position,
        _indices = _results$_i.indices,
        normal = _results$_i.normal,
        uv = _results$_i.uv;
      result.position.set(_position, pOffset);
      result.normal.set(normal, pOffset);
      result.uv.set(uv, uvOffset);
      var j = 0;
      var len1 = _indices.length;

      while (j < len1) {
        var pIndex = _indices[j] + pCount;
        result.indices[iIdx] = pIndex;
        iIdx++;
        j++;
      }

      uvOffset += uv.length;
      pOffset += _position.length;
      pCount += _position.length / 3;
    }

    return result;
  }

  static isClockwise(ring) {
    var sum = 0;
    var i = 1;
    var prev;
    var cur;
    var len = ring.length;

    while (i < len) {
      prev = cur || ring[0];
      cur = ring[i];
      sum += (cur[0] - prev[0]) * (cur[1] + prev[1]);
      i++;
    }

    return sum > 0;
  }

  static getBufferGeomitry(position, normal, uv, indices) {
    if (!position) return;
    const bufferGeomertry = new THREE.BufferGeometry();
    const color = new Float32Array(position.length);
    color.fill(1, 0, position.length);
    PlanBuffer.addAttribute(bufferGeomertry, 'color', new THREE.BufferAttribute(color, 3));
    PlanBuffer.addAttribute(bufferGeomertry, 'normal', new THREE.BufferAttribute(normal, 3));
    PlanBuffer.addAttribute(bufferGeomertry, 'position', new THREE.BufferAttribute(position, 3));
    if (uv && uv.length) {
      PlanBuffer.addAttribute(bufferGeomertry, 'uv', new THREE.BufferAttribute(uv, 2));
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

  static mergeBufferAttributes(attributes, arrayLength) {
    const array = new Float32Array(arrayLength);
    let offset = 0;
    for (let i = 0; i < attributes.length; ++i) {
      array.set(attributes[i], offset);
      offset += attributes[i].length;
    }
    return array;
  }
}
