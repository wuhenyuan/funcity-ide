/* eslint-disable no-restricted-syntax */
/* eslint-disable no-param-reassign */
/*
 * @Description:
 * @Autor: xjh
 * @Date: 2023-06-05 19:56:06
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-04-07 17:06:25
 */
import * as THREE from '@/funcity/lib/three144';
import * as maptalks from 'maptalks';
import { BaseObject } from 'maptalks.three';

// import * as THREE from '../lib/THREE.esm';
import { GeoUtil } from './geoutil/index';
import * as meshline from './meshline/main';

const simplepath = {
  positionsConvert(worldPoints, altitude = 0, layer) {
    const vectors = [];
    for (let i = 0, len = worldPoints.length; i < len; i += 3) {
      const x = worldPoints[i];
      const y = worldPoints[i + 1];
      let z = worldPoints[i + 2];
      if (altitude > 0) {
        z += layer.altitudeToVector3(altitude, altitude).x;
      }
      vectors.push(new THREE.Vector3(x, y, z));
    }
    return vectors;
  },

  vectors2Pixel(worldPoints, size, camera, altitude = 0, layer) {
    if (!(worldPoints[0] instanceof THREE.Vector3)) {
      worldPoints = simplepath.positionsConvert(worldPoints, altitude, layer);
    }
    return worldPoints.map((worldPoint) => {
      return simplepath.vector2Pixel(worldPoint, size, camera);
    });
  },

  // eslint-disable-next-line camelcase
  vector2Pixel(world_vector, size, camera) {
    const vector = world_vector.project(camera);
    const halfWidth = size.width / 2;
    const halfHeight = size.height / 2;
    return {
      x: Math.round(vector.x * halfWidth + halfWidth),
      y: Math.round(-vector.y * halfHeight + halfHeight)
    };
  },

  draw(context, data, type, options) {
    options = options || {};
    // eslint-disable-next-line guard-for-in
    for (const key in options) {
      context[key] = options[key];
    }

    switch (type) {
      case 'Circle': {
        // var size = options._size || options.size || 20;
        // let x = data.x || data[0],
        //     y = data.y || data[1];
        // context.beginPath();
        // context.moveTo(x, y);
        // context.arc(x, y, size, 0, Math.PI * 2);
        // context.fill();
        // context.restore();
        break;
      }
      case 'LineString': {
        context.beginPath();
        for (let j = 0; j < data.length; j += 1) {
          const _xy = data[j];
          const x = _xy.x || _xy[0];
          const y = _xy.y || _xy[1];
          if (j === 0) {
            context.moveTo(x, y);
          } else {
            context.lineTo(x, y);
          }
          // if(j===data.length-1){
          //     context.lineTo(data[0].x,data[0].y);
          // }
        }
        // context.closePath();
        context.stroke();
        context.restore();
        break;
      }
      default: {
        console.error(`type${type}is not support now!`);
      }
    }
  }
};
export default class SpriteLine extends BaseObject {
  constructor(lineString, options, material, layer) {
    super();
    const OPTIONS = {
      // altitude: 0,
      // speed: 0.001
    };
    options.offset = material.uniforms.offset.value;
    options.clock = new THREE.Clock();
    // geoutil.js getLinePosition
    const geoutil = new GeoUtil();
    const { positions } = geoutil.getLinePosition(lineString, layer);
    const positions1 = geoutil._getLinePosition(lineString, layer).positions;

    options = maptalks.Util.extend({}, OPTIONS, options, {
      layer,
      lineString,
      positions: positions1
    });
    this._initOptions(options);

    const geometry = new THREE.BufferGeometry();
    const pointsArray = [];
    for (let i = 0; i < positions.length; i += 3) {
      pointsArray.push(new THREE.Vector3(positions[i], positions[i + 1], 0.5));
      // pointsArray.push(new THREE.Vector3(positions1[i], positions1[i + 1], 0.5));
    }
    geometry.setFromPoints(pointsArray);
    const meshLine = new meshline.MeshLine();
    meshLine.setGeometry(geometry);

    const map = layer.getMap();
    const size = map.getSize();
    const { width } = size;
    const { height } = size;
    material.uniforms.resolution.value.set(width, height);

    const line = new THREE.Mesh(meshLine.geometry, material);
    this._createGroup();
    this.getObject3d().visible = true;
    this.getObject3d().layers.enable(10);
    this.getObject3d().name = 'SpriteLine';
    this.getObject3d().add(line);

    const { altitude } = options;
    const z = layer.distanceToVector3(altitude, altitude).x;
    const center = lineString.getCenter();
    const v = layer.coordinateToVector3(center, z);
    this.getObject3d().position.copy(v);
  }

  _animation() {
    this.options.offset.x += this.options.speed * this.options.clock.getDelta();
  }

  setSymbol(material) {
    if (material && material instanceof THREE.Material) {
      material.needsUpdate = true;
      const size = this.getMap().getSize();
      const { width } = size;
      const { height } = size;
      material.uniforms.resolution.value.set(width, height);
      this.getObject3d().children[0].material = material;
    }
    return this;
  }

  setLineWidth(lineWidth) {
    this.getObject3d().children[0].material.uniforms.lineWidth.value = lineWidth;
  }

  getLineWidth() {
    return this.getObject3d().children[0].material.uniforms.lineWidth.value;
  }

  // test Baseobject customize its identity
  // eslint-disable-next-line consistent-return
  identify(coordinate) {
    const layer = this.getLayer();
    const size = this.getMap().getSize();
    const camera = this.getLayer().getCamera();
    const { positions } = this.getOptions();
    const { altitude } = this.getOptions();
    let canvas = layer._testCanvas;
    if (!canvas) {
      // eslint-disable-next-line no-multi-assign
      canvas = layer._testCanvas = document.createElement('canvas');
    }
    canvas.width = size.width;
    canvas.height = size.height;
    const context = canvas.getContext('2d');

    const pixels = simplepath.vectors2Pixel(positions, size, camera, altitude, layer);
    const lineWidth = this.getObject3d().children[0].material.linewidth + 3;
    simplepath.draw(context, pixels, 'LineString', { lineWidth });
    const pixel = this.getMap().coordToContainerPoint(coordinate);
    if (context.isPointInStroke(pixel.x, pixel.y)) {
      return true;
    }
  }
}

export const createWallLine = (options, layer) => {
  const { positions, textureURL, name, color, lindeWidth, dz } = options;
  const geometry = new THREE.BufferGeometry();
  const pointsArray = [];
  for (let i = 0; i < positions.length; i += 1) {
    const pos = layer.coordinateToVector3(positions[i]);
    pointsArray.push(new THREE.Vector3(pos.x, pos.y, dz || 0.1));
  }
  geometry.setFromPoints(pointsArray);
  const meshLine = new meshline.MeshLine();
  meshLine.setGeometry(geometry);

  const texture = new THREE.TextureLoader().load(textureURL);
  texture.anisotropy = 16;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  const camera = layer.getCamera();
  const material = new meshline.MeshLineMaterial({
    map: texture,
    useMap: true,
    color: color || null,
    lineWidth: lindeWidth || 0.002,
    sizeAttenuation: false,
    transparent: true,
    near: camera.near,
    far: camera.far,
    repeat: new THREE.Vector2(1, 12)
  });
  const line = new THREE.Mesh(meshLine.geometry, material);
  line.name = name;
  return line;
};
