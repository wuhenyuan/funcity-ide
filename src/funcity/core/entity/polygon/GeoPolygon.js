/* eslint-disable sonarjs/cognitive-complexity */
/* eslint-disable no-unused-expressions */
/* eslint-disable no-param-reassign */
/*
 * @Author: 苏东鹏
 * @Date: 2023-10-27 15:33:44
 * @LastEditors: cy
 * @LastEditTime: 2024-04-09 16:48:05
 * @Description:  Geojson 数据
 */
// import { GeoJSONVectorTileLayer } from '@maptalks/gl-layers';

import * as turf from '@turf/turf';
import * as maptalks from 'maptalks';
import BuildingBuffer from '../../../effects/geoutil/buildingbuffer';
import PlanBuffer from '../../../effects/geoutil/planbuffer';
import Building from '../../../effects/building';
import { setMinioUrl } from '../../../config';
import * as THREE from '../../../lib/three144';
import Tools from '../../../utils/Tools';
// import windowpng from '../../../../assets/images/map/windopng.jpg';
import Ocean from '../../../effects/Ocean';
import request from '../../../utils/axios';
import River from '../../../effects/river';
// import texWaveNormal from '../../../data/waterTexture/texWaveNormal.png';
// import texWavePerturbation from '../../../data/waterTexture/texWavePerturbation.png';

export default class GeoPolygon {
  constructor(viewer, options) {
    this.viewer = viewer;
    window.polygon = this;
    this.options = options;
    this.initLayerByOpt(viewer, options);
    this.optionsField = {
      区域面: 'planStyle',
      建筑效果: 'buildingStyle',
      水体效果: 'waterStyle'
    };
  }

  initLayerByOpt(viewer, config) {
    this.storeField = {};

    const { url, name, rightSideOptions, id, enable } = config;
    this.curOptions = rightSideOptions;
    this.materials = this.createMaterialByopt(rightSideOptions);
    // 获取数据
    // get('/funcity/json/building_gz_half.geojson')
    request({
      url: setMinioUrl(url, this.viewer.baseUrl),
      method: 'get',
      config: { showLoading: false }
    }).then((res) => {
      if (!res) return undefined;
      const { features } = res.data;
      this.jsondata = res.data;
      const bbox = turf.bbox(res.data);
      this.getFeasByOpts(rightSideOptions, features);
      const center = turf.center(res.data);
      this.center = center.geometry.coordinates;
      this.centerPt = viewer.threeLayer.coordinateToVector3(
        new maptalks.Coordinate(center.geometry.coordinates),
        0
      );

      const { renderType } = rightSideOptions;
      let meshs = null;
      if (renderType === '水体效果') {
        meshs = this.createWater(this.jsondata, rightSideOptions, this.center);
        // meshs = this.createRiver(
        //   this.jsondata,
        //   {
        //     waterStyle: {
        //       textureWidth: 512,
        //       textureHeight: 512,
        //       sunColor: 0xffffff,
        //       betaVersion: 0,
        //       waterNormals: null,
        //       sunDirection: new THREE.Vector3(1, 1, 1),
        //       waterColor: '#42a5f6',
        //       distortionScale: 3.7,
        //       interactive: false,
        //       altitude: 0,
        //       size: 10,
        //       waterSpeed: 1
        //     }
        //   },
        //   this.center
        // );
      } else {
        this.createGeometryByopt(rightSideOptions);
        meshs = this.createBuilding();
      }

      // 泛光测试
      // meshs.forEach((m) => {
      //   this.viewer.composer.BloomEffect.selection.toggle(m.getObject3d());
      // });
      viewer.threeLayer.addMesh(meshs);
      this.layer = {
        meshs,
        id,
        name,
        getExtent: () => {
          return new maptalks.Extent(...bbox);
        }
      };
      this.toggle(enable);
      const curfillmaker = rightSideOptions.buildingStyle.fill.ftMarkerType;
      if (renderType === '建筑效果' && curfillmaker === 1) {
        const curuvtype = rightSideOptions.buildingStyle.fill[curfillmaker].UVType;
        this.setSideUVtype(curuvtype);
      }
      if (this.options.onload) {
        this.options.onload();
      }
      return null;
    });
  }

  createWaterGeometryByopt(rightSideOptions) {
    const feakeys = Object.keys(this.feaByOpts);
    const layer = this.viewer.threeLayer;
    const curstyle = rightSideOptions[this.optionsField[rightSideOptions.renderType]];

    let watergeometry = null;
    feakeys.forEach((feakey) => {
      const topgeometies = [];
      this.feaByOpts[feakey].forEach((singleFea) => {
        let polygon;
        if (singleFea.geometry.type === 'Polygon') {
          polygon = new maptalks.Polygon(singleFea.geometry.coordinates);
        } else if (singleFea.geometry.type === 'MultiPolygon') {
          polygon = new maptalks.MultiPolygon(singleFea.geometry.coordinates);
        }
        // const z = layer.distanceToVector3(options.altitude, options.altitude).x;
        const buildingHeight =
          curstyle.heightKey && singleFea.properties[curstyle.heightKey]
            ? singleFea.properties[curstyle.heightKey] * curstyle.heightVal
            : 0;
        const buildingAlt =
          curstyle.altitudeAddkey && singleFea.properties[curstyle.altitudeAddkey]
            ? singleFea.properties[curstyle.altitudeAddkey] + curstyle.altitude
            : curstyle.altitude;
        const bufferGeo = PlanBuffer.getExtrudeGeometryParams(
          polygon,
          layer.distanceToVector3(buildingHeight, buildingHeight).x,
          layer.distanceToVector3(buildingAlt, buildingAlt).x,
          this.viewer.threeLayer,
          this.centerPt
        );
        topgeometies.push({
          position: bufferGeo.position,
          indices: bufferGeo.indices,
          uv: bufferGeo.uv,
          normal: bufferGeo.normal
        });
      });
      const topbuffers = PlanBuffer.mergeBufferGeometriesAttribute(topgeometies);
      const topBufferGeometry = PlanBuffer.getBufferGeomitry(
        topbuffers.position,
        topbuffers.normal,
        topbuffers.uv,
        topbuffers.indices
      );
      watergeometry = topBufferGeometry;
    });
    this.watergeometry = watergeometry;
  }

  createWater(data, rightSideOptions, center) {
    const meshes = [];
    const opts = {
      options: rightSideOptions.waterStyle,
      center
    };
    const ocean = new Ocean(data, opts, this.viewer);
    meshes.push(ocean);
    return meshes;
  }

  createRiver(data, rightSideOptions, center) {
    const meshes = [];
    const opts = {
      options: rightSideOptions.waterStyle,
      center
    };
    const river = new River(data, opts, this.viewer);
    meshes.push(river);
    return meshes;
  }

  createBuilding() {
    const meshs = [];
    const buildingkeys = Object.keys(this.materials);
    buildingkeys.forEach((bkey) => {
      this.geometrys[bkey].forEach((geo, index) => {
        if (!geo) return;
        // console.log(geo);
        if (index === 0) {
          meshs.push(
            new Building(
              geo,
              this.centerPt,
              this.materials[bkey][index] ? this.materials[bkey][index] : this.materials[bkey],
              { buildingkey: bkey, meshType: 'top', ...this.curOptions },
              this.viewer
            )
          );
        } else {
          const formerMaterials = this.materials[bkey][index]
            ? this.materials[bkey][index]
            : this.materials[bkey];
          formerMaterials.realHeight = geo.realHeight;
          // eslint-disable-next-line sonarjs/no-collapsible-if
          if (this.storeField.UVType === '平铺' && this.storeField.UVHeight && geo.realHeight) {
            // if (formerMaterials.map) {
            //   formerMaterials.map.repeat = new THREE.Vector2(
            //     1,
            //     geo.realHeight / this.storeField.UVHeight
            //   );
            // }
            if (formerMaterials.emissiveMap) {
              formerMaterials.emissiveMap.repeat = new THREE.Vector2(
                1,
                geo.realHeight / this.storeField.UVHeight
              );
            }
          }
          meshs.push(
            new Building(
              geo,
              this.centerPt,
              formerMaterials,
              { buildingkey: bkey, meshType: 'side', ...this.curOptions },
              this.viewer
            )
          );
        }
      });
    });
    const curstyle = this.curOptions[this.optionsField[this.curOptions.renderType]];
    if (curstyle.fill && curstyle.fill[curstyle.fill.ftMarkerType].ColorAdd) {
      meshs.forEach((mesh) => {
        mesh.options.bloom = true;
      });
    }
    return meshs;
  }

  createGeometryByopt(rightSideOptions) {
    const feakeys = Object.keys(this.feaByOpts);
    const layer = this.viewer.threeLayer;
    const curstyle = rightSideOptions[this.optionsField[rightSideOptions.renderType]];

    const geometrys = {};
    feakeys.forEach((feakey) => {
      const topgeometies = [];
      const sidegeometies = [];
      let realHeight = null;
      this.feaByOpts[feakey].forEach((singleFea) => {
        let polygon;
        if (singleFea.geometry.type === 'Polygon') {
          polygon = new maptalks.Polygon(singleFea.geometry.coordinates);
        } else if (singleFea.geometry.type === 'MultiPolygon') {
          polygon = new maptalks.MultiPolygon(singleFea.geometry.coordinates);
        }
        // const z = layer.distanceToVector3(options.altitude, options.altitude).x;
        const buildingHeight =
          curstyle.heightKey && singleFea.properties[curstyle.heightKey]
            ? singleFea.properties[curstyle.heightKey] * curstyle.heightVal
            : 0;
        realHeight = singleFea.properties[curstyle.heightKey];
        const buildingAlt =
          curstyle.altitudeAddkey && singleFea.properties[curstyle.altitudeAddkey]
            ? singleFea.properties[curstyle.altitudeAddkey] + curstyle.altitude
            : curstyle.altitude;
        const bufferGeo = BuildingBuffer.getExtrudeGeometryParams(
          polygon,
          layer.distanceToVector3(buildingHeight, buildingHeight).x,
          layer.distanceToVector3(buildingAlt, buildingAlt).x,
          this.viewer.threeLayer,
          this.centerPt
        );
        topgeometies.push({
          position: bufferGeo.position,
          indices: bufferGeo.indices,
          uv: bufferGeo.uv,
          normal: bufferGeo.normal
        });
        sidegeometies.push({
          position: bufferGeo.position,
          indices: bufferGeo.sideindices,
          uv: bufferGeo.uv,
          normal: bufferGeo.sidenormal
        });
      });
      const topbuffers = BuildingBuffer.mergeBufferGeometriesAttribute(topgeometies);
      const sidebuffers = BuildingBuffer.mergeBufferGeometriesAttribute(sidegeometies);
      const topBufferGeometry = BuildingBuffer.getBufferGeomitry(
        topbuffers.position,
        topbuffers.normal,
        topbuffers.uv,
        topbuffers.indices
      );
      const sideBufferGeometry = BuildingBuffer.getBufferGeomitry(
        topbuffers.position,
        sidebuffers.normal,
        topbuffers.uv,
        sidebuffers.indices
      );
      if (sideBufferGeometry && realHeight) {
        sideBufferGeometry.realHeight = realHeight;
      }
      geometrys[feakey] = [topBufferGeometry, sideBufferGeometry];
    });
    this.geometrys = geometrys;
  }

  createMaterialByopt(rightSideOptions) {
    const { renderType } = rightSideOptions;

    if (renderType === '区域面') {
      return this.setPlanStyleByOpts(rightSideOptions);
    }
    if (renderType === '建筑效果') {
      return this.setBuildingStyleByOpts(rightSideOptions);
    }
    if (renderType === '水体效果') {
      return { water: null };
    }
    return null;
  }

  getFeasByOpts(rightSideOptions, feas) {
    this.feaByOpts = {};
    const keys = Object.keys(this.materials);
    const curstyle = rightSideOptions[this.optionsField[rightSideOptions.renderType]];
    keys.forEach((key) => {
      this.feaByOpts[key] = [];
    });
    const { renderType } = rightSideOptions;
    feas.forEach((fea) => {
      if (renderType === '水体效果') {
        this.feaByOpts[keys[0]].push(fea);
      } else {
        const props = fea.properties;
        const curfill = curstyle.fill[curstyle.fill.ftMarkerType];
        const filter = curfill.colorFilter ? curfill.colorFilter : curfill.uvFilter;
        if (!curfill.fillByKey) {
          this.feaByOpts[keys[0]].push(fea);
          return;
        }
        if (filter.fieldType !== 'number') {
          if (this.materials[props[curfill.fillByKey]]) {
            this.feaByOpts[props[curfill.fillByKey]].push(fea);
            return;
          }
          this.feaByOpts.other.push(fea);
        }
        const curpropsValue = props[curfill.fillByKey];
        keys.forEach((key, index) => {
          const formernum = index === 0 ? -Infinity : parseFloat(keys[index - 1], 10);
          const curnum = index === keys.length - 1 ? Infinity : parseFloat(key, 10);
          if (curpropsValue > formernum && curpropsValue <= curnum) {
            this.feaByOpts[key].push(fea);
          }
        });
      }
    });
  }

  getMaterialByOpts(rightSideOptions, props) {
    const curstyle = rightSideOptions[this.optionsField[rightSideOptions.renderType]];
    const keys = Object.keys(this.materials);
    const curfill = curstyle.fill[curstyle.fill.ftMarkerType];
    const filter = curfill.colorFilter ? curfill.colorFilter : curfill.uvFilter;
    if (!curfill.fillByKey) {
      return this.materials[keys[0]];
    }
    if (filter.fieldType !== 'number') {
      if (this.materials[props[curfill.fillByKey]]) {
        return this.materials[props[curfill.fillByKey]];
      }
      return this.materials.other;
    }
    const curpropsValue = props[curfill.fillByKey];
    let resultmat = null;
    keys.forEach((key, index) => {
      const formernum = index === 0 ? -Infinity : parseFloat(keys[index - 1], 10);
      const curnum = index === keys.length - 1 ? Infinity : parseFloat(key, 10);
      if (curpropsValue > formernum && curpropsValue <= curnum) {
        resultmat = this.materials[key];
      }
    });
    return resultmat;
  }

  handleOptionStyle(rightSideOptions) {
    this.rightSideOptions = rightSideOptions;
    const { renderType } = rightSideOptions;

    if (renderType === '区域面') {
      return this.setPlanStyleByOpts(rightSideOptions);
    }
    if (renderType === '建筑效果') {
      return this.setBuildingStyleByOpts(rightSideOptions);
    }
    if (renderType === '水体效果') {
      return this.setWaterStyleByOpts(rightSideOptions);
    }
    return [];
  }

  setWaterStyleByOpts(opt) {
    console.log(opt, this.viewer);
  }

  setPlanStyleByOpts(opt) {
    const materials = {};
    const curstyle = opt.planStyle;
    let aotexture;
    let windowtexture;

    if (curstyle.AOMap && curstyle.AOMap.enable) {
      aotexture = new THREE.TextureLoader().load(
        setMinioUrl(curstyle.AOMap.AOMapUrl, this.viewer.baseUrl)
      );
    }
    if (curstyle.windowFill && curstyle.windowFill.enable) {
      windowtexture = new THREE.TextureLoader().load(
        setMinioUrl(curstyle.windowFill.fillByKey, this.viewer.baseUrl)
      );
      windowtexture.wrapS = THREE.RepeatWrapping;
      windowtexture.wrapT = THREE.RepeatWrapping;
    }
    const maps = {
      aotexture,
      windowtexture
    };
    if (curstyle.fill.ftMarkerType === 0) {
      // 颜色
      const curfill = curstyle.fill[0];
      const filterArrKeys = Object.keys(curfill.colorFilter.filterArr);
      if (!curfill.fillByKey) {
        materials[filterArrKeys[0]] = new THREE.MeshStandardMaterial({
          color: curfill.colorFilter.filterArr[filterArrKeys[0]].color,
          transparent: true,
          opacity: 0.5,
          side: THREE.DoubleSide
        });
        if (aotexture) {
          materials[filterArrKeys[0]].aoMap = aotexture;
          materials[filterArrKeys[0]].aoMapIntensity = curstyle.AOMap.intensity;
          materials[filterArrKeys[0]].needsUpdate = true;
        }
        if (windowtexture) {
          materials[filterArrKeys[0]].emissiveMap = windowtexture;
          materials[filterArrKeys[0]].emissiveIntensity = curstyle.windowFill.lightIntensity;
          materials[filterArrKeys[0]].emissive = new THREE.Color('#ffffff');
          materials[filterArrKeys[0]].needsUpdate = true;
        }
      } else {
        filterArrKeys.forEach((key) => {
          materials[key] = new THREE.MeshStandardMaterial({
            color: curfill.colorFilter.filterArr[key].color,
            transparent: true,
            opacity: 0.5,
            side: THREE.DoubleSide
          });
          if (aotexture) {
            materials[key].aoMap = aotexture;
            materials[key].aoMapIntensity = curstyle.AOMap.intensity;
            materials[key].needsUpdate = true;
          }
          if (windowtexture) {
            materials[key].emissiveMap = windowtexture;
            materials[key].emissiveIntensity = curstyle.windowFill.lightIntensity;
            materials[key].emissive = new THREE.Color('#ffffff');
            materials[key].needsUpdate = true;
          }
        });
      }
    } else {
      // 贴图
      const curfill = curstyle.fill[1];
      const filterArrKeys = Object.keys(curfill.uvFilter.filterArr);
      if (!curfill.fillByKey) {
        const curopt = {
          ...curfill.uvFilter.filterArr[filterArrKeys[0]],
          ...curstyle,
          opacity: curfill.opacity,
          UVType: curfill.UVType
        };
        materials[filterArrKeys[0]] = this.creatMatByOpt(curopt, 'plan', maps);
      } else {
        filterArrKeys.forEach((key) => {
          const curopt = {
            ...curfill.uvFilter.filterArr[key],
            ...curstyle,
            opacity: curfill.opacity,
            UVType: curfill.UVType
          };
          materials[key] = this.creatMatByOpt(curopt, 'plan', maps);
        });
      }
    }
    return materials;
  }

  creatMatByOpt(opt, type, maps = {}) {
    if (opt.UVType && opt.UVHeight) {
      this.storeField.UVType = opt.UVType;
      this.storeField.UVHeight = opt.UVHeight;
    }

    const uvtype = opt.UVType === '拉伸' ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
    const toptexture = new THREE.TextureLoader().load(setMinioUrl(opt.topUrl, this.viewer.baseUrl));
    toptexture.wrapS = type === 'plan' ? uvtype : THREE.RepeatWrapping;
    toptexture.wrapT = type === 'plan' ? uvtype : THREE.RepeatWrapping;
    const sidetexture = new THREE.TextureLoader().load(
      setMinioUrl(opt.sideUrl, this.viewer.baseUrl)
    );
    const repeadV2 = new THREE.Vector2(
      1,
      opt.UVType === '拉伸' ? 1 : 50 / (opt.UVHeight ? opt.UVHeight : 30)
    );
    sidetexture.wrapS = THREE.RepeatWrapping;
    sidetexture.wrapT = THREE.RepeatWrapping;
    sidetexture.repeat = repeadV2;
    sidetexture.needsUpdate = true;
    let alphatexture;
    if (opt.alphaUrl) {
      alphatexture = new THREE.TextureLoader().load(setMinioUrl(opt.alphaUrl, this.viewer.baseUrl));
      alphatexture.wrapS = THREE.RepeatWrapping;
      alphatexture.wrapT = THREE.RepeatWrapping;
      alphatexture.repeat = repeadV2;
      alphatexture.needsUpdate = true;
    }

    const topMaterial = new THREE.MeshStandardMaterial({
      map: toptexture,
      transparent: opt.opacity !== 1,
      opacity: opt.opacity,
      side: THREE.DoubleSide
    });
    const sideMaterial = new THREE.MeshStandardMaterial({
      map: sidetexture,
      alphaMap: alphatexture || null,
      transparent: alphatexture ? true : opt.opacity !== 1,
      opacity: opt.opacity,
      side: THREE.DoubleSide
    });

    if (maps.aotexture) {
      sideMaterial.aoMap = maps.aotexture;
      sideMaterial.aoMapIntensity = opt.AOMap.intensity;
      sideMaterial.needsUpdate = true;
    }
    if (maps.windowtexture) {
      sideMaterial.emissiveMap = maps.windowtexture;
      sideMaterial.emissiveIntensity = opt.windowFill.lightIntensity;
      sideMaterial.emissive = new THREE.Color('#ffffff');
      sideMaterial.needsUpdate = true;
    }

    // 临时汇报使用

    // const windowtexture = new THREE.TextureLoader().load(windowpng);
    // windowtexture.repeat.set(1, 2);
    // windowtexture.wrapS = THREE.RepeatWrapping;
    // windowtexture.wrapT = THREE.RepeatWrapping;
    // sideMaterial.emissiveMap = windowtexture;
    // sideMaterial.emissiveIntensity = 3.8;
    // sideMaterial.emissive = new THREE.Color(0xeddfa5);
    // sideMaterial.needsUpdate = true;
    return [topMaterial, sideMaterial];
  }

  setBuildingStyleByOpts(opt) {
    const materials = {};
    const curstyle = opt.buildingStyle;
    let aotexture;
    let windowtexture;

    if (curstyle.AOMap && curstyle.AOMap.enable) {
      aotexture = new THREE.TextureLoader().load(
        setMinioUrl(curstyle.AOMap.AOMapUrl, this.viewer.baseUrl)
      );
    }
    if (curstyle.windowFill && curstyle.windowFill.enable) {
      windowtexture = new THREE.TextureLoader().load(
        setMinioUrl(curstyle.windowFill.fillByKey, this.viewer.baseUrl)
      );
      windowtexture.wrapS = THREE.RepeatWrapping;
      windowtexture.wrapT = THREE.RepeatWrapping;
    }
    const maps = {
      aotexture,
      windowtexture
    };
    if (curstyle.fill.ftMarkerType === 0) {
      // 颜色
      const curfill = curstyle.fill[0];
      const filterArrKeys = Object.keys(curfill.colorFilter.filterArr);

      if (!curfill.fillByKey) {
        materials[filterArrKeys[0]] = new THREE.MeshStandardMaterial({
          color: curfill.colorFilter.filterArr[filterArrKeys[0]].color,
          transparent: curfill.opacity !== 1,
          opacity: curfill.opacity,
          side: THREE.DoubleSide
        });
        if (aotexture) {
          materials[filterArrKeys[0]].aoMap = aotexture;
          materials[filterArrKeys[0]].aoMapIntensity = curstyle.AOMap.intensity;
          materials[filterArrKeys[0]].needsUpdate = true;
        }
        if (windowtexture) {
          materials[filterArrKeys[0]].emissiveMap = windowtexture;
          materials[filterArrKeys[0]].emissiveIntensity = curstyle.windowFill.lightIntensity;
          materials[filterArrKeys[0]].emissive = new THREE.Color('#ffffff');
          materials[filterArrKeys[0]].needsUpdate = true;
        }
      } else {
        // eslint-disable-next-line sonarjs/no-identical-functions
        filterArrKeys.forEach((key) => {
          materials[key] = new THREE.MeshStandardMaterial({
            color: curfill.colorFilter.filterArr[key].color,
            transparent: curfill.opacity !== 1,
            opacity: curfill.opacity,
            side: THREE.DoubleSide
          });
          if (aotexture) {
            materials[key].aoMap = aotexture;
            materials[key].aoMapIntensity = curstyle.AOMap.intensity;
            materials[key].needsUpdate = true;
          }
          if (windowtexture) {
            materials[key].emissiveMap = windowtexture;
            materials[key].emissiveIntensity = curstyle.windowFill.lightIntensity;
            materials[key].emissive = new THREE.Color('#ffffff');
            materials[key].needsUpdate = true;
          }
        });
      }
    } else {
      // 贴图
      const curfill = curstyle.fill[1];
      const filterArrKeys = Object.keys(curfill.uvFilter.filterArr);
      if (!curfill.fillByKey) {
        const curopt = {
          ...curfill.uvFilter.filterArr[filterArrKeys[0]],
          ...curstyle,
          opacity: curfill.opacity,
          UVHeight: curfill.UVHeight,
          UVType: curfill.UVType
        };
        materials[filterArrKeys[0]] = this.creatMatByOpt(curopt, 'building', maps);
      } else {
        filterArrKeys.forEach((key) => {
          const curopt = {
            ...curfill.uvFilter.filterArr[key],
            ...curstyle,
            opacity: curfill.opacity,
            UVHeight: curfill.UVHeight,
            UVType: curfill.UVType
          };
          materials[key] = this.creatMatByOpt(curopt, 'building', maps);
        });
      }
    }
    return materials;
  }

  setResUrl(url) {
    if (url.indexOf('/assets/') !== -1) {
      return url;
    }
    return this.viewer.baseUrl ? this.viewer.baseUrl + url : setMinioUrl(url, this.viewer.baseUrl);
  }

  static normalizeColor(_rgb, isAlpha = true) {
    if (_rgb instanceof Array) return _rgb;
    const colorArr = Tools.parseColor(_rgb);
    const result = Tools.normalizeRGB(...colorArr);
    if (isAlpha) {
      result.push(1);
    }
    if (!result || result.includes(NaN)) return isAlpha ? [1, 1, 1, 1] : [1, 1, 1];
    return result;
  }

  // 效果设置
  switchRenderType(value) {
    const rightOption = value.rightSideOptions;
    this.materials = this.createMaterialByopt(rightOption);
    this.curOptions = rightOption;

    const { features } = this.jsondata;
    this.getFeasByOpts(rightOption, features);
    const { renderType } = rightOption;

    this.viewer.threeLayer.removeMesh(this.layer.meshs);
    let meshs = null;
    if (renderType === '水体效果') {
      meshs = this.createWater(this.jsondata, rightOption, this.center);
      // meshs = this.createRiver(
      //   this.jsondata,
      //   {
      //     waterStyle: {
      //       textureWidth: 512,
      //       textureHeight: 512,
      //       sunColor: 0xffffff,
      //       betaVersion: 0,
      //       waterNormals: null,
      //       sunDirection: new THREE.Vector3(1, 1, 1),
      //       waterColor: '#42a5f6',
      //       distortionScale: 3.7,
      //       interactive: false,
      //       altitude: 0,
      //       size: 10,
      //       waterSpeed: 0.2
      //     }
      //   },
      //   this.center
      // );
    } else {
      this.createGeometryByopt(rightOption);
      meshs = this.createBuilding();
    }

    this.viewer.threeLayer.addMesh(meshs);
    this.layer.meshs = meshs;
  }

  // 设置高度倍数
  setGeometryByOpt(rightSideOptions) {
    this.curOptions = rightSideOptions;
    this.getFeasByOpts(rightSideOptions, this.jsondata.features);
    this.createGeometryByopt(rightSideOptions);
    this.layer.meshs.forEach((mesh) => {
      const bkey = mesh.options.options.buildingkey;

      if (this.geometrys[bkey][0]) {
        const { meshType } = mesh.options.options;
        mesh.getObject3d().geometry = this.geometrys[bkey][meshType === 'top' ? 0 : 1];
      }
    });
  }

  // 设置高度字段
  setHeightProperty(val) {
    this.layer.meshs.forEach((mesh) => {
      mesh.setBuildingHeight({
        heightKey: val
      });
    });
  }

  // 设置拔高
  setPoisitionZ(val) {
    this.layer.meshs.forEach((mesh) => {
      mesh.setBuildingZ(val);
    });
  }

  setMaterialsByOpt(val) {
    this.materials = this.createMaterialByopt(val);
    this.layer.meshs.forEach((mesh) => {
      const bkey = mesh.options.options.buildingkey;
      const { meshType } = mesh.options.options;
      mesh.getObject3d().material = this.materials[bkey][0]
        ? [meshType === 'top' ? 0 : 1]
        : this.materials[bkey];
      mesh.getObject3d().material.needsUpdate = true;
    });
  }

  // 泛光
  setBloom(value) {
    this.layer.meshs.forEach((mesh) => {
      mesh.options.bloom = value;
      // if (index > 3000) return;
      // const object3d = mesh.getObject3d();
      // object3d.bloom = value;
      // object3d.layers.set(value ? 1 : 0);
    });
  }

  // 贴图类型
  setSideUVtype(val) {
    this.storeField.UVType = val;
    const matkeys = Object.keys(this.materials);
    matkeys.forEach((key) => {
      const sidemat = this.materials[key][1];
      const curheight = sidemat.realHeight ? sidemat.realHeight : 50;

      // sidemat.map.wrapS = val === '拉伸' ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
      // sidemat.map.wrapT = val === '拉伸' ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
      sidemat.map.repeat = new THREE.Vector2(1, val === '拉伸' ? 1 : 50 / this.storeField.UVHeight);
      sidemat.map.needsUpdate = true;
      if (sidemat.alphaMap) {
        sidemat.alphaMap.repeat = new THREE.Vector2(
          1,
          val === '拉伸' ? 1 : 50 / this.storeField.UVHeight
        );
        sidemat.alphaMap.needsUpdate = true;
      }
      if (sidemat.emissiveMap) {
        sidemat.emissiveMap.repeat = new THREE.Vector2(
          1,
          val === '拉伸' ? 1 : curheight / this.storeField.UVHeight
        );
        sidemat.emissiveMap.needsUpdate = true;
      }
      sidemat.needsUpdate = true;
    });
  }

  // 贴图倍数
  setUVHeight(val) {
    this.storeField.UVHeight = val;
    const matkeys = Object.keys(this.materials);
    matkeys.forEach((key) => {
      const sidemat = this.materials[key][1];
      const curheight = sidemat.realHeight ? sidemat.realHeight : 50;

      sidemat.map.repeat = new THREE.Vector2(1, 50 / val);
      sidemat.map.needsUpdate = true;
      if (sidemat.alphaMap) {
        sidemat.alphaMap.repeat = new THREE.Vector2(1, 50 / val);
        sidemat.alphaMap.needsUpdate = true;
      }
      if (sidemat.emissiveMap) {
        sidemat.emissiveMap.repeat = new THREE.Vector2(1, curheight / val);
        sidemat.emissiveMap.needsUpdate = true;
      }

      sidemat.needsUpdate = true;
    });
  }

  // 贴图偏移
  setUVOffset(val) {
    this.layer.meshs.forEach((mesh) => {
      mesh.options.options = val;
    });
  }

  // 设置顶面透明度
  setOpacity(val) {
    this.layer.meshs.forEach((mesh) => {
      mesh.getObject3d().material.opacity = val;
      mesh.getObject3d().material.transparent = mesh.getObject3d().material.alphaMap
        ? true
        : val !== 1;
    });
  }

  // 设置填充色
  // unusable: ssr || aoEffect;
  setFillColor(rgb) {
    this.layer.meshs.forEach((mesh) => {
      mesh.getObject3d().material.color = new THREE.Color(rgb);
    });
  }

  // 设置水流颜色
  setWaterBaseColor(val) {
    const normColor = GeoPolygon.normalizeColor(val);
    this.styleMap.forEach((style, index) => {
      if (style.renderPlugin.type === 'water') {
        this.layer.updateSymbol(index, {
          waterBaseColor: normColor
        });
      }
    });
  }

  // 设置水流方向
  setWaterDirection(val) {
    this.styleMap.forEach((style, index) => {
      if (style.renderPlugin.type === 'water') {
        this.layer.updateSymbol(index, {
          waterDirection: val
        });
      }
    });
  }

  // 设置水流反射贴图
  wavePerturbation(val) {
    this.styleMap.forEach((style, index) => {
      if (style.renderPlugin.type === 'water') {
        this.layer.updateSymbol(index, {
          texWavePerturbation: this.setResUrl(val)
        });
      }
    });
  }

  // 设置水流波浪贴图
  setWaveNormal(val) {
    this.styleMap.forEach((style, index) => {
      if (style.renderPlugin.type === 'water') {
        this.layer.updateSymbol(index, {
          texWaveNormal: this.setResUrl(val)
        });
      }
    });
  }

  updateWaterParams(name, value) {
    this.layer.meshs.forEach((water) => water.update(name, value));
  }

  setZoom(value, type) {
    if (this.layer && this.layer.meshs.length > 0) {
      this.layer.meshs.forEach((mesh) => {
        mesh.options[type] = value;
      });
    }
    this.viewer.threeLayer.map.fire('zoomend');
  }

  setintensity(val, type) {
    const matkeys = Object.keys(this.materials);
    matkeys.forEach((key) => {
      const sidemat = this.materials[key][1] ? this.materials[key][1] : this.materials[key];
      if (sidemat) {
        const field = type === 'ao' ? 'aoMapIntensity' : 'emissiveIntensity';
        const mapfield = type === 'ao' ? 'aoMap' : 'emissiveMap';
        sidemat[field] = val;
        if (sidemat[mapfield]) {
          sidemat[mapfield].needsUpdate = true;
        }
        sidemat.needsUpdate = true;
      }
    });
  }

  settexture(val, type) {
    const matkeys = Object.keys(this.materials);
    matkeys.forEach((key) => {
      const sidemat = this.materials[key][1] ? this.materials[key][1] : this.materials[key];
      if (sidemat) {
        const field = type === 'ao' ? 'aoMap' : 'emissiveMap';
        const valtexture = new THREE.TextureLoader().load(setMinioUrl(val, this.viewer.baseUrl));
        if (type !== 'ao') {
          valtexture.wrapS = THREE.RepeatWrapping;
          valtexture.wrapT = THREE.RepeatWrapping;
        }
        sidemat[field] = valtexture;
        if (type === 'window') {
          sidemat.emissive = new THREE.Color('#ffffff');
        }
        sidemat[field].needsUpdate = true;
        sidemat.needsUpdate = true;
      }
    });
  }

  toggle(isBool) {
    if (this.layer && this.layer.meshs.length > 0) {
      this.layer.meshs.forEach((mesh) => {
        isBool ? mesh.show() : mesh.hide();
      });
    }
  }

  destroy() {
    if (this.layer) this.viewer.threeLayer.removeMesh(this.layer.meshs);
  }
}
