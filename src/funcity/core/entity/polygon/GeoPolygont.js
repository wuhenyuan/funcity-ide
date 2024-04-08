/* eslint-disable sonarjs/cognitive-complexity */
/* eslint-disable no-unused-expressions */
/* eslint-disable no-param-reassign */
/*
 * @Author: 苏东鹏
 * @Date: 2023-10-27 15:33:44
 * @LastEditors: cy
 * @LastEditTime: 2024-01-29 18:56:05
 * @Description:  Geojson 数据
 */
// import { GeoJSONVectorTileLayer } from '@maptalks/gl-layers';

import * as THREE from '@/funcity/lib/three144';
import * as turf from '@turf/turf';
import * as maptalks from 'maptalks';
import { setMinioUrl } from '../../../config';

import Building from '../../../effects/building';
import Tools from '../../../utils/Tools';
import windowpng from '../../../../assets/images/map/windopng.jpg';
// import texWaveNormal from '../../../data/waterTexture/texWaveNormal.png';
// import texWavePerturbation from '../../../data/waterTexture/texWavePerturbation.png';

export default class GeoPolygon {
  constructor(viewer, options) {
    this.viewer = viewer;
    this.initLayerByOpt(viewer, options);
    this.optionsField = {
      区域面: 'planStyle',
      建筑效果: 'buildingStyle',
      水体效果: 'waterStyle'
    };
  }

  initLayerByOpt(viewer, config) {
    const { url, name, rightSideOptions, id, enable } = config;
    this.curOptions = rightSideOptions;
    this.materials = this.createMaterialByopt(rightSideOptions);
    // 获取数据
    fetch(this.setResUrl(url)).then((json) => {
      // eslint-disable-next-line consistent-return
      json.json().then((res) => {
        if (!res) return undefined;
        const { features } = res;
        const bbox = turf.bbox(res);
        const buildings = features.map((fea) => {
          const mat = this.getMaterialByOpts(rightSideOptions, fea.properties);
          // console.log(mat);console.log(this);
          const buildingOpts = rightSideOptions[this.optionsField[rightSideOptions.renderType]];
          return new Building(fea.geometry, fea.properties, mat, buildingOpts, viewer);
        });
        viewer.threeLayer.addMesh(buildings);
        this.layer = {
          meshs: buildings,
          id,
          name,
          getExtent: () => {
            return new maptalks.Extent(...bbox);
          }
        };
        this.toggle(enable);
      });
    });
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
      return this.setWaterStyleByOpts(rightSideOptions);
    }
    return null;
  }

  getMaterialByOpts(rightSideOptions, props) {
    let curstyle = null;
    switch (rightSideOptions.renderType) {
      case '区域面':
        curstyle = rightSideOptions.planStyle;
        break;
      case '建筑效果':
        curstyle = rightSideOptions.buildingStyle;
        break;
      case '水体效果':
        curstyle = rightSideOptions.waterStyle;
        break;
      default:
        break;
    }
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
    if (curstyle.fill.ftMarkerType === 0) {
      // 颜色
      const curfill = curstyle.fill[0];
      const filterArrKeys = Object.keys(curfill.colorFilter.filterArr);
      if (!curfill.fillByKey) {
        materials[filterArrKeys[0]] = new THREE.MeshLambertMaterial({
          color: curfill.colorFilter.filterArr[filterArrKeys[0]].color,
          transparent: true,
          opacity: curfill.opacity
        });
      } else {
        filterArrKeys.forEach((key) => {
          materials[key] = new THREE.MeshLambertMaterial({
            color: curfill.colorFilter.filterArr[key].color,
            transparent: true,
            opacity: curfill.opacity
          });
        });
      }
    } else {
      // 贴图
      const curfill = curstyle.fill[1];
      const filterArrKeys = Object.keys(curfill.uvFilter.filterArr);
      if (!curfill.fillByKey) {
        const curopt = {
          opacity: curfill.opacity,
          UVType: curfill.UVType,
          ...curfill.uvFilter.filterArr[filterArrKeys[0]]
        };
        materials[filterArrKeys[0]] = this.creatMatByOpt(curopt);
      } else {
        filterArrKeys.forEach((key) => {
          const curopt = {
            opacity: curfill.opacity,
            UVType: curfill.UVType,
            ...curfill.uvFilter.filterArr[key]
          };
          materials[key] = this.creatMatByOpt(curopt);
        });
      }
    }
    return materials;
  }

  creatMatByOpt(opt) {
    const toptexture = new THREE.TextureLoader().load(setMinioUrl(opt.topUrl, this.viewer.baseUrl));
    toptexture.wrapS = THREE.RepeatWrapping;
    toptexture.wrapT = THREE.RepeatWrapping;
    const sidetexture = new THREE.TextureLoader().load(
      setMinioUrl(opt.sideUrl, this.viewer.baseUrl)
    );
    sidetexture.wrapS = THREE.RepeatWrapping;
    sidetexture.wrapT = opt.UVType === '拉伸' ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
    const topMaterial = new THREE.MeshLambertMaterial({
      map: toptexture,
      transparent: true,
      opacity: opt.opacity
    });
    const sideMaterial = new THREE.MeshLambertMaterial({
      map: sidetexture,
      transparent: true,
      opacity: opt.opacity
    });

    // 临时汇报使用

    const windowtexture = new THREE.TextureLoader().load(windowpng);
    windowtexture.repeat.set(1, 2);
    windowtexture.wrapS = THREE.RepeatWrapping;
    windowtexture.wrapT = THREE.RepeatWrapping;
    sideMaterial.emissiveMap = windowtexture;
    sideMaterial.emissiveIntensity = 3.8;
    sideMaterial.emissive = new THREE.Color(0xeddfa5);
    sideMaterial.needsUpdate = true;
    return [topMaterial, sideMaterial];
  }

  setBuildingStyleByOpts(opt) {
    const materials = {};
    const curstyle = opt.buildingStyle;
    if (curstyle.fill.ftMarkerType === 0) {
      // 颜色
      const curfill = curstyle.fill[0];
      const filterArrKeys = Object.keys(curfill.colorFilter.filterArr);
      if (!curfill.fillByKey) {
        materials[filterArrKeys[0]] = new THREE.MeshLambertMaterial({
          color: curfill.colorFilter.filterArr[filterArrKeys[0]].color,
          transparent: true,
          opacity: curfill.opacity
        });
      } else {
        // eslint-disable-next-line sonarjs/no-identical-functions
        filterArrKeys.forEach((key) => {
          materials[key] = new THREE.MeshLambertMaterial({
            color: curfill.colorFilter.filterArr[key].color,
            transparent: true,
            opacity: curfill.opacity
          });
        });
      }
    } else {
      // 贴图
      const curfill = curstyle.fill[1];
      const filterArrKeys = Object.keys(curfill.uvFilter.filterArr);
      if (!curfill.fillByKey) {
        const curopt = {
          opacity: curfill.opacity,
          UVHeight: curfill.UVHeight,
          UVType: curfill.UVType,
          UVOffset: curfill.UVOffset,
          ...curfill.uvFilter.filterArr[filterArrKeys[0]]
        };
        materials[filterArrKeys[0]] = this.creatMatByOpt(curopt);
      } else {
        filterArrKeys.forEach((key) => {
          const curopt = {
            opacity: curfill.opacity,
            UVHeight: curfill.UVHeight,
            UVType: curfill.UVType,
            UVOffset: curfill.UVOffset,
            ...curfill.uvFilter.filterArr[key]
          };
          materials[key] = this.creatMatByOpt(curopt);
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
    const curstyle = rightOption[this.optionsField[rightOption.renderType]];
    this.materials = this.createMaterialByopt(rightOption);
    this.curOptions = rightOption;
    this.layer.meshs.forEach((mesh) => {
      mesh.setBuildingHeight({
        heightVal: curstyle.heightVal,
        heightKey: curstyle.heightKey,
        altitudeAddkey: curstyle.altitudeAddkey,
        altitude: curstyle.altitude
      });
      const mat = this.getMaterialByOpts(value.rightSideOptions, mesh.options.props);
      mesh.setMaterial(mat);
    });
  }

  // 设置高度倍数
  setHeight(val) {
    this.layer.meshs.forEach((mesh) => {
      mesh.setBuildingHeight({
        heightVal: val
      });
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

  setRightSideOptions(val) {
    this.materials = this.createMaterialByopt(val);
    this.layer.meshs.forEach((mesh) => {
      const mat = this.getMaterialByOpts(val, mesh.options.props);
      mesh.setMaterial(mat);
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
    const matkeys = Object.keys(this.materials);
    matkeys.forEach((key) => {
      const sidemat = this.materials[key][1];
      sidemat.map.wrapS = val === '拉伸' ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
      sidemat.map.wrapT = val === '拉伸' ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
      sidemat.map.needsUpdate = true;
      sidemat.needsUpdate = true;
    });
  }

  // 贴图倍数
  setUVHeight(val) {
    const matkeys = Object.keys(this.materials);
    matkeys.forEach((key) => {
      const sidemat = this.materials[key][1];
      sidemat.map.repeat = new THREE.Vector2(1, 50 / val);
      sidemat.map.needsUpdate = true;
      sidemat.needsUpdate = true;
    });
  }

  // 贴图偏移
  setUVOffset(val) {
    this.styleMap.forEach((style, index) => {
      if (style.renderPlugin.type === 'lit' && style.renderPlugin.dataConfig.side) {
        this.layer.updateSymbol(index, {
          material: {
            uvOffset: val
          }
        });
      }
    });
  }

  // 设置顶面透明度
  setOpacity(val) {
    this.layer.meshs.forEach((mesh) => {
      if (mesh.buildingMaterial.length > 0) {
        mesh.buildingMaterial.forEach((mat) => {
          mat.opacity = val;
        });
      } else {
        mesh.buildingMaterial.opacity = val;
      }
    });
  }

  // 设置填充色
  // unusable: ssr || aoEffect;
  setFillColor(rgb) {
    const normColor = GeoPolygon.normalizeColor(rgb);
    this.styleMap.forEach((style, index) => {
      if (style.renderPlugin.type === 'lit') {
        this.layer.updateSymbol(index, {
          material: { baseColorFactor: normColor }
        });
      } else if (style.renderPlugin.type === 'water') {
        this.layer.updateSymbol(index, {
          waterBaseColor: normColor
        });
      }
    });
  }

  toggle(isBool) {
    this.layer.meshs.forEach((mesh) => {
      mesh.getObject3d().visible = isBool;
    });
  }

  destroy() {
    this.layer.remove();
  }
}
