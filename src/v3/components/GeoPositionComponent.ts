import { ThreeLayer } from 'maptalks.three';
import { EntityComponent } from '../core/component';

export class GeoPosition extends EntityComponent {
  _needSync = false;
  _coord = [0, 0, 0];

  threeLayer: ThreeLayer;

  onStart(): void {}
}
