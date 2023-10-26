/* eslint-disable no-param-reassign */
/* eslint-disable prefer-destructuring */
/* eslint-disable no-restricted-syntax */
/* eslint-disable no-continue */
/* eslint-disable guard-for-in */
/* eslint-disable sonarjs/cognitive-complexity */
/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-10-18 11:01:14
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2023-10-26 15:40:50
 * @FilePath: \funcity-ide\src\class\LayerManager\VtLayerManager.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { MaptalksMvtTypes } from '../../config';
import VtLayerBase from './vtLayerBase';
import Tools from '../../utils/Tools';

function deepSearch(obj, targetKey) {
  for (const key in obj) {
    if (key === targetKey) {
      return obj[key];
    }
    if (typeof obj[key] === 'object') {
      const result = deepSearch(obj[key], targetKey);
      if (result !== undefined) {
        return result;
      }
    }
  }
  return undefined;
}

const colorKey = ['baseColorFactor'];
class VtLayer3DManager extends VtLayerBase {
  // eslint-disable-next-line no-useless-constructor
  constructor(vtLayer) {
    super(vtLayer);
  }

  fromMapToGui(name, refObject) {
    const styles = this.getStyleByName(name);
    const type = styles.length === 1 ? 'all' : 'top';
    this.mapToGui({
      name,
      type,
      refObject
    });
    refObject.texture = '顶面材质';
    refObject.dataType = MaptalksMvtTypes[name][1];
  }

  /**
   * @description 更新面板对象
   * { name: '', type: 'top/side/all', refObject }
   */
  mapToGui(opts) {
    const { name, type, refObject } = opts;
    const style = this.getStyleByNameAndType(name, type)[0].layer;
    const cloneRef = refObject;
    for (const key in cloneRef) {
      if (['active', 'texture'].includes(key)) continue;
      if (typeof cloneRef[key] !== 'object') continue;
      for (const deepKey in cloneRef[key]) {
        if (deepKey.indexOf('hsv_') > -1) {
          continue;
        }
        let val = deepSearch(style, deepKey);
        // 颜色[1,1,1,1] ---> '#fff'
        if (colorKey.includes(deepKey)) {
          val = Tools.rgbToHex(val);
        }
        cloneRef[key][deepKey] = val;
      }
    }
    // 单独处理hsv
    const hsv = deepSearch(style, 'hsv');
    cloneRef.baseColor.hsv_h = hsv[0];
    cloneRef.baseColor.hsv_s = hsv[1];
    cloneRef.baseColor.hsv_v = hsv[2];
    const dataConfig = deepSearch(style, 'dataConfig');
    cloneRef.renderSetting.isAddSurface = !(dataConfig.top && dataConfig.side);

    // 特殊处理lineOpacity和PolygonOpacity
    if (MaptalksMvtTypes[name][1] !== 'Polygon') {
      const opacity = deepSearch(style, 'lineOpacity');
      cloneRef.baseColor.polygonOpacity = opacity;
    }
  }

  /**
   * @description 三维渲染--根据name、面类型获取style
   * name: 建筑, type: top/side/all
   */
  getStyleByNameAndType(name, type) {
    const [key] = MaptalksMvtTypes[name];
    const { style } = this.vt.getStyle();
    const rs = [];
    style.forEach((v, i) => {
      if (
        v.filter[1][2] === key &&
        ((type === 'top' && v.renderPlugin.dataConfig.top) ||
          (type === 'side' && v.renderPlugin.dataConfig.side) ||
          (type === 'all' && v.renderPlugin.dataConfig.top && v.renderPlugin.dataConfig.side))
      ) {
        rs.push({ layer: v, index: i });
      }
    });
    return rs;
  }

  /**
   * @description 是否添加侧面
   * name: 建筑， isAdd: true/false
   */
  addSurface(name, isAdd) {
    const styles = this.getStyleByName(name);
    if (styles.length === 0) return;
    // 删除name的style
    const eleStyle = JSON.parse(JSON.stringify(styles[0].layer));
    const style = this.removeStyleByName(name);
    // 重新设置style
    if (isAdd) {
      eleStyle.renderPlugin.dataConfig.top = true;
      eleStyle.renderPlugin.dataConfig.side = false;
      style.push(eleStyle);
      const eleStyleClone = JSON.parse(JSON.stringify(eleStyle));
      eleStyleClone.renderPlugin.dataConfig.top = false;
      eleStyleClone.renderPlugin.dataConfig.side = true;
      style.push(eleStyleClone);
    } else {
      eleStyle.renderPlugin.dataConfig.top = true;
      eleStyle.renderPlugin.dataConfig.side = true;
      style.push(eleStyle);
    }
    this.vt.setStyle({ style });
  }

  /**
   * @description 更新数据高度面板
   * name: 建筑，data: {"altitudeProperty": "height"}
   */
  updateDataConfig(name, data) {
    const styles = this.getStyleByName(name);
    if (styles.length === 0) return;
    styles.forEach((style) => {
      this.vt.updateDataConfig(style.index, data);
    });
  }

  /**
   * @description 更新动画面板
   * name: 建筑，data: {"altitudeProperty": "height"}
   */
  updateSceneConfig(name, data) {
    const styles = this.getStyleByName(name);
    if (styles.length === 0) return;
    styles.forEach((style) => {
      this.vt.updateSceneConfig(style.index, data);
    });
  }

  /**
   * @description 更新后处理开关面板
   * name: 建筑，type: 'top'/'side'/'', data: {"altitudeProperty": "height"}
   */
  updatePostprocess(name, type, data) {
    const styles = this.getStyleByNameAndType(name, type);
    if (styles.length === 0) return;
    this.vt.updateSceneConfig(styles[0].index, data);
  }

  /**
   * @description 更新Symbol
   * name: 建筑，type: 'top'/'side'/'', data: {"altitudeProperty": "height"}
   */
  updateMaterial(name, type, data) {
    const styles = this.getStyleByNameAndType(name, type);
    if (styles.length === 0) return;
    const dataKey = Object.keys(data)[0];
    const updateData = ['polygonOpacity', 'ssr', 'bloom', 'lineWidth'].includes(dataKey)
      ? data
      : { material: data };
    // 颜色属性
    if ('baseColorFactor' in data) {
      data.baseColorFactor = [...Tools.hexToRgb(data.baseColorFactor), 1];
    }
    // 特殊处理属性：hsv
    const hsvIndex = ['hsv_h', 'hsv_s', 'hsv_v'].findIndex((item) => item === dataKey);
    if (hsvIndex > -1) {
      const hsv = styles[0].layer.symbol.material.hsv;
      hsv[hsvIndex] = data[dataKey];
      this.vt.updateSymbol(styles[0].index, { material: { hsv } });
      return;
    }
    // 特殊处理属性： lineOpacity和PolygonOpacity
    if (dataKey === 'polygonOpacity' && MaptalksMvtTypes[name][1] !== 'Polygon') {
      updateData.lineOpacity = data[dataKey];
    }
    // if ('noiseTexture' in data) {
    //   if(data.noiseTexture)
    //   updateData.material = { noiseTexture: '/noise.png' };
    // }
    this.vt.updateSymbol(styles[0].index, updateData);
  }
}

export default VtLayer3DManager;
