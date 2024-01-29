/* eslint-disable sonarjs/cognitive-complexity */
/* eslint-disable no-unused-expressions */
/* eslint-disable no-param-reassign */
/*
 * @Author: 苏东鹏
 * @Date: 2023-10-27 15:33:44
 * @LastEditors: cy
 * @LastEditTime: 2024-01-19 15:51:55
 * @Description:  Geojson 数据
 */
// import { GeoJSONVectorTileLayer } from '@maptalks/gl-layers';
import { setMinioUrl } from '../../../config';

import Building from '../../../effects/building';
import renderPlugins from '../../../config/renderPlugins';
import Tools from '../../../utils/Tools';
import texWaveNormal from '../../../data/waterTexture/texWaveNormal.png';
import texWavePerturbation from '../../../data/waterTexture/texWavePerturbation.png';

export default class GeoPolygon {
  constructor(viewer, options) {
    this.viewer = viewer;
    this.initLayerByOpt(viewer, options);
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

    Object.defineProperty(this, 'getStyleByType', {
      value: {
        topPolygon: () => {
          return Tools.copy(renderPlugins.polygonStyle.topPolygon);
        },
        sidePolygon: () => {
          return Tools.copy(renderPlugins.polygonStyle.sidePolygon);
        },
        water: () => {
          return Tools.copy(renderPlugins.polygonStyle.water);
        }
      },
      enumerable: false,
      writable: false,
      configurable: false
    });
    this.optionsField = {
      区域面: 'planStyle',
      建筑效果: 'buildingStyle',
      水体效果: 'waterStyle'
    };
  }

  initLayerByOpt(viewer, config) {
    const { url, name, rightSideOptions, id, enable } = config;
    this.curOptions = rightSideOptions;
    // 获取数据
    fetch(this.setResUrl(url)).then((json) => {
      // eslint-disable-next-line consistent-return
      json.json().then((res) => {
        if (!res) return undefined;
        const { features } = res;
        const buildings = features.map((fea) => {
          return new Building(fea.geometry.coordinates, fea.properties, rightSideOptions, viewer);
        });
        // const layer = new GeoJSONVectorTileLayer(name, {
        //   data: res,
        //   minZoom: rightSideOptions.minZoom,
        //   maxZoom: rightSideOptions.maxZoom,
        //   features: true,
        //   zIndex: 100
        // });
        // layer.id = id;
        // const styleMap = this.handleOptionStyle(rightSideOptions);
        // this.styleMap = styleMap;
        // console.log(styleMap);
        // // const style = [...styleMap.values()];
        // if (styleMap) layer.setStyle({ style: Tools.copy(styleMap) });
        // try {
        //   layer.addTo(viewer.groupLayer);
        // } catch (error) {
        //   console.warn('根结点没有创建或使用别名', error);
        // }
        // layer.on('dataload', (e) => {
        //   viewer.map.fitExtent(e.extent);
        // });
        console.log(buildings);
        viewer.threeLayer.addMesh(buildings);
        this.layer = {
          meshs: buildings,
          id,
          name
        };
        this.toggle(enable);
      });
    });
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
    const waterStyle = Tools.copy(this.getStyleByType.water());
    const styleConfig = opt[this.optionsField[opt.renderType]];
    waterStyle.symbol.texWaveNormal = this.setResUrl(styleConfig.waveNormal);
    waterStyle.symbol.texWavePerturbation = this.setResUrl(styleConfig.wavePerturbation);
    waterStyle.symbol.waterDirection = styleConfig.waterDirection;
    waterStyle.symbol.waterBaseColor = GeoPolygon.normalizeColor(styleConfig.waterBaseColor);
    return [waterStyle];
  }

  setPlanStyleByOpts(opt) {
    const styleArr = [];
    const styleConfig = opt[this.optionsField[opt.renderType]];

    // 单一填充效果
    if (!styleConfig.fill[styleConfig.fill.ftMarkerType].fillByKey) {
      // 判断是否拉伸
      const isExt = styleConfig.heightKey !== null;
      // 设置顶部样式
      const topStyle = Tools.copy(this.getStyleByType.topPolygon());
      topStyle.filter = true;
      topStyle.renderPlugin.dataConfig.altitudeScale = isExt ? styleConfig.heightVal : 0;
      topStyle.renderPlugin.dataConfig.altitudeProperty = isExt ? styleConfig.heightKey : null;
      topStyle.renderPlugin.dataConfig.minHeightProperty = null;
      topStyle.symbol.polygonOpacity = styleConfig.fill[styleConfig.fill.ftMarkerType].opacity;
      if (styleConfig.fill.ftMarkerType === 0) {
        const defaultFilterKey =
          styleConfig.fill[styleConfig.fill.ftMarkerType].colorFilter.fieldType === 'number'
            ? 0
            : 'other';
        topStyle.symbol.material.baseColorFactor = GeoPolygon.normalizeColor(
          styleConfig.fill[styleConfig.fill.ftMarkerType].colorFilter.filterArr[defaultFilterKey]
            .color
        );
      } else {
        const defaultFilterKey =
          styleConfig.fill[styleConfig.fill.ftMarkerType].uvFilter.fieldType === 'number'
            ? 0
            : 'other';
        topStyle.symbol.material.baseColorTexture = this.setResUrl(
          styleConfig.fill[styleConfig.fill.ftMarkerType].uvFilter.filterArr[defaultFilterKey]
            .topUrl
        );
      }
      styleArr.push(topStyle);
      // 如果有拉伸，设置侧面样式
      if (isExt) {
        const sideStyle = Tools.copy(this.getStyleByType.sidePolygon());
        sideStyle.filter = true;
        sideStyle.renderPlugin.dataConfig.altitudeScale = isExt ? styleConfig.heightVal : 0;
        sideStyle.renderPlugin.dataConfig.altitudeProperty = isExt ? styleConfig.heightKey : null;
        sideStyle.renderPlugin.dataConfig.minHeightProperty = null;
        sideStyle.symbol.polygonOpacity = styleConfig.fill[styleConfig.fill.ftMarkerType].opacity;
        if (styleConfig.fill.ftMarkerType === 0) {
          const defaultFilterKey =
            styleConfig.fill[styleConfig.fill.ftMarkerType].colorFilter.fieldType === 'number'
              ? 0
              : 'other';
          sideStyle.symbol.material.baseColorFactor = GeoPolygon.normalizeColor(
            styleConfig.fill[styleConfig.fill.ftMarkerType].colorFilter.filterArr[defaultFilterKey]
              .color
          );
        } else {
          const defaultFilterKey =
            styleConfig.fill[styleConfig.fill.ftMarkerType].uvFilter.fieldType === 'number'
              ? 0
              : 'other';
          sideStyle.symbol.material.baseColorTexture = this.setResUrl(
            styleConfig.fill[styleConfig.fill.ftMarkerType].uvFilter.filterArr[defaultFilterKey]
              .sideUrl
          );
        }
        styleArr.push(sideStyle);
      }
      // 根据条件渲染
    } else {
      const fillArrOpts = styleConfig.fill.ftMarkerType === 0 ? 'colorFilter' : 'uvFilter';
      const fillArrfilter = styleConfig.fill[styleConfig.fill.ftMarkerType][fillArrOpts];
      const fillArr = fillArrfilter.filterArr;
      const areas = Object.keys(fillArr);
      areas.forEach((marker, index) => {
        // 判断是否拉伸
        const isExt = styleConfig.heightKey !== null;
        // 设置顶部样式
        const topStyle = Tools.copy(this.getStyleByType.topPolygon());
        topStyle.filter = GeoPolygon.getFilter(
          areas,
          styleConfig.fill[styleConfig.fill.ftMarkerType].fillByKey,
          marker,
          areas[index + 1],
          fillArrfilter.fieldType
        );
        topStyle.renderPlugin.dataConfig.altitudeScale = isExt ? styleConfig.heightVal : 0;
        topStyle.renderPlugin.dataConfig.altitudeProperty = isExt ? styleConfig.heightKey : null;
        topStyle.renderPlugin.dataConfig.minHeightProperty = null;
        topStyle.symbol.polygonOpacity = styleConfig.fill[styleConfig.fill.ftMarkerType].opacity;
        if (styleConfig.fill.ftMarkerType === 0) {
          topStyle.symbol.material.baseColorFactor = GeoPolygon.normalizeColor(
            styleConfig.fill[styleConfig.fill.ftMarkerType].colorFilter.filterArr[marker].color
          );
        } else {
          topStyle.symbol.material.baseColorTexture = this.setResUrl(
            styleConfig.fill[styleConfig.fill.ftMarkerType].uvFilter.filterArr[marker].topUrl
          );
        }
        styleArr.push(topStyle);
        // 如果有拉伸，设置侧面样式
        if (isExt) {
          const sideStyle = Tools.copy(this.getStyleByType.sidePolygon());
          sideStyle.filter = GeoPolygon.getFilter(
            areas,
            styleConfig.fill[styleConfig.fill.ftMarkerType].fillByKey,
            marker,
            areas[index + 1],
            fillArrfilter.fieldType
          );
          sideStyle.renderPlugin.dataConfig.altitudeScale = isExt ? styleConfig.heightVal : 0;
          sideStyle.renderPlugin.dataConfig.altitudeProperty = isExt ? styleConfig.heightKey : null;
          sideStyle.renderPlugin.dataConfig.minHeightProperty = null;
          sideStyle.symbol.polygonOpacity = styleConfig.fill[styleConfig.fill.ftMarkerType].opacity;
          if (styleConfig.fill.ftMarkerType === 0) {
            sideStyle.symbol.material.baseColorFactor = GeoPolygon.normalizeColor(
              styleConfig.fill[styleConfig.fill.ftMarkerType].colorFilter.filterArr[marker].color
            );
          } else {
            sideStyle.symbol.material.baseColorTexture = this.setResUrl(
              styleConfig.fill[styleConfig.fill.ftMarkerType].uvFilter.filterArr[marker].sideUrl
            );
          }
          styleArr.push(sideStyle);
        }
      });
    }
    return styleArr;
  }

  setBuildingStyleByOpts(opt) {
    const styleArr = [];
    const styleConfig = opt[this.optionsField[opt.renderType]];

    // 单一填充效果
    if (!styleConfig.fill[styleConfig.fill.ftMarkerType].fillByKey) {
      // 判断是否拉伸
      const isExt = styleConfig.heightKey !== null;
      // 设置顶部样式
      const topStyle = Tools.copy(this.getStyleByType.topPolygon());
      topStyle.filter = true;
      topStyle.renderPlugin.dataConfig.altitudeScale = isExt ? styleConfig.heightVal : 0;
      topStyle.renderPlugin.dataConfig.altitudeProperty = isExt ? styleConfig.heightKey : null;
      topStyle.renderPlugin.dataConfig.minHeightProperty = null;
      topStyle.symbol.polygonOpacity = styleConfig.fill[styleConfig.fill.ftMarkerType].opacity;

      if (styleConfig.fill.ftMarkerType === 0) {
        const defaultFilterKey =
          styleConfig.fill[styleConfig.fill.ftMarkerType].colorFilter.fieldType === 'number'
            ? 0
            : 'other';
        topStyle.symbol.material.baseColorFactor = GeoPolygon.normalizeColor(
          styleConfig.fill[styleConfig.fill.ftMarkerType].colorFilter.filterArr[defaultFilterKey]
            .color
        );
      } else {
        const defaultFilterKey =
          styleConfig.fill[styleConfig.fill.ftMarkerType].uvFilter.fieldType === 'number'
            ? 0
            : 'other';
        topStyle.symbol.material.baseColorTexture = this.setResUrl(
          styleConfig.fill[styleConfig.fill.ftMarkerType].uvFilter.filterArr[defaultFilterKey]
            .topUrl
        );
      }
      styleArr.push(topStyle);
      // 如果有拉伸，设置侧面样式
      if (isExt) {
        const sideStyle = Tools.copy(this.getStyleByType.sidePolygon());
        sideStyle.filter = true;
        sideStyle.renderPlugin.dataConfig.altitudeScale = isExt ? styleConfig.heightVal : 0;
        sideStyle.renderPlugin.dataConfig.altitudeProperty = isExt ? styleConfig.heightKey : null;
        sideStyle.renderPlugin.dataConfig.minHeightProperty = null;
        sideStyle.symbol.polygonOpacity = styleConfig.fill[styleConfig.fill.ftMarkerType].opacity;
        if (styleConfig.fill.ftMarkerType === 0) {
          const defaultFilterKey =
            styleConfig.fill[styleConfig.fill.ftMarkerType].colorFilter.fieldType === 'number'
              ? 0
              : 'other';
          sideStyle.symbol.material.baseColorFactor = GeoPolygon.normalizeColor(
            styleConfig.fill[styleConfig.fill.ftMarkerType].colorFilter.filterArr[defaultFilterKey]
              .color
          );
        } else {
          const defaultFilterKey =
            styleConfig.fill[styleConfig.fill.ftMarkerType].uvFilter.fieldType === 'number'
              ? 0
              : 'other';
          sideStyle.symbol.material.baseColorTexture = this.setResUrl(
            styleConfig.fill[styleConfig.fill.ftMarkerType].uvFilter.filterArr[defaultFilterKey]
              .sideUrl
          );
          sideStyle.symbol.material.uvOffset =
            styleConfig.fill[styleConfig.fill.ftMarkerType].UVOffset;
        }
        styleArr.push(sideStyle);
      }
      // 根据条件渲染
    } else {
      const fillArrOpts = styleConfig.fill.ftMarkerType === 0 ? 'colorFilter' : 'uvFilter';
      const fillArrfilter = styleConfig.fill[styleConfig.fill.ftMarkerType][fillArrOpts];
      const fillArr = fillArrfilter.filterArr;
      const areas = Object.keys(fillArr);
      // eslint-disable-next-line sonarjs/no-identical-functions
      areas.forEach((marker, index) => {
        // 判断是否拉伸
        const isExt = styleConfig.heightKey !== null;
        // 设置顶部样式
        const topStyle = Tools.copy(this.getStyleByType.topPolygon());
        topStyle.filter = GeoPolygon.getFilter(
          areas,
          styleConfig.fill[styleConfig.fill.ftMarkerType].fillByKey,
          marker,
          areas[index + 1],
          fillArrfilter.fieldType
        );
        topStyle.renderPlugin.dataConfig.altitudeScale = isExt ? styleConfig.heightVal : 0;
        topStyle.renderPlugin.dataConfig.altitudeProperty = isExt ? styleConfig.heightKey : null;
        topStyle.renderPlugin.dataConfig.minHeightProperty = null;
        topStyle.symbol.polygonOpacity = styleConfig.fill[styleConfig.fill.ftMarkerType].opacity;
        if (styleConfig.fill.ftMarkerType === 0) {
          topStyle.symbol.material.baseColorFactor = GeoPolygon.normalizeColor(
            styleConfig.fill[styleConfig.fill.ftMarkerType].colorFilter.filterArr[marker].color
          );
        } else {
          topStyle.symbol.material.baseColorTexture = this.setResUrl(
            styleConfig.fill[styleConfig.fill.ftMarkerType].uvFilter.filterArr[marker].topUrl
          );
        }
        styleArr.push(topStyle);
        // 如果有拉伸，设置侧面样式
        if (isExt) {
          const sideStyle = Tools.copy(this.getStyleByType.sidePolygon());
          sideStyle.filter = GeoPolygon.getFilter(
            areas,
            styleConfig.fill[styleConfig.fill.ftMarkerType].fillByKey,
            marker,
            areas[index + 1],
            fillArrfilter.fieldType
          );
          sideStyle.renderPlugin.dataConfig.altitudeScale = isExt ? styleConfig.heightVal : 0;
          sideStyle.renderPlugin.dataConfig.altitudeProperty = isExt ? styleConfig.heightKey : null;
          sideStyle.renderPlugin.dataConfig.minHeightProperty = null;
          sideStyle.symbol.polygonOpacity = styleConfig.fill[styleConfig.fill.ftMarkerType].opacity;
          if (styleConfig.fill.ftMarkerType === 0) {
            sideStyle.symbol.material.baseColorFactor = GeoPolygon.normalizeColor(
              styleConfig.fill[styleConfig.fill.ftMarkerType].colorFilter.filterArr[marker].color
            );
          } else {
            sideStyle.symbol.material.baseColorTexture = this.setResUrl(
              styleConfig.fill[styleConfig.fill.ftMarkerType].uvFilter.filterArr[marker].sideUrl
            );
          }
          styleArr.push(sideStyle);
        }
      });
    }
    return styleArr;
  }

  static getFilter(areas, fillByKey, marker, nextMarker, fieldType) {
    const filter = ['all'];

    if (fieldType === 'number') {
      if (nextMarker) {
        filter.push(['>=', `${fillByKey}`, parseFloat(marker, 10)]);
        filter.push(['<', `${fillByKey}`, parseFloat(nextMarker, 10)]);
      } else {
        filter.push(['>', `${fillByKey}`, parseFloat(marker, 10)]);
      }
    } else if (fieldType !== 'number' && marker !== 'other') {
      filter.push(['==', `${fillByKey}`, parseInt(marker, 10)]);
    } else {
      const configedFieldArr = areas.filter((item) => {
        return item !== 'other';
      });

      filter.push(['!in', `${fillByKey}`, ...configedFieldArr]);
    }

    return filter;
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

  // 效果设置
  switchRenderType(value) {
    this.renderType = value.rightSideOptions.renderType;
    this.curOptions = value.rightSideOptions;
    const styleMap = this.handleOptionStyle(value.rightSideOptions);
    console.log(styleMap);
    this.styleMap = styleMap;
    // const style = [...styleMap.values()];
    if (styleMap) this.layer.setStyle({ style: Tools.copy(styleMap) });
  }

  // 设置高度倍数
  setHeight(val) {
    this.styleMap.forEach((style, index) => {
      if (style.renderPlugin.type === 'lit') {
        this.layer.updateDataConfig(index, {
          altitudeScale: val
        });
      }
    });
  }

  // 设置高度字段
  setHeightProperty(val) {
    this.styleMap.forEach((style, index) => {
      if (style.renderPlugin.type === 'lit') {
        this.layer.updateDataConfig(index, {
          altitudeProperty: val
        });
      }
    });
  }

  setRightSideOptions(val) {
    this.curOptions = val;
    const styleMap = this.handleOptionStyle(val);
    this.styleMap = styleMap;
    console.log(styleMap);
    // const style = [...styleMap.values()];
    if (styleMap) this.layer.setStyle({ style: Tools.copy(styleMap) });
  }

  // 贴图类型
  setSideUVtype(val) {
    this.styleMap.forEach((style, index) => {
      if (style.renderPlugin.type === 'lit' && style.renderPlugin.dataConfig.side) {
        this.layer.updateDataConfig(index, {
          sideVerticalUVMode: val === '拉伸' ? 1 : 0
        });
      }
    });
  }

  // 贴图倍数
  setUVHeight(val) {
    this.styleMap.forEach((style, index) => {
      if (style.renderPlugin.type === 'lit' && style.renderPlugin.dataConfig.side) {
        this.layer.updateSymbol(index, {
          material: {
            uvScale: [val, val]
          }
        });
      }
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
  setOpacity(val) {
    this.styleMap.forEach((style, index) => {
      if (style.renderPlugin.type === 'lit') {
        this.layer.updateSymbol(index, {
          polygonOpacity: val
        });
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

  // 设置 泛光
  setBloom(styleType, isBloom) {
    const target = styleType !== 'outline' ? this.styleMap.get(styleType) : undefined;
    if (target) {
      target.symbol.bloom = isBloom;
      const index = this.getIndexByKey(styleType);
      this._layer.updateSymbol(index, { bloom: isBloom });
    }
  }

  // 设置单一建筑顶面贴图
  setTopUrl(val) {
    this.styleMap.forEach((style, index) => {
      if (style.renderPlugin.type === 'lit' && style.renderPlugin.dataConfig.top) {
        this.layer.updateSymbol(index, {
          material: {
            baseColorTexture: this.setResUrl(val)
          }
        });
      }
    });
  }

  // 设置单一建筑侧面贴图
  setSideUrl(val) {
    this.styleMap.forEach((style, index) => {
      if (style.renderPlugin.type === 'lit' && style.renderPlugin.dataConfig.side) {
        this.layer.updateSymbol(index, {
          material: {
            baseColorTexture: this.setResUrl(val)
          }
        });
      }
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

  toggle(isBool) {
    console.log(isBool, this);
    // this.layer[isBool ? 'show' : 'hide']();
  }

  destroy() {
    this.layer.remove();
  }
}
