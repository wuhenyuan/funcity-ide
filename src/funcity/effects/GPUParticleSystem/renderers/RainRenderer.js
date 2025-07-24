/* eslint-disable */

import {
  AdditiveBlending,
  BoxGeometry,
  BufferGeometry,
  CylinderGeometry,
  DoubleSide,
  DynamicDrawUsage,
  InstancedBufferAttribute,
  InstancedMesh,
  Matrix4,
  Mesh,
  PlaneGeometry,
  ShaderMaterial,
  SphereGeometry,
  Vector2,
  Vector3
} from 'three';

// eslint-disable-next-line import/extensions
import GPUParticleSystem from '../GPUParticleSystem.js';
import { MeshBasicMaterial } from '../materials/RainMeshBasicMateria.js';

// eslint-disable-next-line import/prefer-default-export
export class RainRenderer {
  constructor(compute, texture, camera) {
    this.compute = compute;
    this.camera = camera;

    // 粒子基础几何体（小平面）
    const baseGeometry = new PlaneGeometry(0.4, 1.6, 1, 1);
    // const baseGeometry = new CylinderGeometry(1, 1, 16, 3, 1, true);
    // const baseGeometry = new SphereGeometry(3, 16, 16); // 小球（半径 0.05）
    baseGeometry.attributes.uv.needsUpdate = true;
    console.log('baseGeometry', baseGeometry);
    this.geometry = baseGeometry;
    this.worldOffset = new Vector3(0, 0, 0);

    const material2 = new MeshBasicMaterial(texture);
    this.material = material2;

    this.mesh = new InstancedMesh(this.geometry, this.material, compute.particleCount);
    this.mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    this.mesh.frustumCulled = false;

    // 随机旋转角度
    this.rotationAngles = new Float32Array(compute.particleCount);
    this.generateRandomRotations();

    this.dummyMatrix = new Matrix4();
    this.dummyPosition = new Vector3();

    this.updateBufferAttributes();
    // this.applyInitialRotations(); // 可选调用
  }

  generateRandomRotations() {
    for (let i = 0; i < this.compute.particleCount; i++) {
      this.rotationAngles[i] = Math.random() * Math.PI * 2;
    }
  }

  applyInitialRotations() {
    const positionAttr = this.compute.bufferAttributes.position;

    if (!positionAttr || positionAttr.length / 3 !== this.mesh.count) {
      console.error('Position attribute does not match instance count!');
      return;
    }

    for (let i = 0; i < this.mesh.count; i++) {
      const rotationAngle = this.rotationAngles[i];
      const rotationMatrix = new Matrix4().makeRotationY(rotationAngle);
      this.dummyMatrix.multiply(rotationMatrix);
      this.mesh.setMatrixAt(i, this.dummyMatrix);
    }

    this.mesh.instanceMatrix.needsUpdate = true;
    console.log('Initial matrices applied with random rotations.');
  }

  updateTextureUniforms() {
    this.material.uniforms.tPosition.value = this.compute.tPositionTexture;
    this.material.uniforms.tVelocity.value = this.compute.tVelocityTexture;
    this.material.uniforms.tSpawn.value = this.compute.tSpawnTexture;
  }

  updateBufferAttributes() {
    const uvAttr = this.compute.bufferAttributes.uvs;
    if (!uvAttr || uvAttr.length / 2 !== this.mesh.count) {
      console.error('UV attribute does not match instance count!');
    }

    this.mesh.geometry.setAttribute('particleUV', new InstancedBufferAttribute(uvAttr, 2));
    this.mesh.geometry.setAttribute(
      'rotationAngle',
      new InstancedBufferAttribute(this.rotationAngles, 1)
    );

    this.mesh.geometry.attributes.rotationAngle.needsUpdate = true;
    this.mesh.geometry.attributes.particleUV.needsUpdate = true;
  }

  update(deltaTime, runTime, rainStrength = 1.0) {
    if (this.material && this.material.uniforms && this.geometry) {
      this.material.uniforms.uTime.value.set(deltaTime, runTime);
      this.updateTextureUniforms();
      this.material.uniforms.rainStrength.value = rainStrength;
    }
  }
}
