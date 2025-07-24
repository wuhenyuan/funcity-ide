/* eslint-disable */

import { Modifier } from './Modifier';

// 模拟 TypeScript enum 的写法（使用对象常量）
export const ModifierBitFlags = {
  ACCELERATION: 1 << 0,
  DRAG: 1 << 1,
  SIMPLEX_NOISE: 1 << 2,
  ATTRACTOR: 1 << 3
};

export class DragModifier extends Modifier {
  constructor(value) {
    super(value, 'uModDrag');

    this.bitFlag = ModifierBitFlags.DRAG;
    this.defines = {
      MOD_DRAG: true
    };
  }
}
