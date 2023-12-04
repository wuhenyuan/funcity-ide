/* eslint-disable sonarjs/cognitive-complexity */
/* eslint-disable no-unused-expressions */
/* eslint-disable no-param-reassign */
/*
 * @Author: 苏东鹏
 * @Date: 2023-10-27 15:33:44
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-12-04 17:51:06
 * @Description:  Geojson 数据
 */
import renderPlugins from '../../../config/renderPlugins';
import Tools from '../../../utils/Tools';

export default class GeoPolygon {
  constructor(geoLayer, renderType, styleMap) {
    if (!styleMap) return console.error(new Error('未传入style的Map数据结构'));
    const { style } = geoLayer.getStyle();
    try {
      this.dataName = GeoPolygon.getName(geoLayer.options.data);
    } catch (error) {
      this.dataName = 'singleData';
      console.log('error', error);
    }
    this.layerId = geoLayer.getId();
    this.styleMap = styleMap;
    this.style = style;
    this.renderType = renderType;
    Object.defineProperty(this, '_layer', {
      value: geoLayer,
      enumerable: false,
      writable: false,
      configurable: false
    });

    // Object.defineProperty(this, '_style2d', {
    //   value: this.effectType === '2d' ? Tools.copy(style) : undefined,
    //   enumerable: false,
    //   writable: true,
    //   configurable: true
    // });
    // Object.defineProperty(this, '_style3d', {
    //   value: this.effectType === '3d' ? Tools.copy(style) : undefined,
    //   enumerable: false,
    //   writable: true,
    //   configurable: true
    // });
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

  static normalizeColor(_rgb) {
    console.log('_rgb', _rgb);
    const alpha = 1;
    const colorArr = Tools.parseColor(_rgb);
    const result = Tools.normalizeRGB(...colorArr);
    result.push(alpha);
    console.log('result', result);
    if (!result || result.includes(NaN)) return [1, 1, 1, 1];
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

  // 基础设置-图层类型  关联symbol更新
  // setRenderPlugin(dataType, pluginType) {
  //   const plugins = renderPlugins[dataType];
  //   if (!(plugins && plugins[pluginType])) return `renderPlugin: ${pluginType} 为不支持的渲染插件`;
  //   if (pluginType === 'fill') {
  //     this._style2d[0].renderPlugin = plugins[pluginType];
  //     this._layer.setStyle({ style: this._style2d });
  //     this.effectType = '2d';
  //     return this._style2d;
  //   }
  //   this._style3d
  //     ? (this._style3d[0].renderPlugin = plugins[pluginType])
  //     : (() => {
  //         this._style3d = [
  //           {
  //             filter: ['all', ['==', '$type', 'Polygon']],
  //             renderPlugin: plugins[pluginType],
  //             symbol: {}
  //           }
  //         ];
  //       })();
  //   this.effectType = '3d';
  //   const targetSymbol = this.matchSymbol(dataType, pluginType);
  //   this._style3d[0].symbol = targetSymbol;
  //   this._layer.setStyle({ style: this._style3d });
  //   return this._style3d;
  // }

  // // 更新symbol
  // matchSymbol(dataType, pluginType) {
  //   const symbols = {
  //     polygon: {
  //       lit: {
  //         material: {
  //           baseColorFactor: [0.66, 0.55, 0.99, 1],
  //           roughnessFactor: 1,
  //           metallicFactor: 1
  //         }
  //       },
  //       water: {
  //         texWaveNormal: `${window.location.origin}/images/maps/texWaveNormal.png`,
  //         texWavePerturbation: `${window.location.origin}/images/maps/texWavePerturbation.png`,
  //         waterBaseColor: [0.611764705882353, 0.7529411764705882, 0.9764705882352941, 1],
  //         contrast: 1.425,
  //         hsv: [0, -0.596, 0],
  //         uvScale: 3,
  //         animation: true,
  //         waterSpeed: 1,
  //         waterDirection: 0
  //       }
  //     },
  //     line: {}
  //   };

  //   const data = symbols[dataType];
  //   if (data && Object.keys(data).includes(pluginType)) {
  //     return Object.assign(data[pluginType], this.style[0].symbol);
  //   }
  //   return this.style[0].symbol;
  // }

  // 效果设置
  // 区域面 || 建筑效果 || 水体效果
  switchRenderType(renderType) {
    const isShow = {
      区域面: ['topPolygon', 'outline'],
      建筑效果: ['topPolygon', 'sidePolygon', 'outline'],
      水体效果: ['water']
    };
    const handle = (showList) => {
      [...this.styleMap.keys()].forEach((key) => {
        const targetStyle = this.styleMap.get(key);
        if (!targetStyle) return;
        if (showList.includes(key)) {
          targetStyle.symbol.visible = true;
        } else {
          targetStyle.symbol.visible = false;
        }
        if (renderType === '区域面') {
          targetStyle.renderPlugin.dataConfig.top = true;
          targetStyle.renderPlugin.dataConfig.side = false;
        } else {
          targetStyle.renderPlugin.dataConfig.top = true;
          targetStyle.renderPlugin.dataConfig.side = true;
        }
      });
    };

    handle(isShow[renderType]);

    this._layer.setStyle({ style: [...this.styleMap.values()] });

    return this.styleMap;
  }

  // 设置填充色
  // styleType: topPolygon || outline || sidePolygon || water
  // unusable: ssr || aoEffect;
  setFillColor(styleType, rgb) {
    const handle = {
      topPolygon: (target, index) => {
        const result = GeoPolygon.normalizeColor(rgb);
        console.log('result', result);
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
  setBloom(isBloom) {
    this.style &&
      this.style.forEach((element) => {
        element.symbol.bloom = isBloom;
      });

    this._layer.setStyle({ style: this.style });

    return this.style;
  }

  // 增加边界线
  addOutline() {
    const lineStyle = { filter: true, renderPlugin: undefined, symbol: undefined };
    lineStyle.renderPlugin = renderPlugins.line.line;
    lineStyle.symbol = {
      lineWidth: 3,
      lineColor: '#fffb0d'
    };

    this.style.push(lineStyle);
    this._layer.setStyle({ style: this.style });
  }

  // 移出线
  removeOutline() {
    // eslint-disable-next-line array-callback-return, consistent-return
    this.style = this.style.filter((item, index) => {
      if (item.renderPlugin.type !== 'line') {
        return item;
      }
      this.effectType === '2d' ? this._style2d.splice(index, 1) : this._style3d.splice(index, 1);
    });
    this._layer.setStyle({ style: this.style });
    return this.style;
  }

  // 设置边界线宽度
  setOutlineWidth(val) {
    this.style = this.style.filter((item, index) => {
      if (item.renderPlugin.type === 'line') {
        this.style[index].symbol.lineWidth = val;
        this._layer.updateSymbol(index, { lineWidth: val });
      }
      return item;
    });
    return this.style;
  }

  // 修改线段颜色
  setOutlineColor(color) {
    this.style = this.style.filter((item, index) => {
      if (item.renderPlugin.type === 'line') {
        this.style[index].symbol.lineColor = color;
        this._layer.updateSymbol(index, { lineColor: color });
      }
      return item;
    });
    return this.style;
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

  // 根据高度设置贴图
  setTextureByHeight(
    height,
    textureSide = 'http://localhost:4000/images/maps/b_side.png',
    textureTop = 'http://localhost:4000/images/maps/b_top.png'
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
}
