/* eslint-disable */
/*
 * @Author: your name
 * @Date: 2020-12-30 11:49:12
 * @LastEditTime: 2024-04-11 16:53:28
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @Description: In User Settings Edit
 * @FilePath: \3d_bigdata_visualization\src\mapeffects\flowGlowParabolaLine.js
 */
import * as maptalks from 'maptalks-gl';
import { BaseObject } from 'maptalks.three';
import * as THREE144 from '../lib/three144';
import * as meshline from '../effects/meshline/main';
import { GeoUtil } from './geoutil';

// 流动OD发光线
class FlowODLine extends BaseObject {
  /**
   *
   * @param {{isClose: (boolean|*|boolean), path: *, color: string, lineWidth: number, speed: (number|number), layer, height: number}} options - 参数
   * @param {HTMLCanvasElement} options.canvas - 画布
   * @param {number} options.lineWidth - 线宽
   * @param {string} options.color - 线的颜色
   * @param {boolean} options.isClose - 是否闭合
   * @param {array} options.path - 线路经
   * @param {duration} options.speed - 一段动画持续的时间
   * @example
   * ftthree.FlowGlowPlaneLine({canvas,lineWidth, color, isClose, path, duration})
   */

  constructor(options) {
    super();

    const OPTIONS = { heightEnable: true };
    const opts = maptalks.Util.extend({}, OPTIONS, options, { layer: options.layer });
    // Initialize internal configuration
    // https://github.com/maptalks/maptalks.three/blob/1e45f5238f500225ada1deb09b8bab18c1b52cf2/src/BaseObject.js#L135
    this._initOptions(opts);
    const { altitude } = opts;
    const { path, layer } = options;
    this.options = options;
    this._createGroup();

    const geoutil = new GeoUtil();
    this.clock = new THREE144.Clock();
    if (path[0].type !== 'MultiLineString') {
      this.entity = this.getObject3d();
      path.forEach((p) => {
        const { positionsV } = geoutil._getLinePosition(p, layer);
        const flowLine = this.createFlowGlowPlaneLine(positionsV);
        this.getObject3d().add(flowLine);
      });
    } else {
      const { positionsV } = geoutil._getLinePosition(path[0]._geometries[0], layer);
      for (let i = 0; i < positionsV.length; i += 2) {
        const flowLine = this.createFlowGlowPlaneLine([
          positionsV[i],
          positionsV[i + 1] ? positionsV[i + 1] : positionsV[i]
        ]);
        this.entity = flowLine;
        this.getObject3d().add(flowLine);
      }
    }
    if (altitude) {
      const layer = this.options.layer;
      const z = layer.distanceToVector3(altitude, altitude).x;
      this.object3d.position.z = z;
    }
  }

  setMaterial() {
    const { lineWidth, color, layer, texture, isRandom } = this.options;
    this.material = new meshline.MeshLineMaterial({
      color,
      map: texture || undefined,
      useMap: !!texture,
      depthTest: false,
      depthWrite: false,
      resolution: new THREE144.Vector2(layer.map.width, layer.map.height),
      sizeAttenuation: 1,
      lineWidth,
      transparent: true
    });
    if (isRandom) {
      this.material.uniforms.offset.value.x += Math.random();
    }
    this.material.uniforms.time = { value: 0 };
    if (!texture) {
      this.material.uniforms.time = { value: isRandom ? Math.random() : 0 };
      const mt = this.getLineMaterial(lineWidth, color);
      this.material.vertexShader = this.material.vertexShader.replace('vUV = uv+offset;', 'vUV = uv;');
      this.material.fragmentShader = mt.fragmentShader;
    }
  }

  createFlowGlowPlaneLine(path) {
    const { height, speed, curveNum } = this.options;
    const coords = path.map((v) => {
      if (v.x && v.y) return [v.x, v.y];
    });
    const geometry = this.createLineGeometry(coords, height, curveNum);
    this.setMaterial();
    const glowPlaneLine = new THREE144.Mesh(geometry, this.material);
    glowPlaneLine.speed = speed / 200;
    glowPlaneLine.renderOrder = 20;
    return glowPlaneLine;
  }

  getLineMaterial(lineWidth, color) {
    const vertexs = {
      normal_vertex: `
      #extension GL_OES_standard_derivatives : enable
      precision highp float;
      #include <logdepthbuf_pars_vertex>
      #include <fog_pars_vertex>
      attribute vec3 position;
      attribute vec3 previous;
      attribute vec3 next;
      attribute float side;
      attribute float width;
      attribute vec2 uv;
      attribute float counters;

      uniform mat4 projectionMatrix;
      uniform mat4 modelViewMatrix;
      uniform vec2 resolution;
      uniform float lineWidth;
      uniform float near;
      uniform float far;
      uniform float sizeAttenuation;

      varying vec2 vUV;
      // varying float vCounters;

      vec2 fix( vec4 i, float aspect ) {
        vec2 res = i.xy / i.w;
        res.x *= aspect;
        // vCounters = counters;
        return res;
      }
      void main() {
        float aspect = resolution.x / resolution.y;
        float pixelWidthRatio = 1. / (resolution.x * projectionMatrix[0][0]);
        vUV = uv;

        mat4 m = projectionMatrix * modelViewMatrix;
        vec4 finalPosition = m * vec4( position, 1.0 );
        vec4 prevPos = m * vec4( previous, 1.0 );
        vec4 nextPos = m * vec4( next, 1.0 );

        vec2 currentP = fix( finalPosition, aspect );
        vec2 prevP = fix( prevPos, aspect );
        vec2 nextP = fix( nextPos, aspect );

        float pixelWidth = finalPosition.w * pixelWidthRatio;
        float w = 1.8 * pixelWidth * lineWidth * width;

        if( sizeAttenuation == 1. ) {
          w = 1.8 * lineWidth * width;
        }

        vec2 dir;
        if( nextP == currentP ) dir = normalize( currentP - prevP );
        else if( prevP == currentP ) dir = normalize( nextP - currentP );
        else {
          vec2 dir1 = normalize( currentP - prevP );
          vec2 dir2 = normalize( nextP - currentP );
          dir = normalize( dir1 + dir2 );

          vec2 perp = vec2( -dir1.y, dir1.x );
          vec2 miter = vec2( -dir.y, dir.x );
          //w = clamp( w / dot( miter, perp ), 0., 4. * lineWidth * width );
        }

        //vec2 normal = ( cross( vec3( dir, 0. ), vec3( 0., 0., 1. ) ) ).xy;
        vec2 normal = vec2( -dir.y, dir.x );
        normal.x /= aspect;
        normal *= .5 * w;

        vec4 offset = vec4( normal * side, 0.0, 1.0 );
        finalPosition.xy += offset.xy;

        gl_Position = finalPosition;
        #include <logdepthbuf_vertex>
        vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );
        #include <fog_vertex>
      }`
    };
    const fragments = {
      flowGlowPlaneLine_fragment: `
      precision highp float;
      uniform float visibility;
      uniform vec3 color;
      uniform float lineWidth;
      uniform float aspect;
      uniform float time;

      #include <common>
      #include <fog_pars_fragment>

      varying vec2 vUV;
      // varying float vCounters;

      void main() {
        vec2 uv = vUV;
        float deltaY = abs(uv.y - 0.5);
        float spectrum = 0.18 / deltaY;
        uv.x = fract(uv.x - time);

        float opacity = uv.x * 1.25 - 0.01;
        float topUv = 0.5 / aspect;
        float radX = 1. - topUv;
        if (uv.x >= radX) {
          float uvDeltaX = uv.x - radX;
          float x1 = sqrt((1. - deltaY * deltaY / 0.25) * topUv * topUv);
          if (x1 < uv.x - radX) {
            discard;
          }
        }

        float glowPower = 0.1;
        float taperPower = 1.0;
        float glow = glowPower / abs(uv.y - 0.5) - (glowPower / 0.5);

        if (taperPower <= 0.99999) {
          glow *= min(1.0, taperPower / (0.5 - uv.x * 0.5) - (taperPower / 0.5));
        }

        gl_FragColor = vec4(max(vec3(glow - 1.0 + color), color), clamp(0.0, 1.0, glow) * opacity);

        // gl_FragColor.a *= step(vCounters, visibility);
        #include <fog_fragment>
      }
      `
    };
    const uniforms = this.getUniforms(lineWidth, color);
    return new THREE144.RawShaderMaterial({
      uniforms,
      vertexShader: vertexs.normal_vertex,
      fragmentShader: fragments.flowGlowPlaneLine_fragment,
      blending: THREE144.AdditiveBlending,
      depthTest: false,
      depthWrite: false,
      transparent: !0,
      side: THREE144.DoubleSide,
      fog: false
    });
  }

  getUniforms(lineWidth, color) {
    return THREE144.UniformsUtils.merge([
      THREE144.UniformsLib.fog,
      {
        map: { type: 't', value: null },
        useMap: { type: 'f', value: 0 },
        alphaMap: { type: 'f', value: null },
        useAlphaMap: { type: 'f', value: 0 },
        resolution: {
          type: 'v2',
          value: new THREE144.Vector2(this.options.layer.map.width, this.options.layer.map.height)
        },
        sizeAttenuation: {
          type: 'f',
          value: 0
        },
        near: { type: 'f', value: 1 },
        far: { type: 'f', value: 1 },
        dashArray: { type: 'f', value: 0 },
        dashOffset: { type: 'f', value: 0 },
        dashRatio: { type: 'f', value: 0.5 },
        useDash: { type: 'f', value: 0 },
        visibility: { type: 'f', value: 1 },
        alphaTest: { type: 'f', value: 0 },
        lineWidth: {
          type: 'f',
          value: lineWidth
        },
        color: {
          type: 'c',
          value: new THREE144.Color(color)
        },
        time: { type: 'f', value: 0 },
        aspect: { type: 'f', value: 1e3 }
      }
    ]);
  }

  createLineGeometry(e, height, curveNum) {
    const t = new THREE144.QuadraticBezierCurve3(
      new THREE144.Vector3(e[0][0], e[0][1], 0),
      new THREE144.Vector3((e[0][0] + e[1][0]) / 2, (e[0][1] + e[1][1]) / 2, height),
      new THREE144.Vector3(e[1][0], e[1][1], 0)
    );
    const points = t.getPoints(curveNum);
    const points2 = [];
    for (let i = 0; i < points.length; i += 1) {
      const point = new THREE144.Vector3(points[i].x, points[i].y, points[i].z);
      points2.push(point);
    }
    points.filter((point) => {
      return new THREE144.Vector3(point.x, point.y, point.z);
    });
    const geometry = new THREE.BufferGeometry();
    geometry.setFromPoints(points2);
    const meshLine = new meshline.MeshLine();
    meshLine.setGeometry(geometry);
    return meshLine.geometry;
  }

  _animation() {
    if (this.entity.material) {
      this.entity.material.uniforms.time.value += this.entity.speed || 0.01;
      return;
    }
    this.entity.children.forEach((item) => {
      if (this.options.texture)
        item.material.offset.x -= item.speed * 7 || 0.01;
      else
        item.material.uniforms.time.value += item.speed * 7 || 0.01;
    });
  }
}

export default FlowODLine;
