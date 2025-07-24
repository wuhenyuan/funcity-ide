/* eslint-disable */

import { Vector3 } from 'three';
import { Modifier } from './Modifier.js';

export const ModifierBitFlags = {
  ACCELERATION: 1 << 0, // 1
  DRAG: 1 << 1, // 2
  SIMPLEX_NOISE: 1 << 2, // 4
  ATTRACTOR: 1 << 3 // 8
};

export class AccelerationModifier extends Modifier {
  constructor(value) {
    // 调用父类构造函数，传入值和 uniform 名称
    super(value, 'uModAcceleration');

    // 标记该 modifier 的类型为 acceleration
    this.bitFlag = ModifierBitFlags.ACCELERATION;

    // 定义用于 shader 的宏
    this.defines = {
      MOD_ACCELERATION: true
    };
  }
}
