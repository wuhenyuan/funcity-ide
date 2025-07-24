/* eslint-disable */

import { Vector3 } from 'three';

// 用普通对象代替 enum
export const DistributionType = {
  NONE: 0,
  RANDOM: 1,
  BOX: 2,
  SPHERE: 3,
  LINE: 4
};

export class Distribution {
  constructor(min, max) {
    this.min = min;
    this.max = max;
    this.type = DistributionType.NONE;
  }
}
