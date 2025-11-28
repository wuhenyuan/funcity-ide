/* eslint-disable no-shadow */
/*
 * @Author: your name
 * @Date: 2022-02-17 14:43:21
 * @LastEditTime: 2022-03-28 16:12:14
 * @LastEditors: cy
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \bimapdev\src\ftmap\threeEarthComponent\atmosphere.js
 */
import { Color, ShaderMaterial, SphereGeometry, Mesh, AdditiveBlending } from 'three';

// 大气层 泛光
class Atmosphere {
  constructor() {
    this.baseConfig = { radius: 200, color: '#7392EB', opacity: 1 }; // 默认参数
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
      'uniform float  opacity;',
      'uniform float  division;',
      'uniform float  coeficient;',
      'uniform float  power;',
      'uniform float  scale;',
      'varying vec3 vVertexNormal;',
      'varying vec3 vVertexWorldPosition;',
      'varying vec4 vFragColor;',
      'void main(){',
      ' vec3 worldVertexToCamera= cameraPosition - vVertexWorldPosition;',
      ' vec3 viewCameraToVertex = (viewMatrix * vec4(worldVertexToCamera, 0.1)).xyz;',
      ' viewCameraToVertex  = normalize(viewCameraToVertex);',
      ' float intensity   = coeficient + dot(vVertexNormal, viewCameraToVertex);',
      ' if(intensity > division){ discard;}',
      ' intensity = intensity / division * scale;',
      ' intensity = pow(intensity, power);',
      // // 小于某个阈值的直接不要
      // 'if (intensity <= 0.1) {',
      // '    discard;',
      // '}',
      ' float addcolor = intensity * 3.;',
      ' gl_FragColor = vec4(vec3(glowColor.x+addcolor,glowColor.y+addcolor,glowColor.z+addcolor), opacity*intensity);',
      '}'
    ].join('\n');
    const materialColor = new Color(color);
    this.material_glow_out = new ShaderMaterial({
      uniforms: {
        division: {
          type: 'f',
          value: 0.3
        },
        coeficient: {
          type: 'f',
          value: -1e-4
        },
        power: {
          type: 'f',
          value: 6
        },
        scale: {
          type: 'f',
          value: 0.85
        },
        glowColor: {
          type: 'c',
          value: materialColor
        },
        opacity: {
          type: 'f',
          value: opacity
        }
      },
      vertexShader,
      fragmentShader,
      blending: AdditiveBlending,
      transparent: true
    });
    this.material_glow = new ShaderMaterial({
      uniforms: {
        division: {
          type: 'f',
          value: 0.3
        },
        coeficient: {
          type: 'f',
          value: -1e-4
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
          value: materialColor
        },
        opacity: {
          type: 'f',
          value: opacity
        }
      },
      vertexShader,
      fragmentShader,
      blending: AdditiveBlending,
      transparent: true
    });
  }

  createAtmoSphere(option) {
    const options = option || this.baseConfig;
    this.inRadius = options.radius;
    this.initMaterial(options.color, options.opacity);
    const geometry = new SphereGeometry(options.radius, 128, 128);
    const glowOutMesh = new Mesh(geometry, this.material_glow_out);
    glowOutMesh.name = 'glowOutMesh';
    // glowOutMesh.visible = show;
    const glowMesh = new Mesh(geometry, this.material_glow);
    glowMesh.name = 'glowMesh';
    return [glowOutMesh, glowMesh];
  }
}

export default Atmosphere;
