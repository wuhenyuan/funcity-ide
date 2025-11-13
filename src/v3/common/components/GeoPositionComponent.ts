import { Coordinate } from 'maptalks-gl';
import { Vector2, Vector3 } from 'three';
import { EntityComponent } from '../../core/component';
import { useThreeLayer } from '../../core/plugins/maptalksPlugin';

const _vec3 = new Vector3();
const _coord = new Coordinate(0, 0);

export class GeoPositionComponent extends EntityComponent {
  _needSync = false;
  _coordinate = new Coordinate(0, 0);
  _vector3 = new Vector3();

  setCoordinate(coord: Coordinate, altitude = 0) {
    const threeLayer = useThreeLayer();

    this._coordinate.set(coord.x, coord.y);
    threeLayer.coordinateToVector3(coord, 0, _vec3);
    const z = threeLayer.altitudeToVector3(altitude, altitude).x;
    this.entity.position.x = _vec3.x;
    this.entity.position.y = _vec3.y;
    this.entity.position.z = z;
    this._vector3.set(_vec3.x, _vec3.y, z);
  }

  getCoordinate() {
    return this._coordinate;
  }

  getVector3() {
    return this._vector3;
  }

  setAltitude(altitude) {}
}
