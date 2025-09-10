//@ts-nocheck
import { useThreeLayer } from '@/v3/utils/contextUtils';
import { Coordinate } from 'maptalks-gl';
import { ThreeLayer } from 'maptalks.three';
import { Vector2, Vector3 } from 'three';
import { EntityComponent } from '../../core/component';

const _vec3 = new Vector3();

export class GeoPosition extends EntityComponent {
  _needSync = false;
  _coordinate = new Vector2();

  _threeLayer: ThreeLayer;

  get threeLayer() {
    this._threeLayer ??= useThreeLayer(this.entity);
    return this._threeLayer;
  }

  setCoordinate(coord: Coordinate | [number, number], altitude = 0) {
    this._coordinate.x = coord[0];
    this._coordinate.y = coord[1];

    this.threeLayer.coordinateToVector3(coord, 0, _vec3);

    this.entity.position.x = _vec3.x;
    this.entity.position.y = _vec3.y;
  }

  getCoordinate() {
    return this._coordinate;
  }

  setAltitude(altitude) {}
}
