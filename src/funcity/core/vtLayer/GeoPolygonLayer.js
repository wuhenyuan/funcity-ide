import { setMinioUrl } from '../../config';
// import useGUI from '@/hooks/useGUI';
import renderPlugins from '../../config/renderPlugins';
import Tools from '../../utils/Tools';
import GeoPolygon from '../entity/polygon/GeoPolygont';
// import texWaveNormal from '../../data/waterTexture/texWaveNormal.png';
// import texWavePerturbation from '../../data/waterTexture/texWavePerturbation.png';
// import { PolygonGeojsonRightOptions } from '../../config/default';

class GeoPolygonLayer {
  constructor(viewer) {
    this.viewer = viewer;
    this.map = viewer.map;
    this.entities = new Map();
    Object.defineProperty(this, 'effectList', {
      value: ['ssr', 'aoEffect'],
      enumerable: false,
      writable: false,
      configurable: false
    });
    Object.defineProperty(this, 'getRenderPlugin', {
      value: {
        topPolygon: () => {
          return Tools.copy(renderPlugins.polygon.lit);
        },
        sidePolygon: () => {
          return Tools.copy(renderPlugins.polygon.lit);
        },
        outline: () => {
          return Tools.copy(renderPlugins.line.line);
        },
        water: () => {
          return Tools.copy(renderPlugins.polygon.water);
        }
      },
      enumerable: false,
      writable: false,
      configurable: false
    });
  }

  // handleSSR(styleMap, style) {
  //   const targetStyle = style;
  //   if (targetStyle.enable) {
  //     Object.assign(styleMap.get('topPolygon').symbol.material, targetStyle.config.material);
  //     Object.assign(styleMap.get('sidePolygon').symbol.material, targetStyle.config.material);
  //   } else {
  //     const defaultData = {
  //       metallicRoughnessTexture: '', // 金属贴图
  //       roughnessFactor: 0.4, // 粗糙度 0-1
  //       metallicFactor: 0, // 金属度 0-1
  //       normalTexture: '', // 法线贴图（凹凸）
  //       normalMapFactor: 1 // 法线强度因子 0-2
  //     };
  //     Object.assign(styleMap.get('topPolygon').symbol.material, defaultData);
  //     Object.assign(styleMap.get('sidePolygon').symbol.material, targetStyle.config.material);
  //   }
  // }

  // // eslint-disable-next-line no-unused-vars
  // handleAOEffect(styleMap, style) {
  //   // handleAOEffect
  //   console.log('handleAOEffect');
  // }

  initLayerByConfig(config, opts) {
    this.configs = config;
    const entity = new GeoPolygon(this.viewer, { ...config, onload: opts.onload });
    this.entities.set(config.id, entity);
    return entity;
  }

  switchLayerType(entityId, value) {
    const entity = this.entities.get(entityId);
    if (value) entity.switchRenderType(value);
  }

  setLayerOpacity(id, val) {
    const entity = this.entities.get(id);
    if (entity) {
      entity.setOpacity(val);
    }
  }

  fitExtent({ id }) {
    const entity = this.entities.get(id);
    // const target = entity?.getLayer();
    if (entity) this.map.fitExtent(entity.layer.getExtent());
  }

  update(id, name, value) {
    console.log(id, name, value);
    const handle = {
      renderType: () => {
        this.switchLayerType(id, value);
      },

      renderOrder: () => {
        this.entities.get(id).setRenderOrder(value);
      },

      opacity: () => {
        const entity = this.entities.get(id);
        if (!entity) return;
        if (entity.curOptions.renderType === '水体效果') {
          entity.layer.meshs.forEach((water) => {
            water.setOpacity(value);
          });
          return;
        }
        this.setLayerOpacity(id, value);
      },
      color: () => {
        this.entities.get(id).setFillColor(value);
      },

      altitude: () => {
        this.entities.get(id).setAltitude(value);
      },

      altitudeAddkey: () => {
        this.entities.get(id).setPoisitionZ({
          altitudeAddkey: value
        });
      },
      heightVal: () => {
        this.entities.get(id).setHeight(value);
      },
      heightKey: () => {
        this.entities.get(id).setHeightProperty(value);
      },
      GeometryByOpt: () => {
        const entity = this.entities.get(id);
        if (!entity) return;
        if (entity.curOptions.renderType === '水体效果') {
          entity.layer.meshs.forEach((water) => {
            water.setAltitude(value.waterStyle.altitude);
          });
          return;
        }
        this.entities.get(id).setGeometryByOpt(value);
      },

      rightSideOptions: () => {
        this.entities.get(id).switchStyle({ rightSideOptions: value });
      },

      resetStyle: () => {
        this.entities.get(id).resetStyle({ rightSideOptions: value });
      },

      resetBuildingMap: () => {
        this.entities.get(id).resetBuildingMap({ rightSideOptions: value });
      },

      resetWindowMap: () => {
        this.entities.get(id).resetWindowMap({ rightSideOptions: value });
      },

      resetMatAttr: () => {
        this.entities.get(id).resetMatAttr({ rightSideOptions: value });
      },

      UVType: () => {
        this.entities.get(id).setSideUVtype(value);
      },

      UVHeight: () => {
        this.entities.get(id).setUVHeight(value);
      },

      UVOffset: () => {
        this.entities.get(id).setUVOffset(value);
      },

      UVroll: () => {
        this.entities.get(id).setUVOffset(value);
      },

      topUrl: () => {
        this.entities.get(id).setTopUrl(value);
      },

      sideUrl: () => {
        this.entities.get(id).setSideUrl(value);
      },

      ColorAdd: () => {
        // 先用來控制泛光
        this.entities.get(id).setBloom(value);
      },

      lineWidth: () => {
        this.entities.get(id).setOutlineWidth(value);
      },
      lineOpacity: () => {
        this.entities.get(id).setOutlineOpacity(value);
      },
      lineColor: () => {
        this.entities.get(id).setOutlineColor(value);
      },

      // enable: () => {
      //   switch (styleType) {
      //     case 'outline':
      //       this.entities.get(id).setOutlineVisible(value);
      //       break;
      //     // 反射细节
      //     case 'ssr':
      //       this.entities.get(id).useSRDetail(value);
      //       break;
      //     case 'aoEffect':
      //       break;
      //     default:
      //       break;
      //   }
      // },
      // setSRDetailByID: () => {
      //   this.entities.get(id).setSRDetail(name, value);
      // },
      roughnessFactor() {
        this.setSRDetailByID();
      },
      metallicRoughnessTexture() {
        this.setSRDetailByID();
      },
      metallicFactor() {
        this.setSRDetailByID();
      },
      normalTexture() {
        this.setSRDetailByID();
      },
      normalMapFactor() {
        this.setSRDetailByID();
      },
      // hsv: () => {
      //   this.entities.get(id).setHSV(styleType, value);
      // },
      // baseColorTexture: () => {
      //   this.entities.get(id).setTexture(styleType, name, setMinioUrl(value));
      // },
      // texWaveNormal: () => {
      //   this.entities.get(id).setTexture(styleType, name, setMinioUrl(value));
      // },
      // texWavePerturbation: () => {
      //   this.entities.get(id).setTexture(styleType, name, setMinioUrl(value));
      // },
      emissiveFactor: () => {
        this.entities.get(id).setEmissiveColor(value);
      },
      emitColorFactor: () => {
        this.entities.get(id).setEmitFactor(value);
      },
      emitMultiplicative: () => {
        this.entities.get(id).setEmitMultiplicative(value);
      },
      linePatternFile: () => {
        this.entities.get(id).setOutlinePattern(setMinioUrl(value, this.viewer.baseUrl));
      },
      linePatternAnimSpeed: () => {
        this.entities.get(id).setLineAnimation(value);
      },
      uvScale: () => {
        this.entities.get(id).setUVScale(value);
      },
      uvOffset: () => {
        this.entities.get(id).setUVOffset(value);
      },
      maxZoom: () => {
        this.entities.get(id).setZoom(value, name);
      },
      minZoom: () => {
        this.entities.get(id).setZoom(value, name);
      },
      fillByKey: () => {
        this.entities.get(id).setWindowStyle(value);
      },
      fieldType: () => {
        this.entities.get(id).setWindowStyle(value);
      },
      filterArr: () => {
        this.entities.get(id).setWindowStyle(value);
      },

      windowenable: () => {
        // 窗户
        this.entities.get(id).setWindowStyle(value);
      },

      windowUVOffset: () => {
        // 窗户
        this.entities.get(id).setWindowUVOffset(value);
      },

      windowUVscale: () => {
        // 窗户
        this.entities.get(id).setWindowUVscale(value);
      },

      windowColor: () => {
        this.entities.get(id).setWindowColor(value);
      },

      lightIntensity: () => {
        this.entities.get(id).setWindowIntensity(value);
      },
      AOMapUrl: () => {
        this.entities.get(id).settexture(value, 'ao');
      },
      AOMapIntensity: () => {
        this.entities.get(id).setAoMapIntensity(value);
      },
      AOMapEnable: () => {
        this.entities.get(id).setAOenable(value);
      },
      intensity: () => {
        this.entities.get(id).setintensity(value, 'ao');
      }
    };
    if (
      [
        'waveDensity',
        'waveDepth',
        'baseStrength',
        'baseOpacity',
        'waterSpeed',
        'waterDirection',
        'waterColor',
        'reflectionNormal',
        'reflectionMap',
        'waterScale'
      ].includes(name)
    ) {
      this.entities.get(id).updateWaterParams(name, value);
      return this;
    }
    if (handle[name]) handle[name]();
    return this;
  }

  remove(id) {
    const entity = this.entities.get(id);
    if (entity) {
      entity.destroy();
      this.entities.delete(id);
    }
  }

  toggle(id, isBool) {
    if (this.entities.get(id)) {
      this.entities.get(id).toggle(isBool);
    }
  }

  getEntityById(id) {
    return this.entities.get(id);
  }
}

export default GeoPolygonLayer;
