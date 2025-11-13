/* eslint-disable import/extensions */
/* eslint-disable no-multi-assign */
/* eslint-disable no-param-reassign */
import earcut from 'earcut';
import * as turf from '@turf/turf';
import * as maptalks from 'maptalks-gl';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { PMREMGenerator } from 'three';
import * as THREE from 'three';
import { getGeometriesByOptions } from './utils/GeometryBuilder';
import MeshWaterMaterial from '../../material/MeshWaterMaterial.js';

import { EntityComponent } from '../../../core/component.ts';
import { GeoPositionComponent } from '../GeoPositionComponent.ts';
import { useMaptalks, useScene, useRenderer, useThreeLayer } from '../../../core/plugins/index.ts';

import { resourceLoader } from '../../../core/resource/resourceLoader.js';
import { TextureRes } from '../../../core/resource/definitions/textureRes.js';

class SpaceAreaComponent extends EntityComponent {
  mesh?: THREE.Mesh;
  styleOpt!: any;

  async onStart() {
    const { jsonRes, jsonData } = this.entity;
    const options = jsonData;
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
    const { renderType } = rightSideOptions;
    const geometries = await this.createGeometries(geojson);
    console.log('geometries', geometries);

    const mat = await this.createMaterial(rightSideOptions);
  }

  createGeometries(geojson: any) {
    const layer = useThreeLayer();
    const { styleOpt } = this;
    const feas = geojson.features;
    const feaWithIndex = feas.map((fea: any, index: number) => {
      fea.feaIndex = index;
      return fea;
    });
    const geometries = getGeometriesByOptions({
      feas: feaWithIndex,
      layer,
      curstyle: styleOpt,
      centerPt: this.entity?.ensure(GeoPositionComponent).getCoordinate()
    });
    return geometries;
  }

  // createMaterial(rightSideOptions: any) {
  //   const loader = this.getloader();
  //   const { curstyle } = this;
  //   const curfill = curstyle.fill[curstyle.fill.ftMarkerType];
  //   const filter = curfill.colorFilter ? curfill.colorFilter : curfill.uvFilter;
  //   const { topdata3d, sidedata3d, alphadata3d } = await this.getBuildingVolume(filter, loader);
  //   const windowdata3d = await this.getWindowVolume(loader);

  //   let aotexture = null;
  //   if (curstyle.AOMap && curstyle.AOMap.enable) {
  //     aotexture = loader.load(setMinioUrl(curstyle.AOMap.AOMapUrl, this.viewer.baseUrl));
  //   }

  //   const topmat = new Building3DStandardMaterial({
  //     color: '#ffffff',
  //     roughness: 0.6,
  //     metalness: 0.2,

  //     map3D: topdata3d, // 你的 Data3DTexture
  //     attrName: 'mapindex', // 几何里的属性名（默认就是 'floors'）
  //     windowAttrName: 'windowindex',
  //     zMode: 'index', // 'index'：floors=0..D-1；'normalized'：floors=0..1
  //     zBias: 0.0, // z 方向微调（+0.5/-0.5 一类的小偏置）
  //     zClamp: true, // z 是否夹到 [0,1]
  //     srgb: true, // 你的体数据是“颜色”就开；是“数值场”就关
  //     toneMapped: true // 需要参与色调映射就开；UI/霓虹可关
  //   });

  //   const sidemat = new Building3DStandardMaterial({
  //     color: '#ffffff',
  //     roughness: 0.6,
  //     metalness: 0.2,
  //     map3D: sidedata3d, // 你的 Data3DTexture
  //     alphaMap3D: alphadata3d,
  //     emissiveMap3D: windowdata3d,

  //     attrName: 'mapindex', // 几何里的属性名（默认就是 'floors'）
  //     windowAttrName: 'windowindex',
  //     zMode: 'index', // 'index'：floors=0..D-1；'normalized'：floors=0..1
  //     zBias: 0.0, // z 方向微调（+0.5/-0.5 一类的小偏置）
  //     zClamp: true, // z 是否夹到 [0,1]
  //     srgb: true, // 你的体数据是“颜色”就开；是“数值场”就关
  //     toneMapped: true // 需要参与色调映射就开；UI/霓虹可关
  //   });
  //   if (aotexture) {
  //     sidemat.aoMap = aotexture;
  //     sidemat.aoMapIntensity = curstyle.AOMap.intensity;
  //   }
  //   topmat.transparent = true;
  //   sidemat.transparent = true;

  //   return [topmat, sidemat];
  // }

  // async getBuildingVolume(filter, loader) {
  //   const filterKeys = Object.keys(filter.filterArr);
  //   const topinputs = [];
  //   const sideinputs = [];
  //   const alphainputs = [];
  //   let iscolor = false;
  //   // 随高度贴图
  //   filterKeys.forEach((key) => {
  //     if (filter.filterArr[key].color) {
  //       topinputs.push(filter.filterArr[key].color);
  //       sideinputs.push(filter.filterArr[key].color);
  //       alphainputs.push('#ffffff');
  //       iscolor = true;
  //     } else {
  //       topinputs.push(setMinioUrl(filter.filterArr[key].topUrl, this.viewer.baseUrl));
  //       sideinputs.push(setMinioUrl(filter.filterArr[key].sideUrl, this.viewer.baseUrl));
  //       alphainputs.push(setMinioUrl(filter.filterArr[key].alphaUrl, this.viewer.baseUrl));
  //     }
  //   });
  //   let toptextures;
  //   let sidetextures;
  //   let alphatextures;
  //   if (iscolor) {
  //     toptextures = topinputs;
  //     sidetextures = sideinputs;
  //     alphatextures = alphainputs;
  //   } else {
  //     try {
  //       toptextures = await Promise.all(
  //         topinputs.map((u) => GeoPolygon.loadTextureAsync(u, loader))
  //       );
  //       sidetextures = await Promise.all(
  //         sideinputs.map((u) => GeoPolygon.loadTextureAsync(u, loader))
  //       );
  //       alphatextures = await Promise.all(
  //         alphainputs.map((u) => GeoPolygon.loadTextureAsync(u, loader))
  //       );
  //     } catch (error) {
  //       // eslint-disable-next-line no-console
  //       console.log(error);
  //     }
  //   }

  //   const topdata3d = this.matbuilder.build(toptextures).volume;
  //   const sidedata3d = this.matbuilder.build(sidetextures).volume;
  //   const alphadata3d = this.matbuilder.build(alphatextures).volume;
  //   return {
  //     topdata3d,
  //     sidedata3d,
  //     alphadata3d
  //   };
  // }

  // setAttrByopts() {
  //   const { curstyle } = this;
  //   const windowfill = curstyle.windowFill;
  //   const curfill = curstyle.fill[curstyle.fill.ftMarkerType];

  //   const geometrys = this.geometrys.def;
  //   const { features } = this.jsondata;
  //   const feamapindexes = features.map((feature) =>
  //     GeoPolygon.setTextureIndex(feature, curfill, windowfill)
  //   );
  //   const topgeo = geometrys[0];
  //   const sidegeo = geometrys[1];
  //   const topindex = topgeo.attributes.feaIndex.array;
  //   const sideindex = sidegeo.attributes.feaIndex.array;
  //   const topN = topindex.length;
  //   const topmapindex = new Float32Array(topN);
  //   const topwindowindex = new Float32Array(topN);
  //   for (let i = 0; i < topN; i += 1) {
  //     topmapindex[i] = feamapindexes[topindex[i]].mapindex; // O(1) 访问，CPU cache 友好
  //     topwindowindex[i] = feamapindexes[topindex[i]].windowindex; // O(1) 访问，CPU cache 友好
  //   }

  //   const sideN = topindex.length;
  //   const sidemapindex = new Float32Array(sideN);
  //   const sidewindowindex = new Float32Array(sideN);
  //   for (let i = 0; i < sideN; i += 1) {
  //     sidemapindex[i] = feamapindexes[sideindex[i]].mapindex; // O(1) 访问，CPU cache 友好
  //     sidewindowindex[i] = feamapindexes[sideindex[i]].windowindex; // O(1) 访问，CPU cache 友好
  //   }
  //   this.upsertAttribute(topgeo, 'mapindex', topmapindex);
  //   this.upsertAttribute(sidegeo, 'mapindex', sidemapindex);
  //   this.upsertAttribute(topgeo, 'windowindex', topwindowindex);
  //   this.upsertAttribute(sidegeo, 'windowindex', sidewindowindex);
  // }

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

  onTick() {}
}

export default SpaceAreaComponent;
