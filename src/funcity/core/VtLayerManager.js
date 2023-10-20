/* eslint-disable sonarjs/cognitive-complexity */
/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-10-18 11:01:14
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2023-10-19 10:12:02
 * @FilePath: \funcity-ide\src\class\LayerManager\VtLayerManager.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import Tools from '../utils/Tools';
import { MaptalksMvtTypes } from '../config';

class VtLayerManager {
  constructor(vtLayer) {
    this.vt = vtLayer;
  }

  /**
   * @description 根据中文名称获取style
   * @returns [{layer: , index: }]
   */
  getStyleByName(name) {
    const [key] = MaptalksMvtTypes[name];
    const { style } = this.vt.getStyle();
    const rs = [];
    style.forEach((v, i) => {
      if (v.filter[1][2] === key) {
        rs.push({ layer: v, index: i });
      }
    });
    return rs;
  }

  /**
   * @description 三维渲染--根据name、面类型获取style
   * name: 建筑, type: top/side/'all'
   */
  getStyleByNameAndType(name, type) {
    const [key] = MaptalksMvtTypes[name];
    const { style } = this.vt.getStyle();
    const rs = [];
    style.forEach((v, i) => {
      if (v.filter[1][2] === key) {
        if (
          (type === 'top' && v.renderPlugin.dataConfig.top) ||
          (type === 'side' && v.renderPlugin.dataConfig.side) ||
          (type === 'all' && v.renderPlugin.dataConfig.top && v.renderPlugin.dataConfig.side)
        ) {
          rs.push({ layer: v, index: i });
          return;
        }
        rs.push({ layer: v, index: i });
      }
    });
    return rs;
  }

  /**
   * @description 根据name删除style
   * name: 建筑
   */
  removeStyleByName(name) {
    const [key] = MaptalksMvtTypes[name];
    const { style } = this.vt.getStyle();
    for (let i = style.length - 1; i >= 0; i -= 1) {
      if (style[i].filter[1][2] === key) {
        style.splice(i, 1);
      }
    }
    return style;
  }

  /**
   * @description 根据id将某个元素转成二三维渲染
   * type: 2/3
   */
  trans23D(name, type) {
    const [key, mvtType] = MaptalksMvtTypes[name];
    const { style } = this.vt.getStyle();
    for (let i = style.length - 1; i >= 0; i -= 1) {
      if (style[i].filter[1][2] === key) {
        // 验证是否是同一类型
        if (
          type === 2 &&
          (style[i].renderPlugin.type === 'fill' ||
            style[i].renderPlugin.type === 'line' ||
            style[i].renderPlugin.type === '')
        ) {
          return;
        }
        if (type === 3 && style[i].renderPlugin.type === 'lit') {
          return;
        }
        style.splice(i, 1);
      }
    }
    // 生成新类型的数据
    let newStyle = null;
    if (type === 3) {
      newStyle = Tools.generateDefault3DStyle(name);
    } else {
      newStyle = Tools.generateInitStyle([[key, mvtType]]);
    }
    if (Array.isArray(newStyle)) {
      style.push(...newStyle);
    } else {
      style.push(newStyle);
    }
    this.vt.setStyle({ style });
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
    const updateData = 'polygonOpacity' in data ? data : { material: data };
    // if ('noiseTexture' in data) {
    //   if(data.noiseTexture)
    //   updateData.material = { noiseTexture: '/noise.png' };
    // }
    this.vt.updateSymbol(styles[0].index, updateData);
  }
}

export default VtLayerManager;
