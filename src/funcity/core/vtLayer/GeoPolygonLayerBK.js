/* eslint-disable class-methods-use-this */
/*
 * @Author: 苏东鹏
 * @Date: 2023-11-30 17:42:13
 * @LastEditors: cy
 * @LastEditTime: 2023-12-14 15:34:48
 * @Description:GeoPolygon 集合
 */
/* eslint-disable no-param-reassign */
/* eslint-disable sonarjs/no-identical-functions */

import { setMinioUrl } from '@/config';
import renderPlugins from '../../config/renderPlugins';
import Tools from '../../utils/Tools';
import GeoPolygon from '../entity/polygon/GeoPolygon';
import texWaveNormal from '../../data/waterTexture/texWaveNormal.png';
import texWavePerturbation from '../../data/waterTexture/texWavePerturbation.png';

const { maptalks } = window;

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

  handleSSR(styleMap, style) {
    const targetStyle = style;
    if (targetStyle.enable) {
      Object.assign(styleMap.get('topPolygon').symbol.material, targetStyle.config.material);
      Object.assign(styleMap.get('sidePolygon').symbol.material, targetStyle.config.material);
    } else {
      const defaultData = {
        metallicRoughnessTexture: '', // 金属贴图
        roughnessFactor: 0.4, // 粗糙度 0-1
        metallicFactor: 0, // 金属度 0-1
        normalTexture: '', // 法线贴图（凹凸）
        normalMapFactor: 1 // 法线强度因子 0-2
      };
      Object.assign(styleMap.get('topPolygon').symbol.material, defaultData);
      Object.assign(styleMap.get('sidePolygon').symbol.material, targetStyle.config.material);
    }
  }

  // eslint-disable-next-line no-unused-vars
  handleAOEffect(styleMap, style) {
    // handleAOEffect
    console.log('handleAOEffect');
  }

  handleOptionStyle(rightSideOptions) {
    const result = new Map();

    // 处理根样式
    Object.keys(this.getRenderPlugin).forEach((key) => {
      const _data = rightSideOptions.style[key];
      const cache = {
        filter: true,
        renderPlugin: {
          dataConfig: {
            type: 'fill'
          },
          type: 'fill'
        },
        symbol: Object.assign(Tools.copy(_data.config), { visible: _data.enable })
      };
      cache.renderPlugin = this.getRenderPlugin[key]();
      if (cache.renderPlugin.type === 'lit') {
        cache.renderPlugin.dataConfig.top = key === 'topPolygon';
        cache.renderPlugin.dataConfig.side = key === 'sidePolygon';
        cache.renderPlugin.dataConfig.defaultAltitude = rightSideOptions.altitude;
        cache.renderPlugin.dataConfig.altitudeScale = rightSideOptions.heightVal;
        cache.renderPlugin.dataConfig.altitudeProperty =
          rightSideOptions.heightKey !== '无' ? rightSideOptions.heightKey : null;
        cache.symbol.material.baseColorFactor = GeoPolygon.normalizeColor(
          _data.config.material.baseColorFactor
        );
        cache.symbol.material.baseColorTexture = _data.config.material.baseColorTexture
          ? setMinioUrl(_data.config.material.baseColorTexture)
          : null;

        if (key === 'sidePolygon') {
          cache.symbol.material.emissiveFactor = GeoPolygon.normalizeColor(
            _data.config.material.emissiveFactor,
            false
          );
        }
      }
      if (cache.renderPlugin.type === 'water') {
        cache.symbol.waterBaseColor = GeoPolygon.normalizeColor(_data.config.waterBaseColor);
        cache.symbol.texWaveNormal =
          _data.config.texWaveNormal && _data.config.texWaveNormal !== ''
            ? setMinioUrl(_data.config.texWaveNormal)
            : texWaveNormal;
        cache.symbol.texWavePerturbation = _data.config.texWavePerturbation
          ? setMinioUrl(_data.config.texWavePerturbation)
          : texWavePerturbation;
      }

      result.set(key, cache);
    });

    // 处理后处理效果
    this.effectList.forEach((key) => {
      const targetStyle = rightSideOptions.style[key];
      if (key === 'ssr') this.handleSSR(result, targetStyle);
      if (key === 'aoEffect') this.handleAOEffect(result, targetStyle);
    });

    return result;
  }

  async initLayerByConfig(config) {
    this.configs = config;
    const { url, name, rightSideOptions, id } = config;
    // 获取数据
    const geojson = await fetch(setMinioUrl(url)).then((json) => json.json());
    if (!geojson) return undefined;
    const layer = new maptalks.GeoJSONVectorTileLayer(name, {
      data: geojson,
      minZoom: rightSideOptions.minZoom,
      maxZoom: rightSideOptions.maxZoom,
      features: true
    });
    const styleMap = this.handleOptionStyle(rightSideOptions);
    const style = [...styleMap.values()];
    if (styleMap) layer.setStyle({ style: Tools.copy(style) });
    try {
      layer.addTo(this.map.getLayer('group'));
    } catch (error) {
      console.warn('根结点没有创建或使用别名', error);
    }
    const entity = new GeoPolygon(layer, rightSideOptions.renderType, styleMap);
    entity.switchRenderType(rightSideOptions.renderType);
    this.entities.set(id, entity);
    return layer;
  }

  switchLayerType(entityId, renderType) {
    const entity = this.entities.get(entityId);
    if (renderType) entity.renderType = renderType;
  }

  setLayerOpacity(id, val) {
    const entity = this.entities.get(id);
    const layer = entity?.getLayer();
    if (layer) {
      layer.setOpacity(val);
    }
  }

  fitExtent({ id }) {
    const entity = this.entities.get(id);
    const target = entity?.getLayer();
    if (target) this.map.fitExtent(target.getExtent());
  }

  update(layerOptions, data) {
    const { id } = layerOptions;
    const { name, value, configName: styleType } = data;
    const handle = {
      renderType: () => {
        this.switchLayerType(id, value);
      },
      baseColorFactor: () => {
        const entity = this.entities.get(id);
        entity.setFillColor(styleType, value);
      },
      waterBaseColor() {
        this.baseColorFactor();
      },
      opacity: () => {
        this.setLayerOpacity(id, value);
      },
      altitude: () => {
        this.entities.get(id).setDefaultHeight(value);
      },
      heightVal: () => {
        this.entities.get(id).setHeight(value);
      },
      bloom: () => {
        this.entities.get(id).setBloom(styleType, value);
      },
      polygonOpacity: () => {
        this.entities.get(id).setTopOpacity(value);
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
      ssr: () => {
        this.entities.get(id).setSSR(styleType, value);
      },
      enable: () => {
        switch (styleType) {
          case 'outline':
            this.entities.get(id).setOutlineVisible(value);
            break;
          // 反射细节
          case 'ssr':
            this.entities.get(id).useSRDetail(value);
            break;
          case 'aoEffect':
            break;
          default:
            break;
        }
      },
      setSRDetailByID: () => {
        this.entities.get(id).setSRDetail(name, value);
      },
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
      hsv: () => {
        this.entities.get(id).setHSV(styleType, value);
      },
      baseColorTexture: () => {
        this.entities.get(id).setTexture(styleType, name, setMinioUrl(value));
      },
      texWaveNormal: () => {
        this.entities.get(id).setTexture(styleType, name, setMinioUrl(value));
      },
      texWavePerturbation: () => {
        this.entities.get(id).setTexture(styleType, name, setMinioUrl(value));
      },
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
        this.entities.get(id).setOutlinePattern(setMinioUrl(value));
      },
      linePatternAnimSpeed: () => {
        this.entities.get(id).setLineAnimation(value);
      },
      uvScale: () => {
        this.entities.get(id).setUVScale(value);
      },
      uvOffset: () => {
        this.entities.get(id).setUVOffset(value);
      }
    };
    if (handle[name]) handle[name]();
    return this;
  }

  remove(id) {
    this.entities.get(id).destroy();
    this.entities.delete(id);
  }
}

export default GeoPolygonLayer;
