/* eslint-disable class-methods-use-this */
/* eslint-disable sonarjs/cognitive-complexity */
/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-10-18 11:01:14
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2023-10-30 14:31:24
 * @FilePath: \funcity-ide\src\class\LayerManager\VtLayerManager.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import Tools from '../../utils/Tools';
import { MaptalksMvtTypes } from '../../config';

class VtLayerBase {
  constructor(vtLayer) {
    this.vt = vtLayer;
  }

  getMvtType(name) {
    return MaptalksMvtTypes[name];
  }

  /**
   * @description 根据中文名称获取style
   * @returns [{layer: , index: }]
   */
  getStyleByName(name) {
    const [key] = this.getMvtType(name);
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
   * @description 根据name删除style
   * name: 建筑
   */
  removeStyleByName(name) {
    const [key] = this.getMvtType(name);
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
    const [key, mvtType] = this.getMvtType(name);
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
   * @description 高亮某元素
   */
  outLine(name) {
    const styles = this.getStyleByName(name);
    styles.forEach((style) => {
      this.vt.outlineBatch(style.index);
    });
  }

  /**
   * @description 取消所有高亮
   */
  cancelOutLine() {
    this.vt.cancelOutline();
  }
}

export default VtLayerBase;
