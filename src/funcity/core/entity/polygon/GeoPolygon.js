/* eslint-disable sonarjs/cognitive-complexity */
/* eslint-disable no-unused-expressions */
/* eslint-disable no-param-reassign */
/*
 * @Author: 苏东鹏
 * @Date: 2023-10-27 15:33:44
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-12-11 16:56:28
 * @Description:  Geojson 数据
 */
import renderPlugins from '../../../config/renderPlugins';
import Tools from '../../../utils/Tools';
import texWaveNormal from '../../../data/waterTexture/texWaveNormal.png';
import texWavePerturbation from '../../../data/waterTexture/texWavePerturbation.png';

export default class GeoPolygon {
  constructor(geoLayer, renderType, styleMap) {
    if (!styleMap) return console.error(new Error('未传入style的Map数据结构'));
    try {
      this.dataName = GeoPolygon.getName(geoLayer.options.data);
    } catch (error) {
      this.dataName = 'singleData';
      console.log('error', error);
    }
    this.layerId = geoLayer.getId();
    this.styleMap = styleMap;
    this.outlineVisible = this.styleMap.get('outline').symbol.visible;
    this.renderType = renderType;
    Object.defineProperty(this, '_layer', {
      value: geoLayer,
      enumerable: false,
      writable: false,
      configurable: false
    });
    return new Proxy(this, {
      get: (target, property) => target[property],
      set: (target, property, value) => {
        target[property] = value;
        if (property === 'renderType') {
          this.switchRenderType(value);
        }
        return true;
      }
    });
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

  static getName(url) {
    let _url = url;
    if (typeof _url !== 'string') _url = url.name;
    if (_url) {
      // eslint-disable-next-line no-useless-escape
      const pattern = /\/([^\/]+)$/;
      const match = _url.match(pattern);
      if (match) {
        return match[1];
      }
      return _url;
    }
    return '单体数据';
  }

  getLayer() {
    return this._layer;
  }

  getIndexByKey(key) {
    return [...this.styleMap.keys()].indexOf(key);
  }

  // 效果设置
  // 区域面 || 建筑效果 || 水体效果
  switchRenderType(renderType) {
    this.renderType = renderType;
    const isShow = {
      区域面: ['topPolygon'],
      建筑效果: ['topPolygon', 'sidePolygon'],
      水体效果: ['water']
    };
    const showList = isShow[renderType];
    [...this.styleMap.keys()].forEach((key) => {
      const targetStyle = this.styleMap.get(key);
      // 处理可见性 outline 特殊处理
      if (key !== 'outline') {
        targetStyle.symbol.visible = showList.includes(key);
      }
    });
    const cache = [...this.styleMap.values()];
    this._layer.setStyle({ style: Tools.copy(cache) });
    return this.styleMap;
  }

  // 设置高度
  setHeight(val) {
    ['topPolygon', 'sidePolygon'].forEach((key) => {
      this.styleMap.get(key).renderPlugin.dataConfig.altitudeScale = val;
      const index = this.getIndexByKey(key);
      if (index !== undefined && index !== -1)
        this._layer.updateDataConfig(index, { altitudeScale: val });
    });
  }

  // 设置默认高度
  setDefaultHeight(val) {
    ['topPolygon', 'sidePolygon'].forEach((key) => {
      this.styleMap.get(key).renderPlugin.dataConfig.defaultAltitude = val;
      const index = this.getIndexByKey(key);
      if (index !== undefined && index !== -1)
        this._layer.updateDataConfig(index, { defaultAltitude: val });
    });
  }

  // 设置顶面透明度
  setTopOpacity(val) {
    const position = [...this.styleMap.keys()].indexOf('topPolygon');
    this.styleMap.get('topPolygon').symbol.polygonOpacity = val;
    this._layer.updateSymbol(position, { polygonOpacity: val });
  }

  // 设置填充色
  // styleType: topPolygon || outline || sidePolygon || water
  // unusable: ssr || aoEffect;
  setFillColor(styleType, rgb) {
    const handle = {
      topPolygon: (target, index) => {
        const result = GeoPolygon.normalizeColor(rgb);
        target.symbol.material.baseColorFactor = result;
        this._layer.updateSymbol(index, {
          material: { baseColorFactor: result }
        });
      },
      sidePolygon(target, index) {
        this.topPolygon(target, index);
      },
      outline: (target, index) => {
        target.symbol.lineColor = rgb;
        this._layer.updateSymbol(index, { lineColor: target.symbol.lineColor });
      },
      water: (target, index) => {
        target.symbol.waterBaseColor = GeoPolygon.normalizeColor(rgb);
        this._layer.updateSymbol(index, {
          waterBaseColor: target.symbol.waterBaseColor
        });
      }
    };
    [...this.styleMap.keys()].forEach((key, index) => {
      const target = this.styleMap.get(key);
      if (Object.keys(handle).includes(key) && key === styleType) {
        handle[styleType](target, index);
      }
    });
  }

  // 设置 泛光
  setBloom(styleType, isBloom) {
    const target = styleType !== 'outline' ? this.styleMap.get(styleType) : undefined;
    if (target) {
      target.symbol.bloom = isBloom;
      const index = this.getIndexByKey(styleType);
      this._layer.updateSymbol(index, { bloom: isBloom });
    }
  }

  setOutlineVisible(val) {
    const index = this.getIndexByKey('outline');
    if (index !== -1) {
      this.styleMap.get('outline').symbol.visible = val;
      this._layer.updateSymbol(index, { visible: val });
    }
  }

  // 设置线透明度
  setOutlineOpacity(val) {
    const position = [...this.styleMap.keys()].indexOf('outline');
    this.styleMap.get('outline').symbol.lineOpacity = val;
    this._layer.updateSymbol(position, { lineOpacity: val });
  }

  // 设置边界线宽度
  setOutlineWidth(val) {
    const index = this.getIndexByKey('outline');
    if (index !== -1) {
      this.styleMap.get('outline').symbol.lineWidth = val;
      this._layer.updateSymbol(index, { lineWidth: val });
    }
  }

  // 修改线段颜色
  setOutlineColor(haxColor) {
    const index = this.getIndexByKey('outline');
    if (index !== -1) {
      this.styleMap.get('outline').symbol.lineColor = haxColor;
      this._layer.updateSymbol(index, { lineColor: haxColor });
    }
  }

  // setOutlinePattern
  setOutlinePattern(url) {
    const index = this.getIndexByKey('outline');
    const target = this.styleMap.get('outline');
    target.symbol.linePatternFile = url;
    this._layer.updateSymbol(index, {
      linePatternFile: target
    });
  }

  setLineAnimation(speed) {
    const index = this.getIndexByKey('outline');
    const target = this.styleMap.get('outline');
    target.symbol.linePatternAnimSpeed = speed;
    this._layer.updateSymbol(index, {
      linePatternAnimSpeed: target.symbol.linePatternAnimSpeed
    });
  }

  // 设置屏幕空间反射
  setSSR(styleType, val) {
    const index = this.getIndexByKey(styleType);
    if (index !== -1) {
      this.styleMap.get(styleType).symbol.ssr = val;
      this._layer.updateSymbol(index, { ssr: val });
    }
  }

  // 设置反射细节
  setDefaultSR(styleType, val) {
    if (!['topPolygon', 'sidePolygon'].includes(styleType)) return;
    if (val) {
      const index = this.getIndexByKey(styleType);
      const srData = Tools.copy(this.styleMap.get(styleType).symbol.material);
      this._layer.updateSymbol(index, { material: srData });
    } else {
      const index = this.getIndexByKey(styleType);
      const cache = {
        metallicRoughnessTexture: '', // 金属贴图
        roughnessFactor: 0.4, // 粗糙度 0-1
        metallicFactor: 0, // 金属度 0-1
        normalTexture: '', // 法线贴图（凹凸）
        normalMapFactor: 1 // 法线强度因子 0-2
      };
      this._layer.updateSymbol(index, { material: { ...cache } });
    }
  }

  useSRDetail(isUse) {
    if (this.renderType === '区域面') {
      this.setDefaultSR('topPolygon', isUse);
    }
    if (this.renderType === '建筑效果') {
      this.setDefaultSR('topPolygon', isUse);
      this.setDefaultSR('sidePolygon', isUse);
    }
  }

  setSRDetail(name, value) {
    const handle = (styleType) => {
      const index = this.getIndexByKey(styleType);
      if (index !== -1) {
        this.styleMap.get(styleType).symbol.material[name] = value;
        const material = {};
        material[name] = value;
        this._layer.updateSymbol(index, { material });
      }
    };
    if (this.renderType === '区域面') {
      handle('topPolygon');
    }

    if (this.renderType === '建筑效果') {
      handle('topPolygon');
      handle('sidePolygon');
    }
  }

  setTexture(styleType, name, url) {
    const index = this.getIndexByKey(styleType);
    if (styleType === 'water' && ['texWaveNormal', 'texWavePerturbation'].includes(name)) {
      const img = {
        texWaveNormal,
        texWavePerturbation
      };

      Tools.loadImageAsBase64()
        .then((dataURL) => {
          console.log('dataURL', dataURL);
          this.styleMap.get(styleType).symbol[name] = dataURL;
          this._layer.setStyle({ style: [...this.styleMap.values()] });
        })
        .catch((err) => {
          console.log('图片无法加载', err);
          this.styleMap.get(styleType).symbol[name] = img[name];
          this._layer.setStyle({ style: [...this.styleMap.values()] });
        });
    } else {
      this.styleMap.get(styleType).symbol.material[name] = url;
      const material = {};
      material[name] = url;
      this._layer.updateSymbol(index, { material });
    }
  }

  setHSV(styleType, array) {
    if (!['sidePolygon', 'water'].includes(styleType)) return;
    const index = this.getIndexByKey(styleType);
    const target = this.styleMap.get(styleType);
    if (styleType === 'water') {
      target.symbol.hsv = Tools.copy(array);
      this._layer.updateSymbol(index, { hsv: target.symbol.material.hsv });
    } else {
      target.symbol.material.hsv = Tools.copy(array);
      this._layer.updateSymbol(index, { material: { hsv: target.symbol.material.hsv } });
    }
  }

  // 设置建筑高度判断字段
  setDataConfig(property, value) {
    if (this.effectType !== '3d') return '需要将渲染方式切换到3d';

    const cache = {};
    cache[property] = value;
    this.style.map((item, index) => {
      if (Object.keys(renderPlugins.polygon).includes(item.renderPlugin.type)) {
        item.renderPlugin.dataConfig[property] = value;
        this._layer.updateDataConfig(index, cache);
      }
      return item;
    });
    return this.style;
  }

  setEmissiveColor(rgb) {
    const colorArr = GeoPolygon.normalizeColor(rgb);
    const index = this.getIndexByKey('sidePolygon');
    const target = this.styleMap.get('sidePolygon');
    target.symbol.material.emissiveFactor = colorArr;
    this._layer.updateSymbol(index, {
      material: { emissiveFactor: target.symbol.material.emissiveFactor }
    });
  }

  setEmitFactor(val) {
    const index = this.getIndexByKey('sidePolygon');
    const target = this.styleMap.get('sidePolygon');
    target.symbol.material.emitColorFactor = Number(val);
    this._layer.updateSymbol(index, {
      material: { emitColorFactor: target.symbol.material.emitColorFactor }
    });
  }

  setEmitMultiplicative(val) {
    const index = this.getIndexByKey('sidePolygon');
    const target = this.styleMap.get('sidePolygon');
    target.symbol.material.emitMultiplicative = Number(val);
    this._layer.updateSymbol(index, {
      material: { emitMultiplicative: target.symbol.material.emitMultiplicative }
    });
  }

  setUVScale(val) {
    const index = this.getIndexByKey('sidePolygon');
    const target = this.styleMap.get('sidePolygon');
    target.symbol.material.uvScale = [...val];
    this._layer.updateSymbol(index, {
      material: { uvScale: target.symbol.material.uvScale }
    });
  }

  setUVOffset(val) {
    const index = this.getIndexByKey('sidePolygon');
    const target = this.styleMap.get('sidePolygon');
    target.symbol.material.uvOffset = [...val];
    this._layer.updateSymbol(index, {
      material: { uvOffset: target.symbol.material.uvOffset }
    });
  }

  // 根据高度设置贴图
  setTextureByHeight(
    height,
    textureSide = `${window.location.origin}/images/maps/b_top.png`,
    textureTop = `${window.location.origin}/images/maps/b_top.png`
  ) {
    const layerKey = this.style[0].renderPlugin.dataConfig.altitudeProperty;
    // eslint-disable-next-line array-callback-return
    if (!layerKey) return undefined;
    [textureSide, textureTop].forEach((texture, index) => {
      let cache;
      if (texture) {
        cache = {
          filter: [
            'all',
            ['in', '$type', 'Polygon', 'MultiPolygon'],
            ['>', layerKey, 0],
            ['<=', layerKey, height]
          ],
          renderPlugin: Tools.copy(renderPlugins.polygon.lit),
          symbol: {
            material: {
              baseColorTexture: texture,
              baseColorFactor: [1, 1, 1, 1],
              hsv: [0, 0, 0],
              roughnessFactor: 0.4,
              metallicFactor: 0.2,
              uvScale: [1, 1],
              uvOffset: [0, 0],
              uvRotation: 0
            }
          }
        };
        if (index === 0) {
          cache.renderPlugin.dataConfig.top = false;
          cache.renderPlugin.dataConfig.side = true;
        } else {
          cache.renderPlugin.dataConfig.top = true;
          cache.renderPlugin.dataConfig.side = false;
        }

        cache.renderPlugin.dataConfig.altitudeProperty = layerKey;
        this.style.push(cache);
      }
    });

    this._layer.setStyle({ style: this.style });

    return this.style;
  }

  destroy() {
    this._layer.remove();
  }
}
