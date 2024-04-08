/* eslint-disable no-else-return */
/* eslint-disable no-unused-vars */
/* eslint-disable camelcase */
/*
 * @Description:
 * @Autor: cy
 * @Date: 2024-01-10 17:49:13
 * @LastEditors: cy
 * @LastEditTime: 2024-01-25 12:02:17
 */
/* eslint-disable no-sequences */
/* eslint-disable no-plusplus */
/* eslint-disable no-unused-expressions */
// import * as THREE from '@/funcity/lib/three144';

import * as THREE from '@/funcity/lib/three144';
import * as maptalks from 'maptalks';
import { BaseObject } from 'maptalks.three';
// import { setMinioUrl } from '../config';

export default class Building extends BaseObject {
  constructor(geometry, props, material, options, viewer) {
    const { coordinates, type } = geometry;
    let resCoor = coordinates;

    if (type === 'MultiPolygon') {
      // eslint-disable-next-line prefer-destructuring
      resCoor = coordinates[0];
    } else if (type === 'Polygon') {
      resCoor = coordinates;
    }
    const layer = viewer.threeLayer;
    const polygon = new maptalks.Polygon(resCoor);
    const OPTIONS = Building.getDefaultOptions();
    const opts = maptalks.Util.extend({}, OPTIONS, {
      polygon,
      layer: viewer.threeLayer,
      viewer,
      options,
      props,
      coordinates: resCoor
    });
    super();
    this._initOptions(opts);
    this.centerPt = layer.coordinateToVector3(polygon.getCenter());
    this.buildingGeometry = this.createGeometry(resCoor, props, options, layer);
    this.buildingMaterial = material;
    this.object3d = new THREE.Mesh(this.buildingGeometry, this.buildingMaterial);
    this.object3d.__parent = this;
    // console.log(this);
    // this._createMesh(this.buildingGeometry, this.buildingMaterial);
    const z = layer.distanceToVector3(options.altitude, options.altitude).x;
    const position = layer.coordinateToVector3(polygon.getCenter(), z);
    this.getObject3d().position.copy(position);
    // this.getObject3d().name = options.name;
  }

  static getDefaultOptions() {
    return {
      altitude: 0,
      buildingMaterial: {
        sideMaterial: new THREE.MeshBasicMaterial({ color: 0x00ff00, transparent: true }),
        topMaterial: new THREE.MeshBasicMaterial({ color: 0xffff00, transparent: true })
      },
      height: 1000
    };
  }

  createGeometry(coordinates, props, options, layer) {
    const WorldUVGenerator = {
      generateTopUV: (geometry, vertices, indexA, indexB, indexC) => {
        const a_x = vertices[indexA * 3];
        const a_y = vertices[indexA * 3 + 1];
        const b_x = vertices[indexB * 3];
        const b_y = vertices[indexB * 3 + 1];
        const c_x = vertices[indexC * 3];
        const c_y = vertices[indexC * 3 + 1];

        return [
          new THREE.Vector2(a_x, a_y),
          new THREE.Vector2(b_x, b_y),
          new THREE.Vector2(c_x, c_y)
        ];
      },

      generateSideWallUV: (geometry, vertices, indexA, indexB, indexC, indexD) => {
        const a_x = vertices[indexA * 3];
        const a_y = vertices[indexA * 3 + 1];
        const a_z = vertices[indexA * 3 + 2];
        const b_x = vertices[indexB * 3];
        const b_y = vertices[indexB * 3 + 1];
        const b_z = vertices[indexB * 3 + 2];
        const c_x = vertices[indexC * 3];
        const c_y = vertices[indexC * 3 + 1];
        const c_z = vertices[indexC * 3 + 2];
        const d_x = vertices[indexD * 3];
        const d_y = vertices[indexD * 3 + 1];
        const d_z = vertices[indexD * 3 + 2];

        // if (Math.abs(a_y - b_y) < Math.abs(a_x - b_x)) {
        //   return [
        //     new THREE.Vector2(0, 0),
        //     new THREE.Vector2(1, 0),
        //     new THREE.Vector2(1, 1),
        //     new THREE.Vector2(0, 1)
        //   ];
        // } else {
        return [
          new THREE.Vector2(0, 0),
          new THREE.Vector2(1, 0),
          new THREE.Vector2(1, 1),
          new THREE.Vector2(0, 1)
        ];
        // }
      }
    };
    const height = 10;
    const shape = new THREE.Shape();
    coordinates[0].forEach((coor, index) => {
      const v3 = layer.coordinateToVector3([coor[0], coor[1]], height).sub(this.centerPt);
      if (index === 0) {
        shape.moveTo(v3.x, v3.y);
      } else {
        shape.lineTo(v3.x, v3.y);
      }
    });
    const v3end = layer
      .coordinateToVector3([coordinates[0][0][0], coordinates[0][0][1]], height)
      .sub(this.centerPt);
    shape.lineTo(v3end.x, v3end.y);
    const buildingheight = props[options.heightKey]
      ? layer.distanceToVector3(
          props[options.heightKey] * options.heightVal,
          props[options.heightKey] * options.heightVal
        ).x
      : 0;
    const extrudeSettings = {
      steps: 1,
      depth: buildingheight,
      bevelEnabled: false,
      bevelThickness: 1,
      bevelSize: 1,
      bevelOffset: 0,
      bevelSegments: 1,
      UVGenerator: WorldUVGenerator
    };

    return new THREE.ExtrudeGeometry(shape, extrudeSettings);
  }

  setMaterial(mat) {
    this.getObject3d().material = mat;
    this.buildingMaterial = mat;
  }

  setBuildingHeight(value) {
    const { options } = this;
    const opts = maptalks.Util.extend(this.options.options, value);
    this.buildingGeometry = this.createGeometry(
      options.coordinates,
      options.props,
      opts,
      options.viewer.threeLayer
    );
    this.object3d.geometry = this.buildingGeometry;
  }

  setBuildingZ(opt) {
    const { options } = this;
    const opts = maptalks.Util.extend(options.options, opt);
    const propsHeight = options.props[opts.altitudeAddkey]
      ? parseFloat(options.props[opts.altitudeAddkey], 10)
      : 0;
    const z = options.layer.distanceToVector3(
      opts.altitude + propsHeight,
      opts.altitude + propsHeight
    ).x;
    const position = options.layer.coordinateToVector3(options.polygon.getCenter(), z);
    this.getObject3d().position.copy(position);
  }

  // _animation() {
  //   const wall = this.getObject3d();
  //   const { speed } = this.getOptions();
  //   wall.material.uniforms.time.value += speed / 1000;
  // }
}
