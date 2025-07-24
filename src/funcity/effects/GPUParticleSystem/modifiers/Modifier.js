// import { IUniform } from 'three';
/* eslint-disable */

export class Modifier {
  constructor(value, uniformName) {
    this.defines = {};
    this.uniforms = {};
    this.bitFlag = 0;
    this.uniformValue = { value };
    this.uniformName = uniformName;
    this.uniforms[this.uniformName] = this.uniformValue;
  }

  get value() {
    return this.uniformValue.value;
  }

  set value(v) {
    this.uniformValue.value = v;
  }

  update(deltaTime, runTime) {
    // 可在子类中重写
  }
}
