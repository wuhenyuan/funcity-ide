/* eslint-disable no-else-return */
/* eslint-disable no-unused-vars */
/* eslint-disable camelcase */
/*
 * @Description:
 * @Autor: cy
 * @Date: 2024-01-10 17:49:13
 * @LastEditors: cy
 * @LastEditTime: 2024-04-09 15:17:23
 */
/* eslint-disable no-sequences */
/* eslint-disable no-plusplus */
/* eslint-disable no-unused-expressions */

import * as maptalks from 'maptalks';
import { BaseObject } from 'maptalks.three';
import * as THREE from '../lib/three144';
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
    this.options.minZoom = this.options.options.minZoom;
    this.options.maxZoom = this.options.options.maxZoom;
    this.buildingMaterial = material;
    this.object3d = new THREE.Mesh(geometry, this.buildingMaterial);
    this.object3d.__parent = this;
    // console.log(this);
    // this._createMesh(this.buildingGeometry, this.buildingMaterial);
    this.getObject3d().position.copy(this.centerPt);

    this._animation = function () {
      const { fill } = this.options.options.buildingStyle;
      const uvoffset = fill[fill.ftMarkerType].UVOffset;
      const building = this.getObject3d();
      if (uvoffset && building.material.map) {
        const curoffset = building.material.map.offset;
        building.material.map.offset.set(curoffset.x + uvoffset[0], curoffset.y + uvoffset[1]);
        if (building.material.alphaMap) {
          building.material.alphaMap.offset.set(
            curoffset.x + uvoffset[0],
            curoffset.y + uvoffset[1]
          );
        }
      }
    };
    // this.getObject3d().name = options.name;
  }

  setMaterial(mat) {
    this.getObject3d().material = mat;
    this.buildingMaterial = mat;
  }
}
