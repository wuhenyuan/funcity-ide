/* eslint-disable */

import { Distribution } from './Distribution';

export class RandomDistribution extends Distribution {
  constructor(min, max) {
    super(min, max);
    this.min = min;
    this.max = max;
  }
}
