/* eslint-disable import/extensions */
/* eslint-disable no-multi-assign */
/* eslint-disable no-param-reassign */
import earcut from 'earcut';
import * as turf from '@turf/turf';
import * as maptalks from 'maptalks-gl';
import * as THREE from 'three';
import { getGeometriesByOptions } from './utils/GeometryBuilder';
import Building3DStandardMaterial from '../../material/Building3DStandardMaterial.js';
import { useScene } from '../../../core/plugins/maptalksPlugin.ts';
import { EntityComponent } from '../../../core/component.ts';
import { GeoPositionComponent } from '../GeoPositionComponent.ts';
import { useThreeLayer } from '../../../core/plugins/index.ts';

import { resourceLoader } from '../../../core/resource/resourceLoader.js';
import { TextureRes } from '../../../core/resource/definitions/textureRes.js';
import createLngLatPolygonMaskCanvas from './utils/index.js';
import maskService from '../../mask/index.js';
import { useEngine } from '../../../core/engine.ts';
import { attachFeaNormalMaskHook } from '../../mask/attachFeaNormalMaskHook.ts';

class SpaceAreaComponent extends EntityComponent {
  mesh?: THREE.Group = new THREE.Group();
  sidemesh?: THREE.Mesh;
  styleOpt!: any;

  async onStart() {
    const { jsonRes, jsonData } = this.entity;
    const options = jsonData;
    // const geojson = jsonRes;
    const geojson = await jsonRes?.instance();
    if (!geojson) {
      throw new Error('no water data!');
    }
    // Initialize internal configuration
    // https://github.com/maptalks/maptalks.three/blob/1e45f5238f500225ada1deb09b8bab18c1b52cf2/src/BaseObject.js#L135
    // 获取 three.js 图层
    // 将中心点坐标转换为三维向量
    const curRenderType = options.rightSideOptions.renderType;
    this.styleOpt =
      options.rightSideOptions[curRenderType === 'building' ? 'buildingStyle' : 'planStyle'];
    this.entity
      ?.ensure(GeoPositionComponent)
      .setCoordinate(this.entity.center, this.styleOpt.altitude);

    this._addArea(geojson, options);
  }

  async _addArea(geojson: any, options: any) {
    const { rightSideOptions } = options;
    const geometries = this.createGeometries(geojson);
    this.setAttrByopts(rightSideOptions, geojson, geometries);
    const mat = await this.createMaterial(rightSideOptions);
    const topmesh = new THREE.Mesh(geometries[0], mat[0]);
    const sidemesh = new THREE.Mesh(geometries[1], mat[1]);
    mat[0].applyShadowMaterials(topmesh);
    mat[1].applyShadowMaterials(sidemesh);
    topmesh.castShadow = true;
    sidemesh.castShadow = true;
    topmesh.receiveShadow = true;
    sidemesh.receiveShadow = true;
    topmesh.layertype = 'topmesh';
    sidemesh.layertype = 'sidemesh';
    topmesh.userData.maskId = `${this.entity.jsonData.id}_mask`;
    sidemesh.userData.maskId = `${this.entity.jsonData.id}_mask`;
    this.sidemesh = sidemesh;
    // const feaNormalPass = useEngine().getService('atmoisphere').composerService.normalPass;
    // attachFeaNormalMaskHook(topmesh, feaNormalPass);
    // attachFeaNormalMaskHook(sidemesh, feaNormalPass);
    this.mesh?.add(topmesh, sidemesh);
    this.mesh.name = 'building';
    const scene = useScene();
    if (scene.envMap) {
      topmesh.material.envMap = scene.envMap;
      sidemesh.material.envMap = scene.envMap;
    }
    this.entity?.add(this.mesh);
  }

  createGeometries(geojson: any): Array<THREE.BufferGeometry> {
    const layer = useThreeLayer();
    const { styleOpt } = this;
    const feas = geojson.features;
    const feaWithIndex = feas.map((fea: any, index: number) => {
      const center = turf.center(fea).geometry.coordinates;
      fea.feaIndex = index;
      fea.uvs = this.lonLatToUV(this.entity.bbox, center);
      return fea;
    });
    const geometries = getGeometriesByOptions({
      feas: feaWithIndex,
      layer,
      curstyle: styleOpt,
      centerPt: this.entity?.ensure(GeoPositionComponent).getVector3()
    });
    return geometries;
  }

  lonLatToUV(extent, lonLat) {
    const [minLon, minLat, maxLon, maxLat] = extent;
    const [lon, lat] = lonLat;

    const u = (lon - minLon) / (maxLon - minLon);
    const v = (lat - minLat) / (maxLat - minLat);

    // 可选：把结果限制在 [0, 1] 内，防止超出
    const clamp = (x) => Math.min(1, Math.max(0, x));

    return [clamp(u), clamp(v)];
  }

  async createMaterial(rightSideOptions: any) {
    const { styleOpt } = this;
    const curfill = styleOpt.fill[`${styleOpt.fill.mode}Rule`];
    const filter = curfill.stops;
    const { topdata3d, sidedata3d, alphadata3d } = await this.getBuildingVolume(filter);
    const { windowFill, mask } = rightSideOptions;
    const windowdata3d = await this.getWindowVolume(windowFill);
    let maskTex = null;
    // if (mask) {
    //
    const poly = [
      [113.35421867914549, 23.15298225],
      [113.38347845609699, 23.15298225],
      [113.38347845609699, 23.17837167],
      [113.35421867914549, 23.17837167],
      [113.35421867914549, 23.15298225]
    ];
    const maskcanvas = createLngLatPolygonMaskCanvas(this.entity.bbox, poly, 1024, 1024);
    maskTex = new THREE.CanvasTexture(maskcanvas);

    maskService.register(`${this.entity.jsonData.id}_mask`, { texture: maskTex });
    // }

    let aotexture = null;
    if (styleOpt.AOMap && styleOpt.AOMap.enable) {
      aotexture = await resourceLoader.load(styleOpt.AOMap.AOMapUrl, TextureRes).instance();
    }

    const topmat = new Building3DStandardMaterial({
      color: '#ffffff',
      roughness: 0.6,
      metalness: 0.2,
      maskMap: maskTex,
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
      maskMap: maskTex,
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
      sidemat.aoMapIntensity = rightSideOptions.AOMap.intensity;
    }
    topmat.transparent = true;
    sidemat.transparent = true;

    return [topmat, sidemat];
  }

  async getBuildingVolume(stops: Array<any>) {
    const topinputs: Array<string> = [];
    const sideinputs: Array<string> = [];
    const alphainputs: Array<string> = [];
    let iscolor = false;
    // 随高度贴图
    stops.forEach((st: any) => {
      if (st.color) {
        topinputs.push(st.color);
        sideinputs.push(st.color);
        alphainputs.push('#ffffff');
        iscolor = true;
      } else {
        topinputs.push(st.topUrl);
        sideinputs.push(st.sideUrl);
        alphainputs.push(st.alphaUrl);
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
        toptextures = await Promise.all(topinputs.map((u) => this.loadTextureAsync(u)));
        sidetextures = await Promise.all(sideinputs.map((u) => this.loadTextureAsync(u)));
        alphatextures = await Promise.all(alphainputs.map((u) => this.loadTextureAsync(u)));
      } catch (error) {
        // eslint-disable-next-line no-console
        console.log(error);
      }
    }

    const topdata3d = this.entity?.textureBuilder.build(toptextures).volume;
    const sidedata3d = this.entity?.textureBuilder.build(sidetextures).volume;
    const alphadata3d = this.entity?.textureBuilder.build(alphatextures).volume;
    return {
      topdata3d,
      sidedata3d,
      alphadata3d
    };
  }

  async getWindowVolume(fill: any) {
    // 随高度窗体贴图
    const windfillarr = fill.stops;
    const windowinputs: Array<string> = [];
    windfillarr.forEach((st: any) => {
      windowinputs.push(st.winodwUrl);
    });
    let windowtextures;
    try {
      windowtextures = await Promise.all(
        windowinputs.map((u) => this.loadTextureAsync(u, 'window'))
      );
    } catch (error) {
      // eslint-disable-next-line no-console
      console.log(error);
    }

    return this.entity?.textureBuilder.build(windowtextures).volume;
  }

  loadTextureAsync(url: string, type = 'other') {
    return new Promise((resolve, reject) => {
      if (url !== '' && url !== undefined) {
        resourceLoader
          .load(url, TextureRes)
          .instance()
          .then((tex) => {
            if ('colorSpace' in tex) tex.colorSpace = THREE.SRGBColorSpace;
            resolve(tex);
          });
      } else {
        const rgbanum = type === 'other' ? 255 : 0;
        const data = new Uint8Array([rgbanum, rgbanum, rgbanum, rgbanum]); // RGBA 白色
        const whiteTex = new THREE.DataTexture(data, 1, 1, THREE.RGBAFormat);
        whiteTex.needsUpdate = true;
        resolve(whiteTex);
      }
    });
  }

  setAttrByopts(rightSideOptions: any, geojson: any, geometrys: Array<THREE.BufferGeometry>) {
    const { styleOpt } = this;
    const curfill = styleOpt.fill[`${styleOpt.fill.mode}Rule`];
    const windowfill = rightSideOptions.windowFill;

    const { features } = geojson;
    const feamapindexes = features.map((fea: any) =>
      this.setTextureIndex(fea, curfill, windowfill)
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
    this.upsertAttribute(topgeo, 'mapindex', topmapindex);
    this.upsertAttribute(sidegeo, 'mapindex', sidemapindex);
    this.upsertAttribute(topgeo, 'windowindex', topwindowindex);
    this.upsertAttribute(sidegeo, 'windowindex', sidewindowindex);
  }

  setTextureIndex(fea: any, curfill: any, windowfill: any) {
    const filter = curfill.stops;
    const windowfilter = windowfill.stops;
    let mapindex = 0;
    let windowindex = 0;
    if (fea.properties[curfill.field]) {
      const curvalue = fea.properties[curfill.field];
      filter.forEach((st: any, index: number) => {
        if (curfill.fieldType === 'number') {
          const formernum = index === 0 ? -Infinity : parseFloat(filter[index - 1].key);
          const curnum = index === filter.length - 1 ? Infinity : parseFloat(st.key);
          if (curvalue > formernum && curvalue <= curnum) {
            mapindex = index;
          }
        } else if (curvalue === st.key) {
          mapindex = index;
        }
      });
    }
    // 窗体
    if (fea.properties[windowfill.field]) {
      const curvalue = fea.properties[windowfill.field];
      windowfilter.forEach((st: any, index: number) => {
        if (windowfill.fieldType === 'number') {
          const formernum = index === 0 ? -Infinity : parseFloat(windowfilter[index - 1].key);
          const curnum = index === windowfilter.length - 1 ? Infinity : parseFloat(st.key);
          if (curvalue > formernum && curvalue <= curnum) {
            windowindex = index;
          }
        } else if (curvalue === st.key) {
          windowindex = index;
        }
      });
    }
    return { mapindex, windowindex };
  }

  upsertAttribute(geometry: THREE.BufferGeometry, key: string, array: Float32Array, itemSize = 1) {
    const attr = geometry.getAttribute(key);

    if (attr) {
      // 1. 如果长度一致，直接覆盖
      if (attr.array.length === array.length) {
        attr.array.set(array);
        attr.needsUpdate = true;
      } else {
        // 2. 长度不一致，重新创建 attribute（老的要手动 dispose）
        if (attr.dispose) attr.dispose();
        geometry.setAttribute(key, new THREE.BufferAttribute(array, itemSize));
      }
    } else {
      // 3. 没有就新建
      geometry.setAttribute(key, new THREE.BufferAttribute(array, itemSize));
    }
  }

  onTick() {
    if (this.sidemesh) {
      const { fill } = this.styleOpt;
      const windowfill = this.entity?.jsonData?.rightSideOptions.windowFill;
      const uvoffset = fill[`${fill.mode}Rule`].uvOffset;
      const wuvoffset = windowfill.uvOffset;
      const building = this.sidemesh;
      if (uvoffset && building.material.map) {
        const curoffset = building.material.uvOffset;
        const ofx = uvoffset[0] / 1000;
        const ofy = uvoffset[1] / 1000;
        // building.material.map.offset.set(curoffset.x + ofx, curoffset.y + ofy);
        building.material.set3DUV(null, new THREE.Vector2(curoffset.x + ofx, curoffset.y + ofy));
        // if (building.material.alphaMap) {
        //   building.material.alphaMap.offset.set(curoffset.x + ofx, curoffset.y + ofy);
        // }
      }
      if (windowfill.enable && wuvoffset && building.material.emissiveMap) {
        const curoffset = building.material.wuvOffset;
        const ofx = wuvoffset[0] / 1000;
        const ofy = wuvoffset[1] / 1000;
        building.material.setwind3DUV(
          null,
          new THREE.Vector2(curoffset.x + ofx, curoffset.y + ofy)
        );
      }
    }
  }

  onDispose() {
    this.entity?.remove(this.mesh);
  }
}

export default SpaceAreaComponent;
