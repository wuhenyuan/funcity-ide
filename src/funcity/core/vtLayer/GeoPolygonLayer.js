import { setMinioUrl } from '../../config';
// import useGUI from '@/hooks/useGUI';
import renderPlugins from '../../config/renderPlugins';
import Tools from '../../utils/Tools';
import GeoPolygon from '../entity/polygon/GeoPolygon';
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

  initLayerByConfig(config) {
    // // 临时处理 跨过前端配置
    // const testdata = {
    //   rightSideOptions: PolygonGeojsonRightOptions,
    //   enable: true,
    //   dataType: 'polygon',
    //   // eslint-disable-next-line sonarjs/no-duplicate-string
    //   name: 'mian.geojson',
    //   id: 612,
    //   type: 'geojson',
    //   url: config.url
    // };
    console.log(config);
    this.configs = config;
    const entity = new GeoPolygon(this.viewer, config);
    this.entities.set(config.id, entity);
    // if (!this.gui) {
    //   const { gui } = useGUI();
    //   this.gui = gui;
    //   const f1 = gui.value.addFolder('基础设置');
    //   f1.open();
    //   f1.add({ layerType: '区域面' }, 'layerType', {
    //     区域面: '区域面',
    //     建筑效果: '建筑效果',
    //     水体效果: '水体效果'
    //   }).onChange((val) => {
    //     this.switchLayerType(612, val);
    //   });

    //   f1.addColor({ color: 'rgb(233,233,233)' }, 'color').onChange((val) => {
    //     this.entities.get(612).setFillColor(val);
    //     // console.log('geopolygonManager', geopolygonManager.entities.get(612).layer.getStyle());
    //   });

    //   f1.add({ opacity: 1 }, 'opacity', 0, 1).onChange((val) => {
    //     this.setLayerOpacity(612, val);
    //     // console.log('geopolygonManager', geopolygonManager.entities.get(612)._layer.getStyle());
    //   });

    //   f1.add({ heightVal: 1 }, 'heightVal', 0, 10).onChange((val) => {
    //     this.entities.get(612).setHeight(val);
    //   });

    //   f1.add({ UVType: '平铺' }, 'UVType', {
    //     平铺: '平铺',
    //     拉伸: '拉伸'
    //   }).onChange((val) => {
    //     this.entities.get(612).setSideUVtype(val);
    //   });

    //   f1.add({ UVscale: 1 }, 'UVscale', 0, 10).onChange((val) => {
    //     this.entities.get(612).setUVScale(val);
    //   });
    // }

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
    const handle = {
      renderType: () => {
        this.switchLayerType(id, value);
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
        this.entities.get(id).setPoisitionZ({
          altitude: value
        });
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
        this.entities.get(id).switchRenderType({ rightSideOptions: value });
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
      }
    };
    if (
      [
        'waterScale',
        'waterSpeed',
        'waterDirection',
        'waterColor',
        'reflectionNormal',
        'refractionNormal',
        'reflectionMap',
        'refractionMap'
      ].includes(name)
    ) {
      this.entities.get(id).updateWaterParams(name, value);
      return this;
    }
    if (handle[name]) handle[name]();
    return this;
  }

  remove(id) {
    this.entities.get(id).destroy();
    this.entities.delete(id);
  }

  toggle(id, isBool) {
    this.entities.get(id).toggle(isBool);
  }
}

export default GeoPolygonLayer;
