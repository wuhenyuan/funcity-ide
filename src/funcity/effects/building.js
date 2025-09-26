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

import * as maptalks from 'maptalks-gl';
import { BaseObject } from 'maptalks.three';
import * as THREE from 'three';
// import { setMinioUrl } from '../config';

export default class Building extends BaseObject {
  constructor(geometry, centerPT, material, options, viewer, name, id) {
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
    this.buildingMaterial = material.clone();
    // this.buildingMaterial.transparent = false;
    this.object3d = new THREE.Mesh(geometry, this.buildingMaterial);
    this.object3d.__parent = this;
    this.object3d.name = name;
    this.object3d.cid = id;
    this.object3d.castShadow = true;
    this.object3d.receiveShadow = true;
    this.object3d.userData = this.options.options;
    // this._createMesh(this.buildingGeometry, this.buildingMaterial);
    this.getObject3d().position.copy(this.centerPt);
    this.getObject3d().renderOrder = 1;

    this._animation = function () {
      if (this.options.options.meshType !== 'top') {
        const { fill, windowFill } = this.options.options.buildingStyle;
        const uvoffset = fill[fill.ftMarkerType].UVOffset;
        const wuvoffset = windowFill.UVroll;
        const building = this.getObject3d();
        if (uvoffset && building.material.map) {
          const curoffset = building.material.uvOffset;
          const ofx = uvoffset[0] / 1000;
          const ofy = uvoffset[1] / 1000;
          // building.material.map.offset.set(curoffset.x + ofx, curoffset.y + ofy);
          building.material.set3DUV(null, new THREE.Vector2(curoffset.x + ofx, curoffset.y + ofy));
          // if (building.material.alphaMap) {
          //   building.material.alphaMap.offset.set(curoffset.x + ofx, curoffset.y + ofy);
          // }
        }
        if (windowFill.enable && wuvoffset && building.material.emissiveMap) {
          const curoffset = building.material.wuvOffset;
          const ofx = wuvoffset[0] / 1000;
          const ofy = wuvoffset[1] / 1000;
          building.material.setwind3DUV(
            null,
            new THREE.Vector2(curoffset.x + ofx, curoffset.y + ofy)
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
