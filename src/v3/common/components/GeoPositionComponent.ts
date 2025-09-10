//@ts-nocheck
import { useThreeLayer } from '@/v3/utils/contextUtils';
import { Coordinate } from 'maptalks-gl';
import { Vector2, Vector3 } from 'three';
import { EntityComponent } from '../../core/component';

const _vec3 = new Vector3();
const _coord = new Coordinate(0, 0);

export class GeoPositionComponent extends EntityComponent {
  _needSync = false;
  _coordinate = new Coordinate(0, 0);

  setCoordinate(coord: Coordinate, altitude = 0) {
    const threeLayer = useThreeLayer();

    this._coordinate.set(coord.x, coord.y);
    threeLayer.coordinateToVector3(coord, 0, _vec3);

    this.entity.position.x = _vec3.x;
    this.entity.position.y = _vec3.y;
  }

  getCoordinate() {
    return this._coordinate;
  }

  setAltitude(altitude) {}
}
