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
// import { GeoJSONVectorTileLayer } from 'maptalks-gl';

import * as turf from '@turf/turf';
import * as maptalks from 'maptalks-gl';
import TWEEN from '@tweenjs/tween.js';
import * as THREE from 'three';
import BuildingBuffer from '../../../effects/geoutil/buildingbuffer';
import PlanBuffer from '../../../effects/geoutil/planbuffer';
import Building from '../../../effects/building';
import { setMinioUrl } from '../../../config';
import Tools from '../../../utils/Tools';
// import windowpng from '../../../../assets/images/map/windopng.jpg';
import Ocean from '../../../effects/Ocean';
// import request from '../../../utils/axios';
import River from '../../../effects/river';
import GeoJsonDecryptor from '../../../utils/GeoJsonDecryptor';

// import BuildingWorker from 'web-worker:../../../workerPools/workers/buildingBuffer.worker.js';

export default class GeoPolygon {
  constructor(viewer, options) {
    this.viewer = viewer;
    this.options = options;
    this.layerconfig = options;
    this.optionsField = {
      区域面: 'planStyle',
      建筑效果: 'buildingStyle',
      水体效果: 'waterStyle'
    };
    this.curOptions = options.rightSideOptions;

    this.curstyle =
      options.rightSideOptions[this.optionsField[options.rightSideOptions.renderType]];

    // 注册buildingworker

    const isrollup = false;
    let buildingWorker = null;
    if (isrollup) {
      // buildingWorker = new BuildingWorker();
    } else {
      buildingWorker = new URL(
        '../../../workerPools/workers/buildingBuffer.worker.js',
        import.meta.url
      );
    }
    this.viewer.workerManager.register('building', buildingWorker, { size: 'auto', weight: 2 });

    this.initLayerByOpt(viewer, options);
  }

  setCurStyle(rightSideOptions) {
    this.curOptions = rightSideOptions;
    this.curstyle = rightSideOptions[this.optionsField[rightSideOptions.renderType]];
  }

  initLayerByOpt(viewer, config) {
    this.storeField = {};
    const { url, name, id, enable } = config;
    this.materials = this.createMaterialByopt(this.curOptions);
    let decryptedData;
    // console.log('GeoPolygonUrl', setMinioUrl(url, this.viewer.baseUrl));
    try {
      const decryptor = new GeoJsonDecryptor();
      try {
        decryptor.loadFile(setMinioUrl(url, this.viewer.baseUrl)).then((res) => {
          const { decrypte, decryptTime } = res;
          decryptedData = decrypte;
          if (!decryptedData) {
            throw new Error('解密后的数据无效');
          }
          window.totalDecryptTime += decryptTime;

          const { features } = decryptedData;
          this.jsondata = decryptedData;
          this.dataProps = GeoPolygon.getPropsByjson(this.jsondata);
          const bbox = turf.bbox(decryptedData);
          const center = turf.center(decryptedData);
          this.center = center.geometry.coordinates;
          this.centerPt = viewer.threeLayer.coordinateToVector3(
            new maptalks.Coordinate(center.geometry.coordinates),
            0
          );
          const { renderType } = this.curOptions;

          this.getmesh(features, renderType).then((meshs) => {
            viewer.threeLayer.addMesh(meshs);

            this.layer = {
              meshs,
              id,
              name,
              getExtent: () => new maptalks.Extent(...bbox)
            };

            this.toggle(enable);

            const curfillmaker = this.curOptions.buildingStyle.fill.ftMarkerType;
            if (renderType === '建筑效果' && curfillmaker === 1) {
              const curuvtype = this.curOptions.buildingStyle.fill[curfillmaker].UVType;
              this.setSideUVtype(curuvtype);
            }

            if (this.options.onload) {
              this.options.onload();
              // this.addClipanimation(meshs);
            }
          });
        });
      } catch (error) {
        console.error('解密文件时发生错误:', error);
        // alert('解密过程中发生错误，请检查控制台以获取详细信息。');
        return;
      }
      // 获取数据
      // const response = await request({
      //   url: setMinioUrl(url, this.viewer.baseUrl),
      //   method: 'get',
      //   config: { showLoading: false }
      // });

      // if (!response || !response.data) {
      //   // const data = await response.json();
      //   console.log(response.data, 'response.data');
      // }
      // const urlSuffix = window.typeUrl.split('.').pop().toLowerCase();

      // let decryptedData;
      // if (fileType === 'geojson' || urlSuffix === 'json' || urlSuffix === 'geojson') {
      //   // const data = await response.data;
      //   // const geojson = data.json();
      //   decryptedData = response.data;
      //   // console.log(response.data, 'response.data');
      // } else if (urlSuffix === 'ftg') {
      //   const decryptor = new GeoJsonDecryptor();
      //   try {
      //     const { decrypte, decryptTime } = await decryptor.loadFile(
      //       setMinioUrl(url, this.viewer.baseUrl)
      //     );
      //     decryptedData = decrypte;
      //     window.totalDecryptTime += decryptTime;

      //     if (!decryptedData) {
      //       throw new Error('解密后的数据无效');
      //     }
      //   } catch (error) {
      //     console.error('解密文件时发生错误:', error);
      //     alert('解密过程中发生错误，请检查控制台以获取详细信息。');
      //     return;
      //   }
      // } else {
      //   throw new Error('不支持的文件格式');
      // }
      // else {
      //   // 解密数据
      //   const decryptor = new GeoJsonDecryptor();
      //   // const decryptedData = await decryptor.loadFile(setMinioUrl(url, this.viewer.baseUrl));
      //   const { decrypte, decryptTime } = await decryptor.loadFile(
      //     setMinioUrl(url, this.viewer.baseUrl)
      //   );

      //   decryptedData = decrypte;
      //   window.totalDecryptTime += decryptTime;
      //   if (!decryptedData) {
      //     throw new Error('解密后的数据无效');
      //   }
      // }
    } catch (error) {
      console.error('处理文件时发生错误:', error);
      // 处理错误后，可以选择返回一个明确的值或进行其他操作
    }
  }

  getmesh(features, renderType) {
    return new Promise((resolve) => {
      if (renderType === '水体效果') {
        const meshs = this.createWater(
          this.jsondata,
          this.curOptions,
          this.center,
          this.options.id
        );
        resolve(meshs);
      } else {
        console.log(renderType);
        this.geometrys = this.createGeometryByopt(features).then((res) => {
          this.geometrys = res;
          const meshs = this.createBuilding(this.options.id);
          resolve(meshs);
        });
      }
    });
  }

  // 没有加密原来的初始化图层
  // initLayerByOpt(viewer, config) {
  //   this.storeField = {};
  //   const { url, name, id, enable } = config;
  //   this.materials = this.createMaterialByopt(this.curOptions);
  //   // 获取数据
  //   // get('/funcity/json/building_gz_half.geojson')
  //   request({
  //     url: setMinioUrl(url, this.viewer.baseUrl),
  //     method: 'get',
  //     config: { showLoading: false }
  //   }).then(async (res) => {
  //     if (!res) return undefined;
  //     const { features } = res.data;

  //     // const decryptor = new GeoJson('ftb', 10);
  //     // try {
  //     //   // const decryptedText = decryptor.decryptFromString(res.data);
  //     //   // console.log('解密后的文本:', decryptedText);
  //     // } catch (error) {
  //     //   console.error('解密错误:', error);
  //     // }

  //     this.jsondata = res.data;
  //     const bbox = turf.bbox(res.data);
  //     const center = turf.center(res.data);
  //     this.center = center.geometry.coordinates;
  //     this.centerPt = viewer.threeLayer.coordinateToVector3(
  //       new maptalks.Coordinate(center.geometry.coordinates),
  //       0
  //     );

  //     const { renderType } = this.curOptions;
  //     let meshs = null;
  //     if (renderType === '水体效果') {
  //       meshs = this.createWater(this.jsondata, this.curOptions, this.center, this.options.id);
  //     } else {
  //       this.geometrys = await this.createGeometryByopt(features);
  //       meshs = this.createBuilding(this.options.id);
  //     }
  //     viewer.threeLayer.addMesh(meshs);
  //     this.layer = {
  //       meshs,
  //       id,
  //       name,
  //       getExtent: () => {
  //         return new maptalks.Extent(...bbox);
  //       }
  //     };
  //     this.toggle(enable);
  //     const curfillmaker = this.curOptions.buildingStyle.fill.ftMarkerType;
  //     if (renderType === '建筑效果' && curfillmaker === 1) {
  //       const curuvtype = this.curOptions.buildingStyle.fill[curfillmaker].UVType;
  //       this.setSideUVtype(curuvtype);
  //     }
  //     if (this.options.onload) {
  //       this.options.onload();
  //     }
  //     return null;
  //   });
  // }

  static getPropsByjson(json) {
    const { features } = json;
    let props = {};
    for (let index = 0; index < 3; index += 1) {
      const element = features[index];
      if (element) {
        props = { ...Object.keys(element.properties), ...props };
      }
    }
    return props;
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

  createWater(data, rightSideOptions, center, id) {
    const meshes = [];
    const opts = {
      options: rightSideOptions.waterStyle,
      center
    };
    const ocean = new Ocean(data, opts, this.viewer, id);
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

  createBuilding(id) {
    const meshs = [];
    const buildingkeys = Object.keys(this.materials);
    const geoKeys = Object.keys(this.geometrys);
    geoKeys.forEach((bkey) => {
      let curMat = null;
      if (this.geometrys.other) {
        curMat = this.materials[bkey];
      } else if (this.geometrys.def) {
        curMat = this.materials[buildingkeys[0]];
      } else {
        buildingkeys.forEach((key, index) => {
          const formernum = index === 0 ? -Infinity : parseFloat(buildingkeys[index - 1], 10);
          const curnum = index === buildingkeys.length - 1 ? Infinity : parseFloat(key, 10);
          if (bkey > formernum && bkey <= curnum) {
            curMat = this.materials[key];
          }
        });
      }
      this.geometrys[bkey].forEach((geo, index) => {
        if (!geo || !curMat) return;
        // console.log(geo);
        if (index === 0) {
          const build = new Building(
            geo,
            this.centerPt,
            // curMat[index] ? curMat[index] : curMat,
            new THREE.MeshStandardMaterial({ color: 0x00ff00 }),
            { buildingkey: bkey, meshType: 'top', ...this.curOptions },
            this.viewer,
            this.options.name,
            id
          );
          build.getObject3d().renderOrder = this.curOptions.renderOrder
            ? this.curOptions.renderOrder
            : 0;
          meshs.push(build);
        } else {
          // const formerMaterials = curMat[index] ? curMat[index] : curMat;
          const formerMaterials = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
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
          const build = new Building(
            geo,
            this.centerPt,
            formerMaterials,
            { buildingkey: bkey, meshType: 'side', ...this.curOptions },
            this.viewer,
            this.options.name,
            id
          );
          build.getObject3d().renderOrder = this.curOptions.renderOrder
            ? this.curOptions.renderOrder
            : 0;
          meshs.push(build);
        }
      });
    });
    const { curstyle } = this;
    if (curstyle.fill && curstyle.fill[curstyle.fill.ftMarkerType].ColorAdd) {
      meshs.forEach((mesh) => {
        mesh.options.bloom = true;
      });
    }
    this.addWindowMat(meshs);
    return meshs;
  }

  addClipanimation(meshs) {
    if (!meshs[0].getObject3d().material) return;
    const renderer = this.viewer.threeLayer.getThreeRenderer();
    const localPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    renderer.localClippingEnabled = true;
    const z = this.viewer.threeLayer.altitudeToVector3(-300, -300).x;
    meshs.forEach((mesh) => {
      mesh.getObject3d().material.clippingPlanes = [localPlane];
      mesh.getObject3d().material.clipIntersection = true;
      mesh.getObject3d().material.clipShadows = true;
      mesh
        .getObject3d()
        .position.set(mesh.getObject3d().position.x, mesh.getObject3d().position.y, z);
    });
    this.tween = new TWEEN.Tween({
      height: z
    })
      .to({ height: 0 }, 4000)
      // 正在执行：动画片段tween正在执行的时候触发onUpdate
      // tween动画执行期间，.onUpdate()重复执行
      .onUpdate((obj) => {
        console.log(obj.height);
        meshs.forEach((mesh) => {
          mesh
            .getObject3d()
            .position.set(mesh.getObject3d().position.x, mesh.getObject3d().position.y, obj.height);
        });
      })
      // 执行完成：动画片段tween执行完成的时候触发onComplete
      .onComplete(() => {
        this.tween.stop();
        this.tween = null;
      })
      .start();
  }

  createMaterialByopt() {
    // 清除原先的材质资源
    if (this.materials) {
      const mkeys = Object.keys(this.materials);
      mkeys.forEach((mk) => {
        if (this.materials[mk][0]) {
          GeoPolygon.disposeMat(this.materials[mk][0]);
          GeoPolygon.disposeMat(this.materials[mk][1]);
        } else {
          GeoPolygon.disposeMat(this.materials[mk]);
        }
      });
      this.materials = null;
    }
    const { renderType } = this.curOptions;
    if (renderType === '区域面') {
      return this.setPlanStyleByOpts();
    }
    if (renderType === '建筑效果') {
      return this.setBuildingStyleByOpts();
    }
    if (renderType === '水体效果') {
      return null;
    }
    return null;
  }

  static disposeMat(mat) {
    mat.aoMap && mat.aoMap.dispose();
    mat.emissiveMap && mat.emissiveMap.dispose();
    mat.alphaMap && mat.alphaMap.dispose();
    mat.dispose();
  }

  createGeometryByopt(feas) {
    // console.log(feas, 'feas');
    const feaByOpts = {};
    const layer = this.viewer.threeLayer;
    const { curstyle } = this;
    const rightSideOptions = this.curOptions;
    const { renderType } = rightSideOptions;
    const curfill = curstyle.fill[curstyle.fill.ftMarkerType];
    const filter = curfill.colorFilter ? curfill.colorFilter : curfill.uvFilter;
    if (renderType === '水体效果') {
      feaByOpts.def = [];
    } else {
      if (!curfill.fillByKey) {
        feaByOpts.def = [];
      }
      if (filter.fieldType !== 'number') {
        feaByOpts.other = [];
      }
    }
    feas.forEach((fea) => {
      if (renderType === '水体效果') {
        feaByOpts.def.push(fea);
      } else {
        const props = fea.properties;

        if (!curfill.fillByKey) {
          feaByOpts.def.push(fea);
          return;
        }
        if (filter.fieldType !== 'number') {
          if (this.materials[props[curfill.fillByKey]]) {
            if (!feaByOpts[props[curfill.fillByKey]]) {
              feaByOpts[props[curfill.fillByKey]] = [];
            }
            feaByOpts[props[curfill.fillByKey]].push(fea);
            return;
          }
          feaByOpts.other.push(fea);
          return;
        }
        const curpropsValue = props[curfill.fillByKey];
        if (!feaByOpts[curpropsValue]) {
          feaByOpts[curpropsValue] = [];
        }
        feaByOpts[curpropsValue].push(fea);
        // keys.forEach((key, index) => {
        //   const formernum = index === 0 ? -Infinity : parseFloat(keys[index - 1], 10);
        //   const curnum = index === keys.length - 1 ? Infinity : parseFloat(key, 10);
        //   if (curpropsValue > formernum && curpropsValue <= curnum) {
        //     this.feaByOpts[key].push(fea);
        //   }
        // });
      }
    });

    return new Promise((resolve) => {
      BuildingBuffer.getGeometriesByOptions({
        workerManager: this.viewer.workerManager,
        feaByOpts,
        layer,
        curstyle,
        centerPt: this.centerPt
      }).then((res) => {
        resolve(res);
      });
    });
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

  setPlanStyleByOpts() {
    const materials = {};
    const { curstyle } = this;
    let aotexture;
    let windowtexture;

    if (curstyle.AOMap && curstyle.AOMap.enable) {
      aotexture = new THREE.TextureLoader().load(
        setMinioUrl(curstyle.AOMap.AOMapUrl, this.viewer.baseUrl)
      );
    }
    // if (curstyle.windowFill && curstyle.windowFill.enable) {
    //   windowtexture = new THREE.TextureLoader().load(
    //     setMinioUrl(curstyle.windowFill.fillByKey, this.viewer.baseUrl)
    //   );
    //   windowtexture.wrapS = THREE.RepeatWrapping;
    //   windowtexture.wrapT = THREE.RepeatWrapping;
    // }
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
        // if (windowtexture) {
        //   materials[filterArrKeys[0]].emissiveMap = windowtexture;
        //   materials[filterArrKeys[0]].emissiveIntensity = curstyle.windowFill.lightIntensity;
        //   materials[filterArrKeys[0]].emissive = new THREE.Color('#ffffff');
        //   materials[filterArrKeys[0]].needsUpdate = true;
        // }
      } else {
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
          // if (windowtexture) {
          //   materials[key].emissiveMap = windowtexture;
          //   materials[key].emissiveIntensity = curstyle.windowFill.lightIntensity;
          //   materials[key].emissive = new THREE.Color('#ffffff');
          //   materials[key].needsUpdate = true;
          // }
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
    let toptexture;
    let sidetexture;
    const repeadV2 = new THREE.Vector2(
      1,
      opt.UVType === '拉伸' ? 1 : 50 / (opt.UVHeight ? opt.UVHeight : 30)
    );
    if (opt.topUrl) {
      toptexture = new THREE.TextureLoader().load(setMinioUrl(opt.topUrl, this.viewer.baseUrl));
      toptexture.wrapS = type === 'plan' ? uvtype : THREE.RepeatWrapping;
      toptexture.wrapT = type === 'plan' ? uvtype : THREE.RepeatWrapping;
      sidetexture = new THREE.TextureLoader().load(setMinioUrl(opt.sideUrl, this.viewer.baseUrl));

      sidetexture.wrapS = THREE.RepeatWrapping;
      sidetexture.wrapT = THREE.RepeatWrapping;
      sidetexture.repeat = repeadV2;
    } else {
      toptexture = new THREE.Texture();
      sidetexture = new THREE.Texture();
    }

    // sidetexture.needsUpdate = true;
    let alphatexture;
    if (opt.alphaUrl) {
      alphatexture = new THREE.TextureLoader().load(setMinioUrl(opt.alphaUrl, this.viewer.baseUrl));
      alphatexture.wrapS = THREE.RepeatWrapping;
      alphatexture.wrapT = THREE.RepeatWrapping;
      alphatexture.repeat = repeadV2;
      // alphatexture.needsUpdate = true;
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
    // if (maps.windowtexture) {
    //   sideMaterial.emissiveMap = maps.windowtexture;
    //   sideMaterial.emissiveIntensity = opt.windowFill.lightIntensity;
    //   sideMaterial.emissive = new THREE.Color('#ffffff');
    //   sideMaterial.needsUpdate = true;
    // }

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

  setBuildingStyleByOpts() {
    const materials = {};
    const { curstyle } = this;
    let aotexture;
    let windowtexture;

    if (curstyle.AOMap && curstyle.AOMap.enable) {
      aotexture = new THREE.TextureLoader().load(
        setMinioUrl(curstyle.AOMap.AOMapUrl, this.viewer.baseUrl)
      );
    }
    // if (curstyle.windowFill && curstyle.windowFill.enable) {
    //   windowtexture = new THREE.TextureLoader().load(
    //     setMinioUrl(curstyle.windowFill.fillByKey, this.viewer.baseUrl)
    //   );
    //   windowtexture.wrapS = THREE.RepeatWrapping;
    //   windowtexture.wrapT = THREE.RepeatWrapping;
    // }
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
        // if (windowtexture) {
        //   materials[filterArrKeys[0]].emissiveMap = windowtexture;
        //   materials[filterArrKeys[0]].emissiveIntensity = curstyle.windowFill.lightIntensity;
        //   materials[filterArrKeys[0]].emissive = new THREE.Color('#ffffff');
        //   materials[filterArrKeys[0]].needsUpdate = true;
        // }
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
          // if (windowtexture) {
          //   materials[key].emissiveMap = windowtexture;
          //   materials[key].emissiveIntensity = curstyle.windowFill.lightIntensity;
          //   materials[key].emissive = new THREE.Color('#ffffff');
          //   materials[key].needsUpdate = true;
          // }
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

  addWindowMat(meshs) {
    const curfill = this.curstyle.windowFill;

    const textures = {};
    const filterArrKeys = Object.keys(curfill?.uvFilter?.filterArr || {});
    if (!curfill.fillByKey && filterArrKeys.length > 0) {
      textures[filterArrKeys[0]] = this.createTextureByopts({
        url: curfill.uvFilter.filterArr[filterArrKeys[0]].winodwUrl,
        UVscale: curfill.UVscale,
        UVOffset: curfill.UVOffset,
        UVroll: curfill.UVroll
      });
    } else {
      filterArrKeys.forEach((key) => {
        textures[key] = this.createTextureByopts({
          url: curfill.uvFilter.filterArr[key].winodwUrl,
          UVscale: curfill.UVscale,
          UVOffset: curfill.UVOffset,
          UVroll: curfill.UVroll
        });
      });
    }

    const texturekeys = Object.keys(textures);
    meshs.forEach((m) => {
      const opt = m.options.options;
      if (opt.meshType === 'side') {
        const key = opt.buildingkey;
        const curmat = m.getObject3d().material;
        if (curfill.enable) {
          let curtexture = null;
          if (this.geometrys.other) {
            curtexture = textures[key];
          } else if (this.geometrys.def) {
            curtexture = textures[texturekeys[0]];
          } else {
            texturekeys.forEach((tkey, index) => {
              const formernum = index === 0 ? -Infinity : parseFloat(texturekeys[index - 1], 10);
              const curnum = index === texturekeys.length - 1 ? Infinity : parseFloat(tkey, 10);
              if (key > formernum && key <= curnum) {
                curtexture = textures[tkey];
              }
            });
          }
          curmat.emissiveMap = curtexture;
          curmat.emissiveIntensity = curtexture ? curfill.lightIntensity : 0;
          const ecolor = new THREE.Color(curfill.windowColor);
          curmat.emissive = ecolor;
        } else {
          curmat.emissiveMap && curmat.emissiveMap.dispose();
          curmat.emissiveMap = null;
          curmat.emissiveIntensity = 0;
        }
        curmat.needsUpdate = true;
      }
    });
  }

  createTextureByopts(opts) {
    const newtexture = new THREE.TextureLoader().load(setMinioUrl(opts.url, this.viewer.baseUrl));
    newtexture.wrapS = THREE.RepeatWrapping;
    newtexture.wrapT = THREE.RepeatWrapping;
    newtexture.repeat.set(1 / opts.UVscale[0], 1 / opts.UVscale[1]);
    newtexture.offset.set(...opts.UVOffset);
    newtexture.roll = opts.UVroll;
    return newtexture;
  }

  setResUrl(url) {
    // if (url.indexOf('/assets/') !== -1) {
    //   return url;
    // }
    return setMinioUrl(url, this.viewer.baseUrl);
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

  // 效果设置 包括图层类型切换和填充类型切换
  async switchRenderType(value) {
    this.setCurStyle(value.rightSideOptions);
    const rightOption = this.curOptions;
    this.materials = this.createMaterialByopt();

    const { features } = this.jsondata;
    const { renderType } = rightOption;

    this.viewer.threeLayer.removeMesh(this.layer.meshs);
    let meshs = null;
    if (renderType === '水体效果') {
      meshs = this.createWater(this.jsondata, rightOption, this.center);
    } else {
      console.log(rightOption);
      this.geometrys = await this.createGeometryByopt(features);
      meshs = this.createBuilding();
    }

    this.viewer.threeLayer.addMesh(meshs);
    this.layer.meshs = meshs;
    this.toggle(this.options.enable);
  }

  // 样式修改
  switchStyle(value) {
    const isNeedReload = this.isShouldUpdateAll(value.rightSideOptions);
    if (isNeedReload) {
      this.switchRenderType(value);
    } else {
      this.setCurStyle(value.rightSideOptions);
      const { renderType } = this.curOptions;
      if (renderType !== '水体效果') {
        this.materials = this.createMaterialByopt();
        const buildingkeys = Object.keys(this.materials);
        const { curstyle } = this;

        this.layer.meshs.forEach((mesh) => {
          const bkey = mesh.options.options.buildingkey;
          let curMat = null;
          if (this.geometrys.other) {
            curMat = this.materials[bkey];
          } else if (this.geometrys.def) {
            curMat = this.materials[buildingkeys[0]];
          } else {
            // eslint-disable-next-line sonarjs/no-identical-functions
            buildingkeys.forEach((key, index) => {
              const formernum = index === 0 ? -Infinity : parseFloat(buildingkeys[index - 1], 10);
              const curnum = index === buildingkeys.length - 1 ? Infinity : parseFloat(key, 10);
              if (bkey > formernum && bkey <= curnum) {
                curMat = this.materials[key];
              }
            });
          }
          const { meshType } = mesh.options.options;
          if (meshType === 'top') {
            mesh.getObject3d().material = curMat[0] ?? curMat;
            mesh.getObject3d().material.needsUpdate = true;
          } else {
            mesh.getObject3d().material = curMat[1] ?? curMat;
            mesh.getObject3d().material.needsUpdate = true;
          }
          if (curstyle.fill && curstyle.fill[curstyle.fill.ftMarkerType].ColorAdd) {
            mesh.options.bloom = true;
          } else {
            mesh.options.bloom = false;
          }
        });
        this.addWindowMat(this.layer.meshs);
      }
    }

    // 同步偏移配置
    this.setUVOffset(value.rightSideOptions);
  }

  resetStyle(value) {
    this.switchRenderType(value);
    this.setUVOffset(value.rightSideOptions);
  }

  // 比对两次参数，判断是否需要重置
  isShouldUpdateAll(rightSideOptions) {
    const { renderType } = rightSideOptions;
    const currendertype = this.curOptions.renderType;
    if (renderType !== currendertype) return true;
    const style = rightSideOptions[this.optionsField[rightSideOptions.renderType]];
    const { curstyle } = this;
    if (!style.fill || !curstyle.fill || style.fill.ftMarkerType !== curstyle.fill.ftMarkerType)
      return true;
    const ftMarkerType = style.fill[style.fill.ftMarkerType];
    const curftMarkerType = curstyle.fill[curstyle.fill.ftMarkerType];
    if (ftMarkerType.fillByKey !== curftMarkerType.fillByKey) return true;
    const filter = ftMarkerType.colorFilter ? ftMarkerType.colorFilter : ftMarkerType.uvFilter;
    const curfilter = curftMarkerType.colorFilter
      ? curftMarkerType.colorFilter
      : curftMarkerType.uvFilter;
    if (filter.fieldType !== curfilter.fieldType) return true;
    return false;
  }

  // 修改窗体参数
  setWindowStyle(value) {
    this.setCurStyle(value);
    this.addWindowMat(this.layer.meshs);
  }

  // 设置高度倍数
  async setGeometryByOpt(rightSideOptions) {
    this.setCurStyle(rightSideOptions);
    this.curOptions = rightSideOptions;
    this.geometrys = await this.createGeometryByopt(this.jsondata.features);
    // this.createGeometryByopt(this.jsondata.features);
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
    this.setCurStyle(val);
    this.materials = this.createMaterialByopt();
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

  setRenderOrder(value) {
    this.layer.meshs.forEach((mesh) => {
      const object3d = mesh.getObject3d();
      object3d.renderOrder = value;
    });
  }

  // 贴图类型
  setSideUVtype(val) {
    this.layer.meshs.forEach((mesh) => {
      if (mesh.options.options.meshType === 'top') return;
      const sidemat = mesh.getObject3d().material;
      const curheight = sidemat.realHeight ? sidemat.realHeight : 50;

      // sidemat.map.wrapS = val === '拉伸' ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
      // sidemat.map.wrapT = val === '拉伸' ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
      if (sidemat.map) {
        sidemat.map.repeat = new THREE.Vector2(
          1,
          val === '拉伸' ? 1 : 50 / this.storeField.UVHeight
        );
      }
      // sidemat.map.needsUpdate = true;
      if (sidemat.alphaMap) {
        sidemat.alphaMap.repeat = new THREE.Vector2(
          1,
          val === '拉伸' ? 1 : 50 / this.storeField.UVHeight
        );
        // sidemat.alphaMap.needsUpdate = true;
      }
      if (sidemat.emissiveMap) {
        sidemat.emissiveMap.repeat = new THREE.Vector2(
          1,
          val === '拉伸' ? 1 : curheight / this.storeField.UVHeight
        );
        // sidemat.emissiveMap.needsUpdate = true;
      }
      sidemat.needsUpdate = true;
    });
    this.storeField.UVType = val;
  }

  // 窗户贴图类型
  setWindowSideUVtype(val) {
    this.layer.meshs.forEach((mesh) => {
      if (mesh.options.options.meshType === 'top') return;
      const sidemat = mesh.getObject3d().material;
      const curheight = sidemat.realHeight ? sidemat.realHeight : 50;
      sidemat.emissiveMap.repeat = new THREE.Vector2(
        1,
        val === '拉伸' ? 1 : curheight / this.storeField.UVHeight
      );
      // sidemat.emissiveMap.needsUpdate = true;
      sidemat.needsUpdate = true;
    });
  }

  // 贴图倍数
  setUVHeight(val) {
    this.storeField.UVHeight = val;
    this.layer.meshs.forEach((mesh) => {
      if (mesh.options.options.meshType === 'top') return;
      const sidemat = mesh.getObject3d().material;
      sidemat.map.repeat = new THREE.Vector2(1, 50 / val);
      // sidemat.map.needsUpdate = true;
      if (sidemat.alphaMap) {
        sidemat.alphaMap.repeat = new THREE.Vector2(1, 50 / val);
        // sidemat.alphaMap.needsUpdate = true;
      }
      sidemat.needsUpdate = true;
    });
  }

  // 窗户贴图倍数
  setWindowUVHeight(val) {
    this.layer.meshs.forEach((mesh) => {
      if (mesh.options.options.meshType === 'top') return;
      const sidemat = mesh.getObject3d().material;
      const curheight = sidemat.realHeight ? sidemat.realHeight : 50;
      sidemat.emissiveMap.repeat = new THREE.Vector2(1, curheight / val);
      // sidemat.emissiveMap.needsUpdate = true;
      sidemat.needsUpdate = true;
    });
  }

  setWindowUVOffset(val) {
    this.layer.meshs.forEach((mesh) => {
      if (mesh.options.options.meshType === 'top') return;
      const sidemat = mesh.getObject3d().material;
      sidemat.emissiveMap.offset.set(...val);
      // sidemat.emissiveMap.needsUpdate = true;
      sidemat.needsUpdate = true;
    });
  }

  setWindowUVscale(val) {
    this.layer.meshs.forEach((mesh) => {
      if (mesh.options.options.meshType === 'top') return;
      const sidemat = mesh.getObject3d().material;
      sidemat.emissiveMap.repeat.set(1 / val[0], 1 / val[1]);
      // sidemat.emissiveMap.needsUpdate = true;
      sidemat.needsUpdate = true;
    });
  }

  // 贴图偏移
  setUVOffset(val) {
    this.layer.meshs.forEach((mesh) => {
      mesh.options.options = { ...mesh.options.options, ...val };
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

  setWindowIntensity(val) {
    this.layer.meshs.forEach((mesh) => {
      if (mesh.options.options.meshType === 'top') return;
      const sidemat = mesh.getObject3d().material;
      if (sidemat.emissiveMap) {
        sidemat.emissiveIntensity = val;
      } else {
        sidemat.emissiveIntensity = 0;
      }
      sidemat.needsUpdate = true;
    });
  }

  setWindowColor(val) {
    this.layer.meshs.forEach((mesh) => {
      if (mesh.options.options.meshType === 'top') return;
      const sidemat = mesh.getObject3d().material;
      if (sidemat.emissiveMap) {
        sidemat.emissive = new THREE.Color(val);
      }
      sidemat.needsUpdate = true;
    });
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
          // sidemat[mapfield].needsUpdate = true;
        }
        sidemat.needsUpdate = true;
      }
    });
  }

  setAoMapIntensity(val) {
    this.layer.meshs.forEach((mesh) => {
      if (mesh.options.options.meshType === 'top') return;
      const sidemat = mesh.getObject3d().material;
      sidemat.aoMapIntensity = val;
      sidemat.formerao = val;
      sidemat.needsUpdate = true;
    });
  }

  setAOenable(bool) {
    this.layer.meshs.forEach((mesh) => {
      if (mesh.options.options.meshType === 'top') return;
      const sidemat = mesh.getObject3d().material;
      if (!sidemat.formerao) {
        sidemat.formerao = sidemat.aoMapIntensity;
      }
      sidemat.aoMapIntensity = bool ? sidemat.formerao : 0;
      sidemat.needsUpdate = true;
    });
  }

  settexture(val, type) {
    this.layer.meshs.forEach((mesh) => {
      if (mesh.options.options.meshType === 'top') return;
      const sidemat = mesh.getObject3d().material;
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
        // sidemat[field].needsUpdate = true;
        sidemat.needsUpdate = true;
      }
    });
  }

  toggle(isBool) {
    this.options.enable = isBool;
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
