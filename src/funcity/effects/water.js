/* eslint-disable no-else-return */
/* eslint-disable no-unused-vars */
/* eslint-disable camelcase */
/*
 * @Description:
 * @Autor: cy
 * @Date: 2024-01-10 17:49:13
 * @LastEditors: cy
 * @LastEditTime: 2024-03-04 18:01:00
 */
/* eslint-disable no-sequences */
/* eslint-disable no-plusplus */
/* eslint-disable no-unused-expressions */
// import * as THREE from 'three';

import * as THREE from 'three';
import { Water } from 'three/examples/jsm/objects/Water2';
import * as maptalks from 'maptalks';
import { BaseObject } from 'maptalks.three';
// import { setMinioUrl } from '../config';

export default class River extends BaseObject {
  constructor(geometry, centerPT, options, viewer) {
    const opts = maptalks.Util.extend(
      {},
      {
        layer: viewer.threeLayer,
        viewer,
        options,
        interactive: false
      }
    );
    super();
    this._initOptions(opts);
    this.centerPt = centerPT;
    this.object3d = this.createWater(geometry, opts);
    this.object3d.__parent = this;
    // console.log(this);
    // this._createMesh(this.buildingGeometry, this.buildingMaterial);
    this.getObject3d().position.copy(this.centerPt);
    // this.getObject3d().name = options.name;
  }

  createWater(geometry, opts) {
    const {
      texture,
      speed,
      isSky,
      color,
      scale,
      direction,
      opacity,
      waterNormal1,
      waterNormal2,
      refractionImg
    } = opts;
    // this.id = this.createUuid();
    const textureLoader = new THREE.TextureLoader();
    const water = new Water(geometry, {
      color: color || '#1D282C',
      scale: scale || 1,
      flowDirection: new THREE.Vector2(1, 0),
      textureWidth: texture || 1024,
      textureHeight: texture || 1024,
      flowSpeed: speed * 0.002 || 0.03,
      normalMap0: textureLoader.load(waterNormal1),
      normalMap1: textureLoader.load(waterNormal2),
      // flowMap: textureLoader.load(flowImg),
      refractionMap: isSky ? textureLoader.load(refractionImg) : null
    });
    // water.rotation.x = -Math.PI / 2;
    if (direction === 1) {
      River.setDirection(water, 1);
    } else if (direction === 2) {
      River.setDirection(water, 2);
    } else if (direction === 3) {
      River.setDirection(water, 3);
    } else {
      River.setDirection(water, 0);
    }
    this.material = water.material;
    this.material.uniforms.reflectivity.value = opacity || 0.9;
    this.material.uniforms.config.value.w = scale || 10;
    return water;
  }

  static setDirection(water, value) {
    if (value === 1) {
      water.material.uniforms.flowDirection.value.set(0, 1);
    } else if (value === 2) {
      water.material.uniforms.flowDirection.value.set(-1, 0);
    } else if (value === 3) {
      water.material.uniforms.flowDirection.value.set(0, -1);
    } else {
      water.material.uniforms.flowDirection.value.set(1, 0);
    }
    water.material.uniforms.flowDirection.value.normalize();
  }
}
