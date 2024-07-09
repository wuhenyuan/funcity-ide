/* eslint-disable no-param-reassign */
import * as maptalks from 'maptalks';
import { BaseObject } from 'maptalks.three';
import * as THREE from '../../../lib/three144';

// default values
const OPTIONS = {
  radius: 5,
  altitude: 0,
  offset: { x: 0, y: 0 }
};

export default class Tube extends BaseObject {
  constructor(lineString, options, material, layer) {
    const center = lineString.getCenter();
    options = maptalks.Util.extend({}, OPTIONS, options, {
      layer,
      lineString,
      coordinates: center
    });
    super();
    // Initialize internal configuration
    // https://github.com/maptalks/maptalks.three/blob/1e45f5238f500225ada1deb09b8bab18c1b52cf2/src/BaseObject.js#L135
    this._initOptions(options);
    const { altitude, radius } = options;
    const centerPt = layer.coordinateToVector3(center);
    const pts = lineString.getCoordinates().map((c) => {
      const pt = layer.coordinateToVector3(c);
      pt.sub(centerPt);
      const alt = c.z;
      if (alt) {
        pt.z = layer.altitudeToVector3(alt).x;
      }
      return pt;
    });
    const curve = new THREE.CatmullRomCurve3(pts);

    // const points = curve.getPoints(pts.length);
    // generate geometry
    const r = layer.distanceToVector3(radius, radius).x;
    const geometry = new THREE.TubeGeometry(curve, pts.length * 10, r, 10, false);

    // Initialize internal object3d
    // https://github.com/maptalks/maptalks.three/blob/1e45f5238f500225ada1deb09b8bab18c1b52cf2/src/BaseObject.js#L140
    this._createMesh(geometry, material);

    // set object3d position
    const z = layer.altitudeToVector3(altitude, altitude).x;
    centerPt.z = z;
    this.getObject3d().position.copy(centerPt);
    // this.getObject3d().rotation.x = -Math.PI;
  }

  _animation() {
    if (this.object3d.material.map) {
      this.object3d.material.map.offset.x += this.options.offset.x;
      this.object3d.material.map.offset.y += this.options.offset.y;
    }
  }
}
