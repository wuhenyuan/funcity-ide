/* eslint-disable */

import {
  DataTexture,
  HalfFloatType,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  Scene,
  Texture,
  Vector2,
  WebGLRenderer
} from 'three';

import { GPUComputationRenderer } from 'three/examples/jsm/Addons.js';
import spawnFragmentShader from './shaders/spawn-fragment.glsl';
import velocityFragmentShader from './shaders/velocity-fragment.glsl';
import positionFragmentShader from './shaders/position-fragment.glsl';

import { EmitterStore } from './EmitterStore';

export const TextureName = {
  POSITION: 'position',
  VELOCITY: 'velocity',
  SPAWN: 'spawn'
};

export const TextureUniformName = {
  [TextureName.POSITION]: 'tPosition',
  [TextureName.VELOCITY]: 'tVelocity',
  [TextureName.SPAWN]: 'tSpawn'
};

export default class GPUParticleSystem {
  constructor(webGLRenderer) {
    this.webGLRenderer = webGLRenderer;
    this.emitterStore = new EmitterStore();
    this.textureSize = 1;
    this.force2PowerTextureSize = false;
    this.bufferAttributes = {
      positions: null,
      uvs: null
    };
    this.dataTextures = {
      [TextureName.POSITION]: null,
      [TextureName.VELOCITY]: null,
      [TextureName.SPAWN]: null
    };
    this.dataTextureVariables = {
      [TextureName.POSITION]: null,
      [TextureName.VELOCITY]: null,
      [TextureName.SPAWN]: null
    };
    this.debugPlanes = {
      [TextureName.POSITION]: null,
      [TextureName.VELOCITY]: null,
      [TextureName.SPAWN]: null
    };
    this.commonUniforms = {
      uTime: { value: new Vector2() },
      uEmitterIndexRange: this.emitterStore.uniformsSpawn.uEmitterIndexRange
    };
  }

  initialise() {
    this.gpuCompute = new GPUComputationRenderer(
      this.textureSize,
      this.textureSize,
      this.webGLRenderer
    );
    if (this.webGLRenderer.capabilities.isWebGL2 === false) {
      this.gpuCompute.setDataType(HalfFloatType);
    }
    this.createDataTextures();
    this.createDataTextureVariables();
    this.setVariableDependencies();
    this.setDataTextureUniforms();
    this.setDataTextureDefines();
    this.gpuCompute.init();
  }

  createDataTextures() {
    const positionTex = this.gpuCompute.createTexture();
    const velocityTex = this.gpuCompute.createTexture();
    const spawnTex = this.gpuCompute.createTexture();

    this.dataTextures[TextureName.POSITION] = positionTex;
    this.dataTextures[TextureName.VELOCITY] = velocityTex;
    this.dataTextures[TextureName.SPAWN] = spawnTex;

    const tPosition = positionTex.image.data;
    const tVelocity = velocityTex.image.data;
    const tSpawn = spawnTex.image.data;

    for (let i = 0; i < tPosition.length; i += 4) {
      const particleIndex = i / 4;
      const emitter = this.emitterStore.store.find((e) => {
        const start = e.uniforms.uEmitterIndexRange.value.x;
        const end = e.uniforms.uEmitterIndexRange.value.y;
        return particleIndex >= start && particleIndex <= end;
      });
      tPosition[i + 0] = 0;
      tPosition[i + 1] = 0;
      tPosition[i + 2] = 0;
      tPosition[i + 3] = 0;

      tVelocity[i + 0] = 0;
      tVelocity[i + 1] = 0;
      tVelocity[i + 2] = 0;
      tVelocity[i + 3] = 0;

      tSpawn[i + 0] = 0;
      tSpawn[i + 1] = emitter ? emitter.maxAge : 1;
      tSpawn[i + 2] = 0;
      tSpawn[i + 3] = particleIndex;
    }
  }

  createDataTextureVariables() {
    this.dataTextureVariables[TextureName.SPAWN] = this.gpuCompute.addVariable(
      TextureUniformName[TextureName.SPAWN],
      spawnFragmentShader,
      this.dataTextures[TextureName.SPAWN]
    );
    this.dataTextureVariables[TextureName.VELOCITY] = this.gpuCompute.addVariable(
      TextureUniformName[TextureName.VELOCITY],
      velocityFragmentShader,
      this.dataTextures[TextureName.VELOCITY]
    );
    this.dataTextureVariables[TextureName.POSITION] = this.gpuCompute.addVariable(
      TextureUniformName[TextureName.POSITION],
      positionFragmentShader,
      this.dataTextures[TextureName.POSITION]
    );
  }

  setVariableDependencies() {
    const { POSITION, VELOCITY, SPAWN } = TextureName;
    const spawn = this.dataTextureVariables[SPAWN];
    const velocity = this.dataTextureVariables[VELOCITY];
    const position = this.dataTextureVariables[POSITION];

    this.gpuCompute.setVariableDependencies(spawn, [spawn]);
    this.gpuCompute.setVariableDependencies(velocity, [position, velocity, spawn]);
    this.gpuCompute.setVariableDependencies(position, [position, velocity, spawn]);
  }

  setDataTextureUniforms() {
    const spawnUniforms = this.dataTextureVariables[TextureName.SPAWN].material.uniforms;
    const velocityUniforms = this.dataTextureVariables[TextureName.VELOCITY].material.uniforms;
    const positionUniforms = this.dataTextureVariables[TextureName.POSITION].material.uniforms;

    Object.assign(spawnUniforms, this.emitterStore.uniformsSpawn);
    Object.assign(velocityUniforms, this.emitterStore.uniformsVelocity);
    Object.assign(positionUniforms, this.emitterStore.uniformsPosition);

    Object.entries(this.commonUniforms).forEach(([key, val]) => {
      spawnUniforms[key] = velocityUniforms[key] = positionUniforms[key] = val;
    });
  }

  setDataTextureDefines() {
    this.dataTextureVariables[TextureName.VELOCITY].material.defines = {
      ...(this.dataTextureVariables[TextureName.VELOCITY].material.defines || {}),
      ...this.emitterStore.defines[TextureName.VELOCITY]
    };
  }

  get particleCount() {
    return this.textureSize * this.textureSize;
  }

  get tPositionTexture() {
    return this.gpuCompute.getCurrentRenderTarget(this.dataTextureVariables[TextureName.POSITION])
      .texture;
  }

  get tVelocityTexture() {
    return this.gpuCompute.getCurrentRenderTarget(this.dataTextureVariables[TextureName.VELOCITY])
      .texture;
  }

  get tSpawnTexture() {
    return this.gpuCompute.getCurrentRenderTarget(this.dataTextureVariables[TextureName.SPAWN])
      .texture;
  }

  setUVBufferAttribute() {
    if (
      this.bufferAttributes.uvs instanceof Float32Array &&
      this.particleCount * 2 === this.bufferAttributes.uvs.length
    ) {
      return;
    }

    const count = this.particleCount;
    const { textureSize } = this;
    const uvs = new Float32Array(count * 2);

    for (let i = 0; i < count; ++i) {
      const x = (i % textureSize) / textureSize;
      const y = Math.floor(i / textureSize) / textureSize;
      const i2 = i * 2;

      uvs[i2] = x;
      uvs[i2 + 1] = y;
    }

    this.bufferAttributes.uvs = uvs;
  }

  setTextureSize(size) {
    let s = size;
    if (this.force2PowerTextureSize) {
      s = Math.pow(2, Math.ceil(Math.log(s) / Math.log(2)));
    }
    this.textureSize = s;
    this.initialise();
  }

  addEmitter(emitter) {
    this.emitterStore.add(emitter);
    this.setTextureSize(this.emitterStore.requiredTextureSize);
    this.gpuCompute.variables.forEach((v) => {
      v.material.defines.EMITTER_COUNT = this.emitterStore.store.length;
    });
  }

  addDebugPlanesToScene(scene, size = 50) {
    let posX = size;
    const hasDebugPlanes = Object.values(this.debugPlanes).every((d) => d instanceof Mesh);
    if (hasDebugPlanes) return;
    Object.keys(this.debugPlanes).forEach((k) => {
      const key = k;
      const debugPlane = new Mesh(
        new PlaneGeometry(size, size),
        new MeshBasicMaterial({ color: 0x999999 })
      );
      debugPlane.position.x = posX;
      scene.add(debugPlane);
      this.debugPlanes[key] = debugPlane;
      posX -= size;
    });
  }

  setPositionBufferAttribute() {
    if (
      this.bufferAttributes.position instanceof Float32Array &&
      this.particleCount * 3 === this.bufferAttributes.position.length
    ) {
      return;
    }

    this.bufferAttributes.position = new Float32Array(this.particleCount * 3);
  }

  removeDebugPlanes(scene) {
    Object.entries(this.debugPlanes).forEach(([k, plane]) => {
      if (plane) scene.remove(plane);
      this.debugPlanes[k] = null;
    });
  }

  update(deltaTime, runTime) {
    this.commonUniforms.uTime.value.set(deltaTime, runTime);
    this.emitterStore.update(deltaTime, runTime);
    // 我自己加的
    if (!this.gpuCompute) return;
    this.gpuCompute.compute();
    Object.entries(this.debugPlanes).forEach(([k, mesh]) => {
      if (!mesh) return;
      mesh.material.map = this.gpuCompute.getCurrentRenderTarget(
        this.dataTextureVariables[k]
      ).texture;
    });
  }
}
