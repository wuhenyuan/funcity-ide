/* eslint-disable */

import { Material, Vector2, Vector3, Vector4 } from 'three';
import { RandomDistribution } from './distributions/RandomDistribution.js';
import { BoxDistribution } from './distributions/BoxDistribution.js';
// import { SphereDistribution } from './distributions/SphereDistribution.js';
import { TextureName } from './constants/textures.js';
import { Modifier } from './modifiers/Modifier.js';
import { Modifiers } from './modifiers/Modifiers';
import GPUParticleSystem from './GPUParticleSystem.js';

let ID = 0;

// eslint-disable-next-line import/prefer-default-export
export class Emitter {
  constructor(spawnRate, burstRate, maxAge) {
    this.id = ID++;
    this.active = true;
    this.time = 0;
    this.particleCountChanged = false;

    this.spawn = {
      spawnRate: 1,
      burstRate: 1,
      maxAge: 1
    };

    this.positionInitial = {
      origin: new Vector3(0, 0, 0), // 发射器的原点位置
      distribution: new BoxDistribution(
        new Vector3(0, 0, 0), // 分布范围的最小点
        new Vector3(0, 0, 0) // 分布范围的最大点
      )
    };

    this.velocityInitial = {
      origin: new Vector3(0, 0, 0),
      distribution: new BoxDistribution(new Vector3(0, 0, 0), new Vector3(0, 0, 0))
    };

    this.velocityModifiers = new Modifiers();

    this.uniforms = {
      uActivationWindow: { value: new Vector2(0, 0) },
      uEmitterIndexRange: { value: new Vector2(0, 0) },
      uSpawnValue: { value: new Vector4(0, 0, 0, 0) }
    };

    this.tempNoiseParams = new Vector4(124, 0.05, 100.0, 0.0);
    this.tempNoiseScale = new Vector3(10.0, 75.0, 10.0);
    this.activationWindow = null;

    this.spawnRate = spawnRate;
    this.burstRate = burstRate;
    this.maxAge = maxAge;

    console.log('emitter:', this);
  }

  get spawnRate() {
    return this.uniforms.uSpawnValue.value.x;
  }

  set spawnRate(rate) {
    this.uniforms.uSpawnValue.value.x = Math.max(0.01, rate);
    this.updateParticleCount();
  }

  get burstRate() {
    return this.uniforms.uSpawnValue.value.y;
  }

  set burstRate(rate) {
    this.uniforms.uSpawnValue.value.y = Math.max(1, rate);
    this.updateParticleCount();
  }

  get maxAge() {
    return this.uniforms.uSpawnValue.value.z;
  }

  set maxAge(age) {
    this.uniforms.uSpawnValue.value.z = Math.max(0.01, age);
    this.updateParticleCount();
  }

  get particleCount() {
    return this.uniforms.uSpawnValue.value.w;
  }

  set particleCount(count) {
    this.uniforms.uSpawnValue.value.w = count;
  }

  updateParticleCount() {
    const previousParticleCount = this.particleCount;
    this.particleCount = Math.max(
      4,
      Math.ceil(this.spawnRate) * Math.ceil(this.burstRate) * Math.ceil(this.maxAge)
    );
    this.particleCountChanged = previousParticleCount !== this.particleCount;
  }

  get uniformsMap() {
    const velocityModifierUniforms = {
      uNoiseParams: this.tempNoiseParams,
      uNoiseScale: this.tempNoiseScale
    };

    return {
      [TextureName.SPAWN]: {
        uSpawnRate: this.activationWindow?.spawnRate,
        uBurstRate: this.activationWindow?.burstRate,
        uMaxAge: this.activationWindow?.maxAge,
        uEmitterActive: this.active
      },
      [TextureName.VELOCITY]: {
        uInitialValue: this.velocityInitial.origin,
        uDistributionMin: this.velocityInitial.distribution?.min,
        uDistributionMax: this.velocityInitial.distribution?.max,
        ...velocityModifierUniforms
      },
      [TextureName.POSITION]: {
        uInitialOrigin: this.positionInitial.origin,
        uDistributionMin: this.positionInitial.distribution?.min,
        uDistributionMax: this.positionInitial.distribution?.max
      }
    };
  }

  get defines() {
    return {};
  }

  addVelocityModifier(modifier, gpuParticleSystem) {
    this.velocityModifiers.add(modifier);
    gpuParticleSystem.emitterStore.updateEmitterIndices();
    gpuParticleSystem.emitterStore.assignModifierDefines();
    gpuParticleSystem.emitterStore.assignModifierUniforms();

    const mat = gpuParticleSystem.dataTextureVariables[TextureName.VELOCITY]?.material;
    mat.defines = {
      ...mat.defines,
      ...gpuParticleSystem.emitterStore.defines[TextureName.VELOCITY]
    };

    Object.keys(gpuParticleSystem.emitterStore.uniformsVelocity).forEach((key) => {
      const uniform = gpuParticleSystem.emitterStore.uniformsVelocity[key];
      mat.uniforms[key] = uniform;
    });

    console.log('gpuParticleSystem', gpuParticleSystem);
  }

  setIndexRange(startIndex) {
    this.uniforms.uEmitterIndexRange.value.set(startIndex, startIndex + this.particleCount - 1);
    this.particleCountChanged = false;
  }

  update(deltaTime, runTime, totalParticleCount) {
    this.velocityModifiers.update(deltaTime, runTime);
  }
}
