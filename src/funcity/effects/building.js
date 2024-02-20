/* eslint-disable no-else-return */
/* eslint-disable no-unused-vars */
/* eslint-disable camelcase */
/*
 * @Description:
 * @Autor: cy
 * @Date: 2024-01-10 17:49:13
 * @LastEditors: cy
 * @LastEditTime: 2024-02-20 16:47:59
 */
/* eslint-disable no-sequences */
/* eslint-disable no-plusplus */
/* eslint-disable no-unused-expressions */
// import * as THREE from 'three';

import * as THREE from 'three';
import * as maptalks from 'maptalks';
import { BaseObject } from 'maptalks.three';
// import { setMinioUrl } from '../config';

export default class Building extends BaseObject {
  constructor(geometry, centerPT, material, options, viewer) {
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
    this.buildingMaterial = material;
    this.object3d = new THREE.Mesh(geometry, this.buildingMaterial);
    this.object3d.__parent = this;
    // console.log(this);
    // this._createMesh(this.buildingGeometry, this.buildingMaterial);
    this.getObject3d().position.copy(this.centerPt);
    // this.getObject3d().name = options.name;
  }

  setMaterial(mat) {
    this.getObject3d().material = mat;
    this.buildingMaterial = mat;
  }
}
