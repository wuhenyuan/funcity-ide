/* eslint-disable */

import {
  ShaderMaterial,
  FrontSide,
  Vector2,
  Texture,
  UniformsLib,
  UniformsUtils,
  AdditiveBlending,
  Color
} from 'three';

import drawVertexShader from '../shaders/snowPointsMaterialShader/points-draw-vertex.glsl';
import drawFragmentShader from '../shaders/snowPointsMaterialShader/points-draw-fragment.glsl';

// eslint-disable-next-line import/prefer-default-export
export class SnowPointsMaterial extends ShaderMaterial {
  constructor(texture) {
    const uniforms = UniformsUtils.merge([
      {
        tPosition: { value: null },
        tVelocity: { value: null },
        tSpawn: { value: null },
        uTime: { value: new Vector2() },
        tDiffuse: { value: null },
        map: { value: texture },
        dColor: { value: new Color(32, 36, 48) },
        opacityFactor: { value: 0.2 },
        snowStrength: { value: 1.0 }
      },
      UniformsLib.lights
    ]);

    super({
      uniforms,
      vertexShader: drawVertexShader,
      fragmentShader: drawFragmentShader,
      blending: AdditiveBlending,
      depthTest: true,
      depthWrite: false,
      transparent: true,
      vertexColors: false,
      lights: true,
      side: FrontSide
    });

    this.uniforms = uniforms;
    this.extensions.drawBuffers = false;
  }

  updateTextures(tPosition, tVelocity, tSpawn) {
    this.uniforms.tPosition.value = tPosition;
    this.uniforms.tVelocity.value = tVelocity;
    this.uniforms.tSpawn.value = tSpawn;
  }
}
