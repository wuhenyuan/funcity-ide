/* eslint-disable */

import { BufferAttribute, BufferGeometry, Points, Vector3 } from 'three';

import GPUParticleSystem from '../GPUParticleSystem';
import { SnowPointsMaterial } from '../materials/SnowPointsMaterial';

// eslint-disable-next-line import/prefer-default-export
export class SnowRenderer {
  constructor(compute, texture) {
    this.compute = compute;
    this.geometry = new BufferGeometry();
    this.material = new SnowPointsMaterial(texture);

    this.mesh = new Points(this.geometry, this.material);
    this.mesh.matrixAutoUpdate = false;
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;

    this.worldOffset = new Vector3(0, 0, 0); // 世界坐标偏移量

    this.updateBufferAttributes();
  }

  updateTextureUniforms(snowStrength) {
    this.material.uniforms.snowStrength.value = snowStrength;

    this.material.updateTextures(
      this.compute.tPositionTexture,
      this.compute.tVelocityTexture,
      this.compute.tSpawnTexture
    );
  }

  // Call this if adding a new emitter after creating an instance of this class.
  updateBufferAttributes() {
    const positionAttr = this.compute.bufferAttributes.position;
    const uvAttr = this.compute.bufferAttributes.uvs;

    this.geometry.setAttribute('position', new BufferAttribute(positionAttr, 3));
    this.geometry.setAttribute('uv', new BufferAttribute(uvAttr, 2));
  }

  update(_deltaTime, _runTime, snowStrength = 1.0) {
    this.updateTextureUniforms(snowStrength);
  }
}
