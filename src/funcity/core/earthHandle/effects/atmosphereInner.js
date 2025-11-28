/*
 * @Author: your name
 * @Date: 2022-02-24 17:49:16
 * @LastEditTime: 2022-02-25 17:02:10
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \bimapdev\src\ftmap\threeEarthComponent\atmosphereInner.js
 */
import { Color, ShaderMaterial, SphereGeometry, Mesh, NormalBlending } from 'three';

class AtmosphereInner {
  constructor() {
    this.baseConfig = { radius: 150, color: '#3DB7F8', opacity: 1 }; // 默认参数
    this.inRadius = this.baseConfig.radius;
  }

  initMaterial(color, opacity) {
    const vertexShader = [
      'varying vec3 vVertexWorldPosition;',
      'varying vec3 vVertexNormal;',
      'varying vec4 vFragColor;',
      'void main(){',
      ' vVertexNormal = normalize(normalMatrix * normal);',
      ' vVertexWorldPosition  = (modelMatrix * vec4(position, 1.0)).xyz;',
      ' // set gl_Position',
      ' gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
      '}'
    ].join('\n');
    const fragmentShader = [
      'uniform vec3 glowColor;',
      'uniform float  division;',
      'uniform float  coeficient;',
      'uniform float  opacity;',
      'uniform float  power;',
      'uniform float  scale;',
      'varying vec3 vVertexNormal;',
      'varying vec3 vVertexWorldPosition;',
      'varying vec4 vFragColor;',
      'void main(){',
      ' vec3 worldVertexToCamera= cameraPosition - vVertexWorldPosition;',
      ' vec3 viewCameraToVertex = (viewMatrix * vec4(worldVertexToCamera, 0.0)).xyz;',
      ' viewCameraToVertex  = normalize(viewCameraToVertex);',
      ' float intensity   = coeficient + dot(vVertexNormal, viewCameraToVertex);',
      ' if(intensity < division){ discard;}',
      ' intensity = intensity / division * scale;',
      ' intensity = pow(intensity, power);',
      ' gl_FragColor = vec4(glowColor, opacity*(1.0 - intensity));',
      '}'
    ].join('\n');
    this.material_glow_out = new ShaderMaterial({
      uniforms: {
        division: {
          type: 'f',
          value: 0.7
        },
        coeficient: {
          type: 'f',
          value: 1e-4
        },
        power: {
          type: 'f',
          value: 5
        },
        scale: {
          type: 'f',
          value: 0.85
        },
        glowColor: {
          type: 'c',
          value: new Color(color)
        },
        opacity: {
          type: 'f',
          value: opacity
        }
      },
      vertexShader,
      fragmentShader,
      blending: NormalBlending,
      transparent: true,
      depthWrite: false,
      depthTest: false
    });
    this.material_glow = new ShaderMaterial({
      uniforms: {
        division: {
          type: 'f',
          value: 0.5
        },
        coeficient: {
          type: 'f',
          value: 1e-4
        },
        power: {
          type: 'f',
          value: 25
        },
        scale: {
          type: 'f',
          value: 1
        },
        glowColor: {
          type: 'c',
          value: new Color(color)
        },
        opacity: {
          type: 'f',
          value: opacity
        }
      },
      vertexShader,
      fragmentShader,
      blending: NormalBlending,
      transparent: true,
      depthWrite: false,
      depthTest: false
    });
  }

  createAtmosphereInner(option) {
    const options = option || this.baseConfig;
    this.inRadius = options.radius;
    this.initMaterial(options.color, options.opacity);
    const geometry = new SphereGeometry(this.inRadius, 64, 64);
    const glowOutMesh = new Mesh(geometry, this.material_glow_out);
    glowOutMesh.scale.set(1.04, 1.04, 1.04);
    glowOutMesh.name = 'glowOutMeshInner';
    // glowOutMesh.visible = show;
    const glowMesh = new Mesh(geometry, this.material_glow);
    glowMesh.name = 'glowMeshInner';
    return [glowOutMesh];
  }
}

export default AtmosphereInner;
