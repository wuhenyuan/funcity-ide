/* eslint-disable */

import { Vector3 } from 'three';
import { Modifier } from './Modifier';
// bit-flags.js
export const ModifierBitFlags = {
  ACCELERATION: 1 << 0,
  DRAG: 1 << 1,
  SIMPLEX_NOISE: 1 << 2,
  ATTRACTOR: 1 << 3
};

export class SimplexNoiseModifier extends Modifier {
  constructor(value, scale = new Vector3(1, 1, 1)) {
    super(value, 'uModNoiseParams');

    this.bitFlag = ModifierBitFlags.SIMPLEX_NOISE;

    this.defines = {
      MOD_SIMPLEX_NOISE: true
    };

    this.uniforms.uModNoiseScale = {
      value: scale
    };
  }

  // Helper alias: get/set params <=> value (Vector4)
  get params() {
    return this.value;
  }

  set params(v) {
    this.value = v;
  }

  // Helper alias: get/set scale <=> uModNoiseScale.value (Vector3)
  get scale() {
    return this.uniforms.uModNoiseScale.value;
  }

  set scale(v) {
    this.uniforms.uModNoiseScale.value = v;
  }

  update(deltaTime, runTime) {
    this.params.x = runTime * 0.1;
  }
}
