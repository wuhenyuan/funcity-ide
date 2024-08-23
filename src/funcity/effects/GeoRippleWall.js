/* eslint-disable import/extensions */
/* eslint-disable no-restricted-syntax */
/* eslint-disable no-loop-func */
/* eslint-disable no-sequences */
/* eslint-disable no-plusplus */
/* eslint-disable no-unused-expressions */
// import * as THREE from '@/funcity/lib/three144';

import * as THREE from '@/funcity/lib/three144';
import * as maptalks from 'maptalks';
import { BaseObject } from 'maptalks.three';
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { setMinioUrl } from '../config';

export default class GeoRippleWall extends BaseObject {
  constructor(lineStrings, material, options, layer) {
    const OPTIONS = GeoRippleWall.getDefaultOptions(options.type);
    OPTIONS.heightEnable = true;

    const opts = maptalks.Util.extend({}, OPTIONS, options, { layer });
    super();
    // Initialize internal configuration
    // https://github.com/maptalks/maptalks.three/blob/1e45f5238f500225ada1deb09b8bab18c1b52cf2/src/BaseObject.js#L135
    this._initOptions(opts);
    const { altitude, type } = opts;
    // generate geometry
    // Initialize internal object3d
    // https://github.com/maptalks/maptalks.three/blob/1e45f5238f500225ada1deb09b8bab18c1b52cf2/src/BaseObject.js#L140
    // const geometry = RippleWall.createGeometry(newPolygon, layer, height);
    const geometry = GeoRippleWall.mergeGeometry(lineStrings, layer, opts);
    this.trailLength = geometry.trailLength;
    let wallMaterial = material;
    if (!material) {
      wallMaterial =
        type === 'ripple'
          ? GeoRippleWall.createRippleMaterial(opts)
          : GeoRippleWall.createImgMaterial(opts);
    }
    this._createMesh(geometry, wallMaterial);

    // set object3d position
    const z = layer.distanceToVector3(altitude, altitude).x;
    const position = layer.coordinateToVector3(opts.center, z);
    this.getObject3d().position.copy(position);
    this.getObject3d().name = options.name;
    // this.getObject3d().renderOrder = 2;
  }

  static mergeGeometry(LineStrings, layer, options) {
    const getPolygon = (polygon) => {
      const coords = polygon.getCoordinates().map((v) => [v.x, v.y]);
      let newPolygon = coords;
      if (Array.isArray(coords)) {
        const len = newPolygon.length;
        if (newPolygon[0].toString() !== newPolygon[len - 1].toString()) {
          newPolygon.push(newPolygon[0]);
        }
        newPolygon = new maptalks.Polygon([newPolygon]);
      }
      return newPolygon;
    };

    const { height, center } = options;
    let geometryList = [];
    for (const multiLineString of LineStrings) {
      let lines = null;
      if (multiLineString instanceof maptalks.MultiLineString) {
        lines = multiLineString._geometries.map((lineString) => {
          const p = getPolygon(lineString);
          return GeoRippleWall.createGeometry(p, layer, height, center);
        });
      } else {
        const p = getPolygon(multiLineString);
        lines = GeoRippleWall.createGeometry(p, layer, height, center);
      }
      geometryList = geometryList.concat(lines);
    }
    const geometry = BufferGeometryUtils.mergeGeometries(geometryList);
    let tlen = 0;
    geometryList.forEach((g) => {
      tlen += g.trailLength;
      g.dispose();
    });
    geometry.trailLength = tlen;
    return geometry;
  }

  static getDefaultOptions(type) {
    return type === 'ripple'
      ? {
          altitude: 0,
          speed: 10,
          height: 1000,
          opacity: 0.5,
          num: 5,
          hiz: 0.15,
          color: '#9999FF',
          interactive: false
        }
      : {
          altitude: 0,
          opacity: 1,
          height: 1000,
          color: '#fff',
          fill: '',
          speed: 0,
          repeatX: 100,
          direction: 1,
          bloom: false
        };
  }

  // static _createImgMaterial(opts) {
  //   let texture = null;
  //   if (opts.fill) {
  //     texture = new THREE.TextureLoader().load(setMinioUrl(opts.fill));
  //     texture.anisotropy = 16;
  //     texture.wrapS = THREE.RepeatWrapping;
  //     texture.wrapT = THREE.RepeatWrapping;
  //     texture.repeat.setX(opts.repeatX || 0.1);
  //     texture.repeat.setY(opts.repeatY || 0.5);
  //   }
  //   return new THREE.MeshBasicMaterial({
  //     color: new THREE.Color(opts.color),
  //     transparent: true,
  //     map: texture,
  //     opacity: opts.opacity,
  //     side: THREE.DoubleSide
  //   });
  // }

  static createImgMaterial(opts) {
    const { color, opacity, fill, repeatX, direction } = opts;
    let texture = null;
    if (fill) {
      const fillUrl = setMinioUrl(
        fill,
        window.viewer ? window.viewer.baseUrl : window.funcity.viewer.baseUrl
      );
      texture = new THREE.TextureLoader().load(fillUrl);
      texture.anisotropy = 16;
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
    }
    const uniforms = {
      time: { type: 'f', value: 0 },
      color: {
        type: 'c',
        value: new THREE.Color(color)
      },
      opacity: { type: 'f', value: opacity },
      map: { type: 't', value: texture },
      repeatX: { type: 'f', value: repeatX },
      direction: { type: 'f', value: direction }
    };
    const vertexShader = `precision lowp float;
      precision lowp int;
      #include <fog_pars_vertex>
      varying vec2 vUv;
      void main() {
        vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        #include <fog_vertex>
      }`;
    const fragmentShader = `precision lowp float;
      precision lowp int;
      uniform float time;
      uniform sampler2D map;
      uniform float opacity;
      uniform float repeatX;
      uniform float direction;
      uniform vec3 color;
      varying vec2 vUv;
      void main() {
          vec2 uv = vUv;
          uv.x *= repeatX;
          if(direction == 0.){gl_FragColor=texture2D(map, vec2(uv.x, (uv.y - time)));}
          else if(direction==1.){gl_FragColor = texture2D(map, vec2((uv.x + time), uv.y));}
          else if(direction==2.){gl_FragColor = texture2D(map, vec2((uv.x - time), uv.y));}
          else if(direction==3.){gl_FragColor = texture2D(map, vec2(uv.x, (uv.y + time)));}
          gl_FragColor.rgb *= color;
          // gl_FragColor.a *= opacity;
        }`;
    return new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      blending: THREE.NormalBlending,
      transparent: !0,
      depthWrite: !0,
      depthTest: !0,
      side: THREE.DoubleSide
    });
  }

  static createRippleMaterial(opts) {
    const { opacity, num, hiz, color } = opts;
    const vertexs = {
      normal_vertex: '\n  precision lowp float;\n  precision lowp int;\n  '
        .concat(
          THREE.ShaderChunk.fog_pars_vertex,
          '\n  varying vec2 vUv;\n  void main() {\n    vec4 mvPosition = modelViewMatrix * vec4( position, 2.0 );\n    vUv = uv;\n    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n    '
        )
        .concat(THREE.ShaderChunk.fog_vertex, '\n  }\n')
    };

    const fragments = {
      rippleWall_fragment:
        '\n  precision lowp float;\n  precision lowp int;\n  uniform float time;\n  uniform float opacity;\n  uniform vec3 color;\n  uniform float num;\n  uniform float hiz;\n\n  varying vec2 vUv;\n\n  void main() {\n    vec4 fragColor = vec4(0.);\n    float sin = sin((vUv.y - time * hiz) * 10. * num);\n    float high = 0.92;\n    float medium = 0.4;\n    if (sin > high) {\n      fragColor = vec4(mix(vec3(.8, 1., 1.), color, (1. - sin) / (1. - high)), 1.);\n    } else if(sin > medium) {\n      fragColor = vec4(color, mix(1., 0., 1.-(sin - medium) / (high - medium)));\n    } else {\n      fragColor = vec4(color, 0.);\n    }\n\n    vec3 fade = mix(color, vec3(0., 0., 0.), vUv.y);\n    fragColor = mix(fragColor, vec4(fade, 1.), 0.45);\n    gl_FragColor = vec4(fragColor.rgb, fragColor.a * opacity * (1. - vUv.y));\n  }\n'
    };
    return new THREE.ShaderMaterial({
      uniforms: {
        time: {
          type: 'pv2',
          value: 0
        },
        color: {
          type: 'uvs',
          value: new THREE.Color(color)
        },
        opacity: {
          type: 'pv2',
          value: opacity
        },
        num: {
          type: 'pv2',
          value: num
        },
        hiz: {
          type: 'pv2',
          value: hiz
        }
      },
      vertexShader: vertexs.normal_vertex,
      fragmentShader: fragments.rippleWall_fragment,
      blending: THREE.AdditiveBlending,
      transparent: !0,
      depthWrite: !1,
      depthTest: !0,
      side: THREE.DoubleSide
    });
  }

  static createGeometry(polygon, layer, height, center) {
    const newHeight = layer.distanceToVector3(height, height).x;
    const centerPt = layer.coordinateToVector3(center);
    const wall = polygon.getShell();
    const positionsV = [];
    const joinLonLat = [];
    wall.forEach((lnglat) => {
      const polyPice = layer.coordinateToVector3(lnglat).sub(centerPt);
      positionsV.push(polyPice);
      joinLonLat.push(polyPice.x);
      joinLonLat.push(polyPice.y);
    });
    const polySub = [];
    for (let a = joinLonLat, o = 0, s = 0; o < a.length - 2; o += 2, s += 1)
      o === 0
        ? (polySub[0] = Math.sqrt((a[2] - a[0]) * (a[2] - a[0]) + (a[3] - a[1]) * (a[3] - a[1])))
        : (polySub[s] =
            polySub[s - 1] +
            Math.sqrt(
              (a[o + 2] - a[o]) * (a[o + 2] - a[o]) + (a[o + 3] - a[o + 1]) * (a[o + 3] - a[o + 1])
            ));
    // 计算长度
    const distances = [];
    for (let n = joinLonLat, d = 0, c = 0; d < n.length - 2; d += 2, c++) {
      if (d === 0) {
        distances[0] = Math.sqrt((n[2] - n[0]) * (n[2] - n[0]) + (n[3] - n[1]) * (n[3] - n[1]));
      } else {
        distances[c] =
          distances[c - 1] +
          Math.sqrt(
            (n[d + 2] - n[d]) * (n[d + 2] - n[d]) + (n[d + 3] - n[d + 1]) * (n[d + 3] - n[d + 1])
          );
      }
    }
    const trailLength = distances[distances.length - 1];

    const pos = [];
    const uvs = [];
    const polylenth = polySub[polySub.length - 1];
    for (let d = 0, u = pos.length, p = uvs.length; d < positionsV.length - 1; d += 1) {
      const pv1 = positionsV[d];
      const pv2 = positionsV[d + 1];
      const polyPice = polySub[d];
      (pos[u++] = pv1.x),
        (pos[u++] = pv1.y),
        (pos[u++] = 0),
        (uvs[p++] = d === 0 ? 0 : polySub[d - 1] / polylenth),
        (uvs[p++] = 0),
        (pos[u++] = pv2.x),
        (pos[u++] = pv2.y),
        (pos[u++] = 0),
        (uvs[p++] = polyPice / polylenth),
        (uvs[p++] = 0),
        (pos[u++] = pv1.x),
        (pos[u++] = pv1.y),
        (pos[u++] = newHeight),
        (uvs[p++] = d === 0 ? 0 : polySub[d - 1] / polylenth),
        (uvs[p++] = 1),
        (pos[u++] = pv1.x),
        (pos[u++] = pv1.y),
        (pos[u++] = newHeight),
        (uvs[p++] = d === 0 ? 0 : polySub[d - 1] / polylenth),
        (uvs[p++] = 1),
        (pos[u++] = pv2.x),
        (pos[u++] = pv2.y),
        (pos[u++] = 0),
        (uvs[p++] = polyPice / polylenth),
        (uvs[p++] = 0),
        (pos[u++] = pv2.x),
        (pos[u++] = pv2.y),
        (pos[u++] = newHeight),
        (uvs[p++] = polyPice / polylenth),
        (uvs[p++] = 1);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
    geometry.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uvs), 2));
    geometry.trailLength = trailLength;
    return geometry;
  }

  _animation() {
    const wall = this.getObject3d();
    const { speed } = this.getOptions();
    wall.material.uniforms.time.value += speed / 1000;
  }
}
