/* eslint-disable import/extensions */
import { BaseObject } from 'maptalks.three';
import * as maptalks from 'maptalks-gl';
import earcut from 'earcut';
import * as BufferGeometryUtils from '../lib/examples/jsm/utils/BufferGeometryUtils.js';
import { Water } from '../lib/examples/jsm/objects/Water.js';
import {
  TextureLoader,
  RepeatWrapping,
  Color,
  BufferAttribute,
  BufferGeometry,
  Vector3
} from '../lib/three144';
import { setMinioUrl } from '../config';

function getSingleGeometry(polygon, layer, centerPt) {
  // if lnglats
  if (Array.isArray(polygon)) {
    // eslint-disable-next-line no-param-reassign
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
  const min = new Vector3();
  const max = new Vector3();
  geometry.computeBoundingBox();
  min.copy(geometry.boundingBox.min);
  max.copy(geometry.boundingBox.max);

  const range = new Vector3();
  range.subVectors(max, min);

  const uv = [];
  const positions = geometry.attributes.position.array;
  for (let i = 0; i < positions.length; i += 3) {
    const relativePos = new Vector3()
      .fromArray([positions[i], positions[i + 1], positions[i + 2]])
      .sub(min)
      .divide(range);
    const u = relativePos.x;
    const v = relativePos.y;
    uv.push(u, v);
  }

  geometry.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2));
}

function getRiverGeometry(polygon, layer, centerPt) {
  const geometry = new BufferGeometry();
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
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(ps), 3));
  geometry.setIndex(fcs);
  geometry.computeVertexNormals();

  // 计算 UV 坐标
  _calculateUVCoordinates(geometry);

  return geometry;
}
// three的ocean迁移
export default class River extends BaseObject {
  constructor(geojson, options, viewer) {
    // eslint-disable-next-line no-param-reassign
    options = maptalks.Util.extend({}, River.getDefaultOptions(), options, {
      viewer,
      geojson
    });
    // if (!options.waterNormals) {
    //   throw new Error('waterNormals is null');
    // }
    super();
    this._initOptions(options);

    const layer = viewer.threeLayer;
    const centerPt = layer.coordinateToVector3(this.options.center);
    const polygons = maptalks.GeoJSON.toGeometry(geojson);
    const geometryMerged = River.mergeGeometries(polygons, layer, centerPt);
    // const _waterColor = new Color(options.waterColor || '#15e8a9');

    // eslint-disable-next-line no-shadow
    const textureLoader = new TextureLoader();
    const texture = options.waterNormals ? options.waterNormals : 'images/water/waternormals.jpg';
    const waterNormalsTexture = textureLoader.load(texture);
    waterNormalsTexture.wrapS = RepeatWrapping;
    waterNormalsTexture.wrapT = RepeatWrapping;
    // eslint-disable-next-line no-param-reassign
    options.waterNormals = waterNormalsTexture;

    const water = new Water(geometryMerged, options);
    window.water = water; // test
    this.speed = options.waterSpeed || 1;
    water.material.uniforms.size.value = options.size || 6.2;
    this._createMesh(geometryMerged, water.material);
    this.material = water.material;
    this._createGroup();
    this.water = water;
    this.getObject3d().name = 'river';
    this.getObject3d().add(water);

    // set object3d position
    const { altitude } = options.options;
    const z = layer.altitudeToVector3(altitude, altitude).x;
    this.getObject3d().position.set(centerPt.x, centerPt.y, z || 0);
  }

  static mergeGeometries(polygons, layer, centerPt) {
    const plyGeometries = polygons.map((polygon) => {
      return getRiverGeometry(polygon, layer, centerPt);
    });
    return BufferGeometryUtils.mergeGeometries(plyGeometries);
  }

  static getDefaultOptions() {
    return {
      textureWidth: 512,
      textureHeight: 512,
      sunColor: 0xffffff,
      waterNormals: null,
      sunDirection: new Vector3(1, 1, 1),
      waterColor: '#42a5f6',
      distortionScale: 3.7,
      altitude: 0,
      waterSpeed: 1,
      alpha: 1
    };
  }

  getSymbol() {
    return this.water.material;
  }

  setSymbol(material) {
    this.water.material = material;
    return this;
  }

  _animation() {
    const { water } = this;
    water.material.uniforms.time.value += this.speed / 60.0;
  }

  update(key, value) {
    let texture = null;
    const textureLoader = new TextureLoader();
    switch (key) {
      case 'waterScale':
        this.material.uniforms.size.value = value;
        break;
      case 'opacity':
        this.material.uniforms.alpha.value = value;
        break;
      case 'waterSpeed':
        this.speed = value;
        break;
      case 'waterColor':
        this.material.uniforms.waterColor.value = new Color(value);
        break;
      case 'waterNormals':
        texture = textureLoader.load(setMinioUrl(value, this.options.viewer.baseUrl));
        this.material.uniforms.waterNormals.value = texture;
        break;
      case 'waterDistortionScale':
        this.material.uniforms.distortionScale.value = value;
        break;
      default:
        break;
    }
  }
}
