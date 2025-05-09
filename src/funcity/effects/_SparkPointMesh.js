/* eslint-disable */
/*
 * @Author: your name
 * @Date: 2020-12-30 11:49:12
 * @LastEditTime: 2024-10-25 17:49:45
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @Description: In User Settings Edit
 * @FilePath: \3d_bigdata_visualization\src\mapeffects\flowGlowParabolaLine.js
 */
import * as maptalks from 'maptalks-gl';
import { BaseObject } from 'maptalks.three';
import * as THREE144 from 'three';
import { GUI } from 'dat.gui';

const vert = `
	// attribute vec3 color;
	// varying vec3 vColor;
	attribute float rdFactor;
  uniform float size;
  uniform float uTime;
  uniform float uHeight;
  uniform float uCycle;
  uniform float uHCycle;
  uniform float uMinR;
  uniform float uTimeDiff;
  uniform bool sizeAttenuation;
  uniform bool isRdHFloat;
  uniform bool isRdSFloat;

  bool isPerspectiveMatrix( mat4 m ) {
	  return m[ 2 ][ 3 ] == - 1.0;
  }

	void main() {
		// vColor = color;
    float z = 1.0;
    if(isRdHFloat) {
      z = position.z + cos(uTime * uHCycle + rdFactor) * uHeight;
    }else{
      z = position.z + cos(uTime * uHCycle) * uHeight;
    }
		vec4 mvPosition = modelViewMatrix * vec4( position.x, position.y, z, 1.0 );

    float breathingSize = 0.;
    if(isRdSFloat) {
      breathingSize = size + cos(uTime * uCycle + rdFactor + uTimeDiff) * uMinR * size;
    }else{
      breathingSize = size + cos(uTime * uCycle + uTimeDiff) * uMinR * size;
    }
		gl_PointSize = breathingSize;

   if(sizeAttenuation) {
      bool isPerspective = isPerspectiveMatrix( projectionMatrix );
      if ( isPerspective ) gl_PointSize *= ( 1. / - mvPosition.z );
   }

		gl_Position = projectionMatrix * mvPosition;
	}
`;

const frag = `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uBlur;
	// uniform sampler2D pointTexture;

	// varying vec3 vColor;

	void main() {

    float d = length(gl_PointCoord - .5);
    float r = .5;

    float x = .5;
    float c = smoothstep(r, r - uBlur, d + 0.001);

		vec4 res = vec4( uColor, c * uOpacity );
		// res =  res * texture2D( pointTexture, gl_PointCoord );
    // 如果alpha值小于alphaTest，丢弃该片段
    if (res.a < 0.01) {
        discard;
    }

    gl_FragColor = res;
	}
`;

/**
 * SparkPoint 类，用于在Map中创建和管理一个雷达效果。
 */
class SparkPointMesh extends BaseObject {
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
   * @param {ftcity.ThreeLayer} layer -  SparkPoint添加目标图层对象。
   */
  constructor(geojson, options, layer) {
    options = maptalks.Util.extend({}, options, {
      layer
    });
    super();
    //Initialize internal configuration
    // https://github.com/maptalks/maptalks.three/blob/1e45f5238f500225ada1deb09b8bab18c1b52cf2/src/BaseObject.js#L135
    this._initOptions(options);
    const { altitude } = options;

    this._createGroup();

    const geometry = this.createGeometry(geojson);
    this.material = SparkPointMesh.createMaterial(options);
    this.material.onBeforeCompile = (shader) => {
      console.log(shader);
    };
    const mesh = new THREE144.Points(geometry, this.material);
    this.getObject3d().add(mesh);
    //set object3d position
    const z = layer.altitudeToVector3(altitude, altitude).x;
    const position = layer.coordinateToVector3(this.options.center);
    this.getObject3d().position.set(position.x, position.y, z || 0);
    // this.initGui();
  }

  initGui() {
    const gui = new GUI({
      name: 'POINTS',
      width: 400
    });
    gui.domElement.style.zIndex = 999999;
    gui.domElement.style.pointerEvents = 'all';
    const params = {
      size: 30,
      uColor: 0xffffff,
      uCycle: 1,
      uHCycle: 1,
      uOpacity: 1,
      uHeight: 0.5,
      uMinR: 1,
      uBlur: 0.01,
      uTimeDiff: 0,
      sizeAttenuation: false,
      opacity: 1,
      bloom: false,
      isRdSFloat: false,
      isRdHFloat: false
    };
    gui.add(params, 'size', 0.1, 5000).onChange((e) => {
      this.material.uniforms.size.value = e;
    });
    gui.add(params, 'uCycle', 0, 20).onChange((e) => {
      this.material.uniforms.uCycle.value = e;
    });
    gui.add(params, 'uHCycle', 0, 20).onChange((e) => {
      this.material.uniforms.uHCycle.value = e;
    });
    gui.add(params, 'uHeight', 0, 10).onChange((e) => {
      this.material.uniforms.uHeight.value = e;
    });
    gui.add(params, 'uMinR', -1, 1).onChange((e) => {
      this.material.uniforms.uMinR.value = e;
    });
    gui.add(params, 'uBlur', -1, 1).onChange((e) => {
      this.material.uniforms.uBlur.value = e;
    });
    gui.add(params, 'uTimeDiff', -10, 10).onChange((e) => {
      this.material.uniforms.uTimeDiff.value = e;
    });
    gui.add(params, 'opacity', 0, 1).onChange((e) => {
      this.material.uniforms.uOpacity.value = e;
    });
    gui.add(params, 'sizeAttenuation').onChange((e) => {
      this.material.uniforms.sizeAttenuation.value = e;
    });
    gui.add(params, 'isRdSFloat').onChange((e) => {
      this.material.uniforms.isRdSFloat.value = e;
    });
    gui.add(params, 'isRdHFloat').onChange((e) => {
      this.material.uniforms.isRdHFloat.value = e;
    });
    gui.add(params, 'bloom').onChange((e) => {
      this.options.bloom = e;
    });
    gui.addColor(params, 'uColor').onChange((val) => {
      this.material.uniforms.uColor.value = new THREE144.Color(val);
    });
    return this;
  }

  setZoom(type, value) {
    this.options[type] = value;
    this.options.layer.map.fire('zoomend');
  }

  static createMaterial(options) {
    // const texture = new THREE.TextureLoader().load('圆点.png');
    // texture.flipY = true;
    const {
      size,
      color,
      cycle,
      HCycle,
      opacity,
      heightFloat,
      minR,
      blur,
      timeDiff,
      sizeAttenuation,
      isRdSFloat,
      isRdHFloat
    } = options;
    return new THREE.ShaderMaterial({
      uniforms: {
        size: { value: size || 90 },
        uColor: { value: new THREE.Color(color || 0xb6ffff) },
        // pointTexture: { value: texture },
        uTime: { value: 0.0 },
        uCycle: { value: cycle || 0.5 },
        uHCycle: { value: HCycle || 0.5 },
        uOpacity: { value: opacity || 1.0 },
        uHeight: { value: heightFloat || 0 },
        uMinR: { value: minR || 0.2 },
        uBlur: { value: blur || 0.612 },
        uTimeDiff: { value: timeDiff || 0 },
        sizeAttenuation: { value: sizeAttenuation },
        isRdSFloat: { value: isRdSFloat },
        isRdHFloat: { value: isRdHFloat }
      },
      vertexShader: vert,
      fragmentShader: frag,
      depthWrite: false,
      transparent: true
    });
  }

  createGeometry(geojson) {
    const markerList = maptalks.GeoJSON.toGeometry(geojson);
    // 通过自定义几何体设置粒子位置
    const geometry = new THREE.BufferGeometry();
    const vertices = [];
    const threeCenterPos = this.options.layer.coordinateToVector3(this.options.center);
    // const colors = [];
    const randomArray = [];
    for (let i = 0, len = markerList.length; i < len; i += 1) {
      let cdbs = markerList[i].getCoordinates();
      const coord = this.options.layer.coordinateToVector3(cdbs);
      const z = this.options.layer.altitudeToVector3(cdbs.z, cdbs.z).x;
      vertices.push(coord.x - threeCenterPos.x, coord.y - threeCenterPos.y, z || 0);
      randomArray.push(Math.random() * Math.PI * 2);

      // 颜色随机明暗度
      // const color = new THREE.Color();
      // color.setHSL(Math.random(), Math.random(), Math.random());
      // colors.push(color.r, color.g, color.b);
    }
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    geometry.setAttribute('rdFactor', new THREE.Float32BufferAttribute(randomArray, 1));
    // geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

    return geometry;
  }

  _animation() {
    const { speed } = this.getOptions();
    this.material.uniforms.uTime.value += speed || 0.01;
  }
}

export default SparkPointMesh;
