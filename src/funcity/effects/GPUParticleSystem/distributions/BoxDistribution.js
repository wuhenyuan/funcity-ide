/* eslint-disable */

import { Vector3 } from 'three';
import { Distribution, DistributionType } from './Distribution.js';

export class BoxDistribution extends Distribution {
  constructor(min, max) {
    super(min, max);
    this.type = DistributionType.BOX;
  }
}
