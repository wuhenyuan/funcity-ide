/* eslint-disable */
/*
 * @Author: your name
 * @Date: 2020-12-30 11:49:12
 * @LastEditTime: 2024-04-28 10:51:45
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @Description: In User Settings Edit
 * @FilePath: \3d_bigdata_visualization\src\mapeffects\flowGlowParabolaLine.js
 */
import * as maptalks from 'maptalks-gl';
import { BaseObject } from 'maptalks.three';
import * as THREE144 from '../lib/three144';

/**
 * Radar 类，用于在Map中创建和管理一个雷达效果。
 */
class Radar extends BaseObject {
  /**
   * 构造函数，初始化雷达效果。
   * @param {Array} coordinate - 雷达效果的中心点坐标。
   * @param {Object} options - 配置选项，包括以下属性：
   * @param {number} options.altitude - 雷达效果的海拔高度。
   * @param {number} options.radius - 雷达效果的半径，影响雷达效果的大小。
   * @param {string} options.color - 雷达效果的颜色，默认值为 '#9999FF'。
   * @param {number} options.type - 雷达效果的类型（0 或 1），影响雷达效果的动画方式。
   * @param {number} options.num - 雷达效果的参数，控制动画的波数。
   * @param {number} options.speed - 雷达效果动画的速度。
   * @param {ftcity.ThreeLayer} layer -  Radar添加目标图层对象。
   */
  constructor(coordinate, options, layer) {
    options = maptalks.Util.extend({}, options, {
      layer,
      coordinate
    });
    super();
    //Initialize internal configuration
    // https://github.com/maptalks/maptalks.three/blob/1e45f5238f500225ada1deb09b8bab18c1b52cf2/src/BaseObject.js#L135
    this._initOptions(options);
    const { altitude, radius } = options;
    //generate geometry
    const r = layer.distanceToVector3(radius, radius).x;
    const geometry = new THREE144.RingGeometry(0.001, r, 20, 5, 0, Math.PI * 2);

    this.material = this.getMaterial(options);

    //Initialize internal object3d
    // https://github.com/maptalks/maptalks.three/blob/1e45f5238f500225ada1deb09b8bab18c1b52cf2/src/BaseObject.js#L140
    // this._createMesh(geometry, material);
    this._createGroup();
    const mesh = new THREE144.Mesh(geometry, this.material);
    this.getObject3d().add(mesh);
    //set object3d position
    const z = layer.altitudeToVector3(altitude, altitude).x;
    const position = layer.coordinateToVector3(coordinate, z);
    this.getObject3d().position.copy(position);
  }

  getMaterial(options) {
    const { color, type, num } = options;
    var ringShield = {
      uniforms: {
        color: {
          type: 'c',
          value: new THREE144.Color(color || '#9999FF')
        },
        time: {
          type: 'f',
          value: -1.5
        },
        type: {
          type: 'f',
          value: type || 0.0
        },
        num: {
          type: 'f',
          value: num || 4
        }
      },
      vertexShaderSource: `
            varying vec2 vUv;
            void main(){
                    vUv = uv;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }`,
      fragmentShaderSource: `
            uniform float time;
            uniform vec3 color;
            uniform float type;
            uniform float num;
            varying vec2 vUv;
            void main(){
                float alpha = 1.0;
                float dis = distance(vUv,vec2(0.5));//0-0.5
                if(dis > 0.5){
                    discard;
                }
                if(type ==0.0){
                        float y = (sin(6.0 * num *(dis-time)) + 1.0)/2.0;
                    alpha = smoothstep(1.0,0.0,abs(y-0.5)/0.5) * (0.5 -dis) * 2.;
                }else if(type ==1.0){
                    float step = fract(time* 4.)* 0.5;
                    if(dis<step){
                            // alpha = smoothstep(1.0,0.0,abs(step-dis)/0.15);
                        alpha =1.- abs(step-dis)/0.15;
                    }else{
                            alpha = smoothstep(1.0,0.0,abs(step-dis)/0.05);
                    }
                    alpha *= (pow((0.5 -dis)* 3.0,2.0));
                }
                gl_FragColor = vec4(color,alpha );
            }`
    };
    let material = new THREE144.ShaderMaterial({
      uniforms: ringShield.uniforms,
      defaultAttributeValues: {},
      vertexShader: ringShield.vertexShaderSource,
      fragmentShader: ringShield.fragmentShaderSource,
      blending: THREE144.AdditiveBlending,
      depthWrite: !1,
      depthTest: !0,
      side: THREE144.DoubleSide,
      transparent: !0,
      fog: !0
    });
    return material;
  }

  _animation() {
    const ring = this.getObject3d().children[0];
    const speed = this.getOptions().speed;
    ring.material.uniforms.time.value += speed;
  }
}

export default Radar;
