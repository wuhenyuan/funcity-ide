/* eslint-disable no-else-return */
/* eslint-disable no-unused-vars */
/* eslint-disable camelcase */
/*
 * @Description:
 * @Autor: cy
 * @Date: 2024-01-10 17:49:13
 * @LastEditors: cy
 * @LastEditTime: 2024-03-13 15:26:43
 */
/* eslint-disable no-sequences */
/* eslint-disable no-plusplus */
/* eslint-disable no-unused-expressions */
// import * as THREE from '@/funcity/lib/three144';

import * as THREE from '@/funcity/lib/three144';
// eslint-disable-next-line import/extensions
import { Water } from 'three/examples/jsm/objects/Water2.js';
import * as maptalks from 'maptalks';
import { BaseObject } from 'maptalks.three';
import { setMinioUrl } from '../config';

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
      waterBaseColor,
      scale,
      direction,
      opacity,
      waveNormal,
      wavePerturbation,
      refractionMap,
      flowImg
    } = opts.options;
    // this.id = this.createUuid();
    const textureLoader = new THREE.TextureLoader();
    // eslint-disable-next-line no-unneeded-ternary
    const curcolor = new THREE.Color(waterBaseColor ? waterBaseColor : '#1D282C');
    const waterconfig = {
      color: curcolor,
      scale: scale || 1,
      flowDirection: new THREE.Vector2(1, 0),
      textureWidth: texture || 1024,
      textureHeight: texture || 1024,
      flowSpeed: speed * 0.002 || 0.03,
      normalMap0: textureLoader.load(setMinioUrl(waveNormal, this.options.viewer.baseUrl)),
      normalMap1: textureLoader.load(setMinioUrl(wavePerturbation, this.options.viewer.baseUrl)),
      // flowMap: textureLoader.load(flowImg),
      refractionMap: textureLoader.load(setMinioUrl(wavePerturbation, this.options.viewer.baseUrl))
    };
    console.log(waterconfig);

    const water = new Water(geometry, waterconfig);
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

    // const water = new THREE.Mesh(
    //   geometry,
    //   new THREE.MeshStandardMaterial({
    //     color: '#ffff00',
    //     transparent: true,
    //     opacity: 0.5,
    //     side: THREE.DoubleSide
    //   })
    // );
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
