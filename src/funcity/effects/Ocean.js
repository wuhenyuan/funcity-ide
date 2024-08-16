/* eslint-disable import/extensions */
/* eslint-disable no-multi-assign */
/* eslint-disable no-param-reassign */
import earcut from 'earcut';
// import { Water } from 'three/examples/jsm/objects/Water2.js';
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import * as maptalks from 'maptalks';
import { BaseObject } from 'maptalks.three';
import Water from './Water2';
import { setMinioUrl } from '../config';
import * as THREE from '../lib/three144';

// if (import.meta.env.DEV) {
//   window.THREE = THREE;
//   window.maptalks = maptalks;
//   window.Water = Water;
// }

const OPTIONS = {
  textureWidth: 512,
  textureHeight: 512,
  sunColor: 0xffffff,
  betaVersion: 0,
  waterNormals: null,
  side: THREE.DoubleSide,
  depthTest: true,
  alpha: 0.5,
  waterColor: '#15e8a9',
  noiseScale: 0.1,
  interactive: false,
  altitude: 0
};

function getSingleGeometry(polygon, layer, centerPt) {
  // if lnglats
  if (Array.isArray(polygon)) {
    polygon = new maptalks.Polygon(polygon);
  }

  const shell = polygon.getShell();
  const holes = polygon.getHoles();
  const lnglats = shell;
  const positions = [];
  const holesIndices = [];
  const positionsV = [];
  lnglats.forEach((lnglat) => {
    const v = layer.coordinateToVector3(lnglat).sub(centerPt);
    positions.push(v.x, v.y, v.z);
    positionsV.push(v);
  });
  if (holes && holes.length > 0) {
    holes.forEach((hole) => {
      holesIndices.push(positionsV.length);
      // eslint-disable-next-line sonarjs/no-identical-functions
      hole.forEach((lnglat) => {
        const v = layer.coordinateToVector3(lnglat).sub(centerPt);
        positions.push(v.x, v.y, v.z);
        positionsV.push(v);
      });
    });
  }
  const hole = holesIndices.length > 0 ? holesIndices : undefined;
  const faces = earcut(positions, hole, 3);

  return {
    positionsV,
    faces
  };
}

function _calculateUVCoordinates(geometry) {
  const min = new THREE.Vector3();
  const max = new THREE.Vector3();
  geometry.computeBoundingBox();
  min.copy(geometry.boundingBox.min);
  max.copy(geometry.boundingBox.max);

  const range = new THREE.Vector3();
  range.subVectors(max, min);

  const uv = [];
  const positions = geometry.attributes.position.array;
  for (let i = 0; i < positions.length; i += 3) {
    const relativePos = new THREE.Vector3()
      .fromArray([positions[i], positions[i + 1], positions[i + 2]])
      .sub(min)
      .divide(range);
    const u = relativePos.x;
    const v = relativePos.y;
    uv.push(u, v);
  }

  geometry.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uv), 2));
}

function getOceanGeometry(polygon, layer, centerPt) {
  const geometry = new THREE.BufferGeometry();
  let positions = [];
  let fcs = [];
  if (polygon instanceof maptalks.Polygon) {
    const { positionsV, faces } = getSingleGeometry(polygon, layer, centerPt);
    positions = positionsV;
    fcs = faces;
  } else {
    const lnglats = polygon.getCoordinates();
    for (let i = 0, len = lnglats.length; i < len; i += 1) {
      const { positionsV, faces } = getSingleGeometry(lnglats[i], layer, centerPt);
      if (i > 0) {
        const LEN = positions.length;
        // eslint-disable-next-line no-shadow
        for (let i = 0, len = faces.length; i < len; i += 1) {
          faces[i] += LEN;
        }
      }
      positionsV.forEach((p) => {
        positions.push(p);
      });
      faces.forEach((f) => {
        fcs.push(f);
      });
    }
  }

  const ps = [];
  positions.forEach((v) => {
    ps.push(v.x, v.y, v.z);
  });
  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(ps), 3));
  geometry.setIndex(fcs);
  geometry.computeVertexNormals();

  // 计算 UV 坐标
  _calculateUVCoordinates(geometry);

  return geometry;
}

class Ocean extends BaseObject {
  constructor(geojson, options, viewer, id) {
    options = maptalks.Util.extend({}, OPTIONS, options, { viewer });
    if (!geojson) {
      throw new Error('no water data!');
    }
    super();
    // Initialize internal configuration
    // https://github.com/maptalks/maptalks.three/blob/1e45f5238f500225ada1deb09b8bab18c1b52cf2/src/BaseObject.js#L135
    this._initOptions(options);

    const layer = viewer.threeLayer;
    const centerPt = layer.coordinateToVector3(this.options.center);
    const polygons = maptalks.GeoJSON.toGeometry(geojson);
    const geometryMerged = Ocean.mergeGeometries(polygons, layer, centerPt);
    const water = this.createWater(geometryMerged, options);

    this._createGroup();
    water.name = '水系';
    water.userData = options;
    this.water = water;
    this.getObject3d().name = 'ocean';
    this.getObject3d().cid = id;
    this.getObject3d().add(water);

    // if (!options.options.refractionMap) {
    //   water.position.z = 0.5;
    //   const child = new THREE.Mesh(
    //     water.geometry,
    //     new THREE.MeshBasicMaterial({ color: new THREE.Color(0xdedede) })
    //   );
    //   child.position.z = 0.3;
    //   // this.getObject3d().add(child);
    // }

    // set object3d position
    const { altitude } = options.options;
    const z = layer.altitudeToVector3(altitude, altitude).x;
    this.getObject3d().position.set(centerPt.x, centerPt.y, z || 0);
  }

  static mergeGeometries(polygons, layer, centerPt) {
    const plyGeometries = polygons.map((polygon) => {
      return getOceanGeometry(polygon, layer, centerPt);
    });
    return BufferGeometryUtils.mergeGeometries(plyGeometries);
  }

  createWater(geometry, opts) {
    const {
      waterSpeed,
      waterColor,
      waterScale,
      waterDirection,
      opacity,
      reflectionNormal,
      refractionNormal,
      reflectionMap,
      refractionMap,
      flowMap,
      textureSize
    } = opts.options;
    const textureLoader = new THREE.TextureLoader();

    // reflectionMap = '/textures/water/refraction.jpg';
    // refractionMap = '/textures/water/icon_20211122171947591_953861.png';
    const _waterColor = new THREE.Color(waterColor || '#ffffff');
    let nMap0 = null;
    let nMap1 = null;
    let tReflectionMap = null;
    let tRefractionMap = null;
    let tflowMap = null;

    const waterconfig = {
      color: _waterColor,
      scale: waterScale || 1,
      flowDirection: new THREE.Vector2(1, 0),
      textureWidth: textureSize || 1024,
      textureHeight: textureSize || 1024,
      flowSpeed: waterSpeed || 0.1
    };

    // 反射法线纹理地址
    if (reflectionNormal) {
      // nMap0 = textureLoader.load(reflectionNormal);
      nMap0 = textureLoader.load(setMinioUrl(reflectionNormal, this.options.viewer.baseUrl));
      nMap0.wrapS = nMap0.wrapT = THREE.RepeatWrapping;
      waterconfig.normalMap0 = nMap0;
    }
    // 折射法线纹理地址
    if (refractionNormal) {
      nMap1 = textureLoader.load(setMinioUrl(refractionNormal, this.options.viewer.baseUrl));
      // nMap1 = textureLoader.load(refractionNormal);
      nMap1.wrapS = nMap0.wrapT = THREE.RepeatWrapping;
      waterconfig.normalMap1 = nMap1;
    }
    // 流动方向纹理
    if (flowMap) {
      tflowMap = textureLoader.load(setMinioUrl(flowMap, this.options.viewer.baseUrl));
      waterconfig.flowMap = tflowMap;
    }

    const water = new Water(geometry, waterconfig);
    // 反射纹理
    if (reflectionMap) {
      tReflectionMap = textureLoader.load(setMinioUrl(reflectionMap, this.options.viewer.baseUrl));
      // tReflectionMap = textureLoader.load(reflectionMap);
      tReflectionMap.wrapS = tReflectionMap.wrapT = THREE.RepeatWrapping;
      water.material.uniforms.tReflectionMap.value = tReflectionMap;
    }
    // 折射纹理
    if (refractionMap) {
      tRefractionMap = textureLoader.load(setMinioUrl(refractionMap, this.options.viewer.baseUrl));
      // tRefractionMap = textureLoader.load(refractionMap);
      tRefractionMap.wrapS = tRefractionMap.wrapT = THREE.RepeatWrapping;
      water.material.uniforms.tRefractionMap.value = tRefractionMap;
    }

    this.material = water.material;
    Ocean.setDirection(this.material, waterDirection);
    // 透明度
    this.material.uniforms.opacity.value = opacity || 1;

    return water;
  }

  static setDirection(material, value) {
    const radian = THREE.MathUtils.degToRad(value);
    const x = Math.cos(radian);
    const y = Math.sin(radian);
    material.uniforms.flowDirection.value.set(x, y);
    // water.material.uniforms.flowDirection.value.normalize();
  }

  setOpacity(val) {
    this.material.uniforms.opacity.value = val;
  }

  update(key, value) {
    let texture = null;
    const textureLoader = new THREE.TextureLoader();
    switch (key) {
      case 'waterScale':
        this.material.uniforms.config.value.w = value;
        break;
      case 'opacity':
        this.material.uniforms.opacity.value = value;
        break;
      case 'waterSpeed':
        this.water.flowSpeed = value;
        break;
      case 'waterDirection':
        Ocean.setDirection(this.material, value);
        break;
      case 'waterColor':
        this.material.uniforms.color.value = new THREE.Color(value);
        break;
      case 'reflectionNormal':
        texture = textureLoader.load(setMinioUrl(value, this.options.viewer.baseUrl));
        this.material.uniforms.tNormalMap0.value = texture;
        break;
      case 'refractionNormal':
        texture = textureLoader.load(setMinioUrl(value, this.options.viewer.baseUrl));
        this.material.uniforms.tNormalMap1.value = texture;
        break;
      case 'reflectionMap':
        texture = textureLoader.load(setMinioUrl(value, this.options.viewer.baseUrl));
        this.material.uniforms.tReflectionMap.value = texture;
        break;
      case 'refractionMap':
        texture = textureLoader.load(setMinioUrl(value, this.options.viewer.baseUrl));
        this.material.uniforms.tRefractionMap.value = texture;
        break;
      default:
        break;
    }
  }

  getSymbol() {
    return this.water.material;
  }

  setSymbol(material) {
    this.water.material = material;
    return this;
  }
}

export default Ocean;
