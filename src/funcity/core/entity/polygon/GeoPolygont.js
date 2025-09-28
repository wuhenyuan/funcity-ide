/* eslint-disable sonarjs/cognitive-complexity */
/* eslint-disable no-unused-expressions */
/* eslint-disable no-param-reassign */
/*
 * @Author: 苏东鹏
 * @Date: 2023-10-27 15:33:44
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2025-09-19 17:27:20
 * @Description:  Geojson 数据
 */
// import { GeoJSONVectorTileLayer } from 'maptalks-gl';

import * as turf from '@turf/turf';
import * as maptalks from 'maptalks-gl';
import TWEEN from '@tweenjs/tween.js';
import * as THREE from 'three';
import BuildingBuffer from '../../../effects/geoutil/buildingbufferT';
import PlanBuffer from '../../../effects/geoutil/planbuffer';
import Building from '../../../effects/building';
import { setMinioUrl } from '../../../config';
import Tools from '../../../utils/Tools';
// import windowpng from '../../../../assets/images/map/windopng.jpg';
import Ocean from '../../../effects/Ocean';
// import request from '../../../utils/axios';
import River from '../../../effects/river';
import GeoJsonDecryptor from '../../../utils/GeoJsonDecryptor';
import Building3DStandardMaterial from './Buidling3DStandardMaterial';
import TextureArrayToData3D from './TextureArrayToData3D';

// eslint-disable-next-line import/extensions
import BuildingWorker from '../../../workerPools/workers/buildingBuffer.worker.js?worker';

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

    // const isrollup = false;
    // let buildingWorker = null;
    // if (isrollup) {
    //   // buildingWorker = new BuildingWorker();
    // } else {
    //   // buildingWorker = new URL(
    //   //   '../../../workerPools/workers/buildingBuffer.worker.js',
    //   //   import.meta.url
    //   // );
    // }
    // function getWorker() {
    //   return BuildingWorker;
    // }
    this.viewer.workerManager.register('building', BuildingWorker, { size: 'auto', weight: 2 });
    this.matbuilder = new TextureArrayToData3D(this.viewer.threeLayer.getThreeRenderer(), {
      width: 1024, // 目标切片宽
      height: 1024, // 目标切片高
      fit: 'cover', // cover / containEdge / stretch
      storeSRGB: true // 输出是否保存为 sRGB 编码（颜色贴图时建议 true）
    });
    this.initLayerByOpt(viewer, options);
    window.geopolygong = this;
  }

  setCurStyle(rightSideOptions) {
    this.curOptions = rightSideOptions;
    this.curstyle = rightSideOptions[this.optionsField[rightSideOptions.renderType]];
  }

  async initLayerByOpt(viewer, config) {
    this.storeField = {};
    const { url, name, id, enable } = config;
    this.materials = this.createMaterialByopt(this.curOptions);
    const { renderType } = this.curOptions;
    if (renderType !== '水体效果') {
      this.newmat = await this.getBuildingMat();
    }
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
        // eslint-disable-next-line no-console
        console.error('解密文件时发生错误:', error);
        // alert('解密过程中发生错误，请检查控制台以获取详细信息。');
        return;
      }
    } catch (error) {
      // eslint-disable-next-line no-console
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
        this.geometrys = this.createGeometryByopt(features).then((res) => {
          this.geometrys = res;
          this.setAttrByopts();
          const meshs = this.createBuilding(this.options.id);
          resolve(meshs);
        });
      }
    });
  }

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
            // new THREE.MeshStandardMaterial({ color: 0x00ff00 }),
            this.newmat[0],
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
          // const formerMaterials = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
          const formerMaterials = this.newmat[1];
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

  static loadTextureAsync(url, loader, type = 'other') {
    return new Promise((resolve, reject) => {
      if (url !== '' && url !== undefined) {
        loader.load(
          url,
          (tex) => {
            // 颜色贴图：标注 sRGB，后续采样才会被解码到线性
            if ('colorSpace' in tex) tex.colorSpace = THREE.SRGBColorSpace;
            resolve(tex);
          },
          undefined,
          (err) => reject(err)
        );
      } else {
        const rgbanum = type === 'other' ? 255 : 0;
        const data = new Uint8Array([rgbanum, rgbanum, rgbanum, rgbanum]); // RGBA 白色
        const whiteTex = new THREE.DataTexture(data, 1, 1, THREE.RGBAFormat);
        whiteTex.needsUpdate = true;
        resolve(whiteTex);
      }
    });
  }

  async getBuildingMat() {
    // const loader = new THREE.TextureLoader();
    const loader = this.getloader();
    const { curstyle } = this;
    const curfill = curstyle.fill[curstyle.fill.ftMarkerType];
    const filter = curfill.colorFilter ? curfill.colorFilter : curfill.uvFilter;
    const { topdata3d, sidedata3d, alphadata3d } = await this.getBuildingVolume(filter, loader);
    const windowdata3d = await this.getWindowVolume(loader);

    let aotexture = null;
    if (curstyle.AOMap && curstyle.AOMap.enable) {
      aotexture = loader.load(setMinioUrl(curstyle.AOMap.AOMapUrl, this.viewer.baseUrl));
    }

    const topmat = new Building3DStandardMaterial({
      color: '#ffffff',
      roughness: 0.6,
      metalness: 0.2,

      map3D: topdata3d, // 你的 Data3DTexture
      attrName: 'mapindex', // 几何里的属性名（默认就是 'floors'）
      windowAttrName: 'windowindex',
      zMode: 'index', // 'index'：floors=0..D-1；'normalized'：floors=0..1
      zBias: 0.0, // z 方向微调（+0.5/-0.5 一类的小偏置）
      zClamp: true, // z 是否夹到 [0,1]
      srgb: true, // 你的体数据是“颜色”就开；是“数值场”就关
      toneMapped: true // 需要参与色调映射就开；UI/霓虹可关
    });

    const sidemat = new Building3DStandardMaterial({
      color: '#ffffff',
      roughness: 0.6,
      metalness: 0.2,
      map3D: sidedata3d, // 你的 Data3DTexture
      alphaMap3D: alphadata3d,
      emissiveMap3D: windowdata3d,

      attrName: 'mapindex', // 几何里的属性名（默认就是 'floors'）
      windowAttrName: 'windowindex',
      zMode: 'index', // 'index'：floors=0..D-1；'normalized'：floors=0..1
      zBias: 0.0, // z 方向微调（+0.5/-0.5 一类的小偏置）
      zClamp: true, // z 是否夹到 [0,1]
      srgb: true, // 你的体数据是“颜色”就开；是“数值场”就关
      toneMapped: true // 需要参与色调映射就开；UI/霓虹可关
    });
    if (aotexture) {
      sidemat.aoMap = aotexture;
      sidemat.aoMapIntensity = curstyle.AOMap.intensity;
    }
    topmat.transparent = true;
    sidemat.transparent = true;

    return [topmat, sidemat];
  }

  async getWindowVolume(loader) {
    // 随高度窗体贴图
    const windfillarr = this.curstyle.windowFill.uvFilter.filterArr;
    const windowinputs = [];
    Object.keys(windfillarr).forEach((key) => {
      windowinputs.push(setMinioUrl(windfillarr[key].winodwUrl, this.viewer.baseUrl));
    });
    let windowtextures;
    try {
      windowtextures = await Promise.all(
        windowinputs.map((u) => GeoPolygon.loadTextureAsync(u, loader, 'window'))
      );
    } catch (error) {
      // eslint-disable-next-line no-console
      console.log(error);
    }

    return this.matbuilder.build(windowtextures).volume;
  }

  async getBuildingVolume(filter, loader) {
    const filterKeys = Object.keys(filter.filterArr);
    const topinputs = [];
    const sideinputs = [];
    const alphainputs = [];
    let iscolor = false;
    // 随高度贴图
    filterKeys.forEach((key) => {
      if (filter.filterArr[key].color) {
        topinputs.push(filter.filterArr[key].color);
        sideinputs.push(filter.filterArr[key].color);
        alphainputs.push('#ffffff');
        iscolor = true;
      } else {
        topinputs.push(setMinioUrl(filter.filterArr[key].topUrl, this.viewer.baseUrl));
        sideinputs.push(setMinioUrl(filter.filterArr[key].sideUrl, this.viewer.baseUrl));
        alphainputs.push(setMinioUrl(filter.filterArr[key].alphaUrl, this.viewer.baseUrl));
      }
    });
    let toptextures;
    let sidetextures;
    let alphatextures;
    if (iscolor) {
      toptextures = topinputs;
      sidetextures = sideinputs;
      alphatextures = alphainputs;
    } else {
      try {
        toptextures = await Promise.all(
          topinputs.map((u) => GeoPolygon.loadTextureAsync(u, loader))
        );
        sidetextures = await Promise.all(
          sideinputs.map((u) => GeoPolygon.loadTextureAsync(u, loader))
        );
        alphatextures = await Promise.all(
          alphainputs.map((u) => GeoPolygon.loadTextureAsync(u, loader))
        );
      } catch (error) {
        // eslint-disable-next-line no-console
        console.log(error);
      }
    }

    const topdata3d = this.matbuilder.build(toptextures).volume;
    const sidedata3d = this.matbuilder.build(sidetextures).volume;
    const alphadata3d = this.matbuilder.build(alphatextures).volume;
    return {
      topdata3d,
      sidedata3d,
      alphadata3d
    };
  }

  static disposeMat(mat) {
    mat.aoMap && mat.aoMap.dispose();
    mat.emissiveMap && mat.emissiveMap.dispose();
    mat.alphaMap && mat.alphaMap.dispose();
    mat.dispose();
  }

  createGeometryByopt(feas) {
    // console.log(feas, 'feas');
    const layer = this.viewer.threeLayer;
    const { curstyle } = this;
    // const curfill = curstyle.fill[curstyle.fill.ftMarkerType];
    // const filter = curfill.colorFilter ? curfill.colorFilter : curfill.uvFilter;

    // const feaWithIndex = feas.map((fea,index) => this.setTextureIndex(fea, filter));
    const feaWithIndex = feas.map((fea, index) => {
      fea.feaIndex = index;
      return fea;
    });
    return new Promise((resolve) => {
      BuildingBuffer.getGeometriesByOptions({
        workerManager: this.viewer.workerManager,
        feas: feaWithIndex,
        layer,
        curstyle,
        centerPt: this.centerPt
      }).then((res) => {
        resolve(res);
      });
    });
  }

  setAttrByopts() {
    const { curstyle } = this;
    const windowfill = curstyle.windowFill;
    const curfill = curstyle.fill[curstyle.fill.ftMarkerType];

    const geometrys = this.geometrys.def;
    const { features } = this.jsondata;
    const feamapindexes = features.map((feature) =>
      GeoPolygon.setTextureIndex(feature, curfill, windowfill)
    );
    const topgeo = geometrys[0];
    const sidegeo = geometrys[1];
    const topindex = topgeo.attributes.feaIndex.array;
    const sideindex = sidegeo.attributes.feaIndex.array;
    const topN = topindex.length;
    const topmapindex = new Float32Array(topN);
    const topwindowindex = new Float32Array(topN);
    for (let i = 0; i < topN; i += 1) {
      topmapindex[i] = feamapindexes[topindex[i]].mapindex; // O(1) 访问，CPU cache 友好
      topwindowindex[i] = feamapindexes[topindex[i]].windowindex; // O(1) 访问，CPU cache 友好
    }

    const sideN = topindex.length;
    const sidemapindex = new Float32Array(sideN);
    const sidewindowindex = new Float32Array(sideN);
    for (let i = 0; i < sideN; i += 1) {
      sidemapindex[i] = feamapindexes[sideindex[i]].mapindex; // O(1) 访问，CPU cache 友好
      sidewindowindex[i] = feamapindexes[sideindex[i]].windowindex; // O(1) 访问，CPU cache 友好
    }
    Tools.upsertAttribute(topgeo, 'mapindex', topmapindex);
    Tools.upsertAttribute(sidegeo, 'mapindex', sidemapindex);
    Tools.upsertAttribute(topgeo, 'windowindex', topwindowindex);
    Tools.upsertAttribute(sidegeo, 'windowindex', sidewindowindex);
  }

  static setTextureIndex(fea, curfill, windowfill) {
    const filter = curfill.colorFilter ? curfill.colorFilter : curfill.uvFilter;
    const filterKeys = Object.keys(filter.filterArr);
    const windowfilterKeys = Object.keys(windowfill.uvFilter.filterArr);
    let mapindex = 0;
    let windowindex = 0;
    if (fea.properties[curfill.fillByKey]) {
      const curvalue = fea.properties[curfill.fillByKey];
      filterKeys.forEach((key, index) => {
        if (filter.fieldType === 'number') {
          const formernum = index === 0 ? -Infinity : parseFloat(filterKeys[index - 1], 10);
          const curnum = index === filterKeys.length - 1 ? Infinity : parseFloat(key, 10);
          if (curvalue > formernum && curvalue <= curnum) {
            mapindex = index;
          }
        } else if (curvalue === key) {
          mapindex = index;
        }
      });
    }
    // 窗体
    if (fea.properties[windowfill.fillByKey]) {
      const curvalue = fea.properties[windowfill.fillByKey];
      windowfilterKeys.forEach((key, index) => {
        if (windowfill.uvFilter.fieldType === 'number') {
          const formernum = index === 0 ? -Infinity : parseFloat(windowfilterKeys[index - 1], 10);
          const curnum = index === windowfilterKeys.length - 1 ? Infinity : parseFloat(key, 10);
          if (curvalue > formernum && curvalue <= curnum) {
            windowindex = index;
          }
        } else if (curvalue === key) {
          windowindex = index;
        }
      });
    }
    return { mapindex, windowindex };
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
    // eslint-disable-next-line no-console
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
    this.newmat = await this.getBuildingMat();

    const { features } = this.jsondata;
    const { renderType } = rightOption;

    this.viewer.threeLayer.removeMesh(this.layer.meshs);
    let meshs = null;
    if (renderType === '水体效果') {
      meshs = this.createWater(this.jsondata, rightOption, this.center);
    } else {
      this.geometrys = await this.createGeometryByopt(features);
      this.setAttrByopts();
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

  resetMatAttr(value) {
    this.setCurStyle(value.rightSideOptions);
    this.setAttrByopts();
  }

  async resetBuildingMap(value) {
    this.setCurStyle(value.rightSideOptions);
    this.setAttrByopts();
    const loader = this.getloader();
    const { curstyle } = this;
    const curfill = curstyle.fill[curstyle.fill.ftMarkerType];
    const filter = curfill.colorFilter ? curfill.colorFilter : curfill.uvFilter;
    const { topdata3d, sidedata3d, alphadata3d } = await this.getBuildingVolume(filter, loader);
    this.layer.meshs.forEach((mesh) => {
      const curmat = mesh.getObject3d().material;
      curmat.map3D = mesh.options.options.meshType === 'top' ? topdata3d : sidedata3d;
      curmat.alphaMap3D = alphadata3d;
      mesh.getObject3d().material.needsUpdate = true;
    });
  }

  async resetWindowMap(value) {
    this.setCurStyle(value.rightSideOptions);
    this.setAttrByopts();
    const loader = this.getloader();
    const windowdata3d = await this.getWindowVolume(loader);
    this.layer.meshs.forEach((mesh) => {
      if (mesh.options.options.meshType === 'side') {
        const curmat = mesh.getObject3d().material;
        curmat.emissiveMap3D = windowdata3d;
        mesh.getObject3d().material.needsUpdate = true;
      }
    });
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
    this.setAttrByopts();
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
  setAltitude(val) {
    this.layer.meshs.forEach((mesh) => {
      mesh.getObject3d().position.z = mesh.centerPt.z + val;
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
      sidemat.set3DUV(new THREE.Vector2(1, 50 / val), null);
      // sidemat.map.repeat = new THREE.Vector2(1, 50 / val);
      // // sidemat.map.needsUpdate = true;
      // if (sidemat.alphaMap) {
      //   sidemat.alphaMap.repeat = new THREE.Vector2(1, 50 / val);
      //   // sidemat.alphaMap.needsUpdate = true;
      // }
      // sidemat.needsUpdate = true;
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
      sidemat.setwind3DUV(null, new THREE.Vector2(...val));
      // sidemat.emissiveMap.needsUpdate = true;
    });
  }

  setWindowUVscale(val) {
    this.layer.meshs.forEach((mesh) => {
      if (mesh.options.options.meshType === 'top') return;
      const sidemat = mesh.getObject3d().material;
      sidemat.setwind3DUV(new THREE.Vector2(1 / val[0], 1 / val[1]), null);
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

  // 设置顶面透明度 new
  setOpacity(val) {
    this.layer.meshs.forEach((mesh) => {
      mesh.getObject3d().material.opacity = val;
      mesh.getObject3d().material.transparent = mesh.getObject3d().material.alphaMap
        ? true
        : val !== 1;
    });
  }

  // 设置填充色  watch
  // unusable: ssr || aoEffect;
  setFillColor(rgb) {
    this.layer.meshs.forEach((mesh) => {
      mesh.getObject3d().material.color = new THREE.Color(rgb);
    });
  }

  // 设置水流颜色 new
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

  // 设置水流方向 new
  setWaterDirection(val) {
    this.styleMap.forEach((style, index) => {
      if (style.renderPlugin.type === 'water') {
        this.layer.updateSymbol(index, {
          waterDirection: val
        });
      }
    });
  }

  // 设置水流反射贴图 new
  wavePerturbation(val) {
    this.styleMap.forEach((style, index) => {
      if (style.renderPlugin.type === 'water') {
        this.layer.updateSymbol(index, {
          texWavePerturbation: this.setResUrl(val)
        });
      }
    });
  }

  // 设置水流波浪贴图 new
  setWaveNormal(val) {
    this.styleMap.forEach((style, index) => {
      if (style.renderPlugin.type === 'water') {
        this.layer.updateSymbol(index, {
          texWaveNormal: this.setResUrl(val)
        });
      }
    });
  }

  // new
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

  // new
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

  // new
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

  // new
  setintensity(val, type) {
    const matkeys = Object.keys(this.materials);
    matkeys.forEach((key) => {
      const sidemat = this.materials[key][1] ? this.materials[key][1] : this.materials[key];
      if (sidemat) {
        const field = type === 'ao' ? 'aoMapIntensity' : 'emissiveIntensity';
        sidemat[field] = val;
        sidemat.needsUpdate = true;
      }
    });
  }

  // new
  setAoMapIntensity(val) {
    this.layer.meshs.forEach((mesh) => {
      if (mesh.options.options.meshType === 'top') return;
      const sidemat = mesh.getObject3d().material;
      sidemat.aoMapIntensity = val;
      sidemat.formerao = val;
      sidemat.needsUpdate = true;
    });
  }

  // new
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

  // new change
  settexture(val, type) {
    this.layer.meshs.forEach((mesh) => {
      if (mesh.options.options.meshType === 'top') return;
      const sidemat = mesh.getObject3d().material;
      if (sidemat) {
        const field = type === 'ao' ? 'aoMap' : 'emissiveMap';
        const valtexture = this.getloader().load(setMinioUrl(val, this.viewer.baseUrl));
        if (type !== 'ao') {
          valtexture.wrapS = THREE.RepeatWrapping;
          valtexture.wrapT = THREE.RepeatWrapping;
        }
        sidemat[field] = valtexture;

        // sidemat[field].needsUpdate = true;
        sidemat.needsUpdate = true;
      }
    });
  }

  getloader() {
    if (this.loader) {
      return this.loader;
    }
    this.loader = new THREE.TextureLoader();
    return this.loader;
  }

  // watch
  toggle(isBool) {
    this.options.enable = isBool;
    if (this.layer && this.layer.meshs.length > 0) {
      this.layer.meshs.forEach((mesh) => {
        isBool ? mesh.show() : mesh.hide();
      });
    }
  }

  // watch
  destroy() {
    if (this.layer) this.viewer.threeLayer.removeMesh(this.layer.meshs);
  }

  // new
  static createTestMat() {
    const W = 500;
    const H = 500;
    const D = 15;
    const sliceSize = W * H * 4;
    const data = new Uint8Array(W * H * D * 4);

    const color = new THREE.Color();

    for (let z = 0; z < D; z += 1) {
      // 自动：按 HSL 分 15 个色相
      const h = z / D; // 0..1
      const s = 0.75;
      const l = 0.55;
      color.setHSL(h, s, l);
      const r = Math.round(color.r * 255);
      const g = Math.round(color.g * 255);
      const b = Math.round(color.b * 255);
      const a = 255;

      // 2) 把整层填成纯色
      const base = z * sliceSize;
      for (let i = 0; i < sliceSize; i += 4) {
        data[base + i + 0] = r;
        data[base + i + 1] = g;
        data[base + i + 2] = b;
        data[base + i + 3] = a;
      }
    }

    // 3) 构建 Data3DTexture
    const tex3d = new THREE.Data3DTexture(data, W, H, D);
    tex3d.format = THREE.RGBAFormat;
    tex3d.type = THREE.UnsignedByteType; // RGBA8
    tex3d.unpackAlignment = 1;
    tex3d.wrapS = THREE.RepeatWrapping; // x/y 平铺
    tex3d.wrapT = THREE.RepeatWrapping;
    tex3d.wrapR = THREE.ClampToEdgeWrapping; // z 夹边
    // 若此体数据用作“颜色”，并且 three 版本支持，可打开下一行（否则在材质里设 srgb=true）：
    // tex3d.colorSpace = THREE.SRGBColorSpace;
    tex3d.needsUpdate = true;
    return new Building3DStandardMaterial({
      color: '#ffffff',
      roughness: 0.6,
      metalness: 0.2,

      map3D: tex3d, // 你的 Data3DTexture
      attrName: 'mapindex', // 几何里的属性名（默认就是 'floors'）

      zMode: 'index', // 'index'：floors=0..D-1；'normalized'：floors=0..1
      zBias: 0.0, // z 方向微调（+0.5/-0.5 一类的小偏置）
      zClamp: true, // z 是否夹到 [0,1]
      srgb: true, // 你的体数据是“颜色”就开；是“数值场”就关
      toneMapped: true // 需要参与色调映射就开；UI/霓虹可关
    });
  }
}
