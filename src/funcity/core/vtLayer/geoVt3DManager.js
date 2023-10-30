/* eslint-disable no-useless-constructor */
/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-10-27 17:30:04
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2023-10-30 14:35:06
 * @FilePath: \funcity-ide\src\funcity\core\vtLayer\geoVt3DManager.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { MaptalksMvtTypes } from '../../config';
import Tools from '../../utils/Tools';
import VtLayer3DManager from './VtLayer3DManager';

class GeoVt3DManager extends VtLayer3DManager {
  constructor(vtLayer) {
    super(vtLayer);
  }

  trans23D(name, type) {
    const { geometry } = this.vt.getData().features[0];
    const mvtType =
      geometry.type === 'MultiPolygon' || geometry.type === 'Polygon' ? 'Polygon' : 'LineString';
    const imitateName = mvtType === 'Polygon' ? '建筑' : '铁路';

    const { style } = this.vt.getStyle();
    for (let i = style.length - 1; i >= 0; i -= 1) {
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
    // 生成新类型的数据
    let newStyle = null;
    if (type === 3) {
      newStyle = Tools.generateDefault3DStyle(imitateName);
    } else {
      newStyle = Tools.generateInitStyle([['', mvtType]]);
    }
    if (Array.isArray(newStyle)) {
      newStyle.forEach((v) => {
        // eslint-disable-next-line no-param-reassign
        v.filter = true;
      });
      style.push(...newStyle);
    } else {
      newStyle.filter = true;
      style.push(newStyle);
    }
    this.vt.setStyle({ style });
  }

  getStyleByName() {
    const { style } = this.vt.getStyle();
    const rs = [];
    style.forEach((v, i) => {
      rs.push({ layer: v, index: i });
    });
    return rs;
  }

  getStyleByNameAndType(name, type) {
    // const [key] = MaptalksMvtTypes[name];
    const { style } = this.vt.getStyle();
    const rs = [];
    style.forEach((v, i) => {
      if (
        (type === 'top' && v.renderPlugin.dataConfig.top) ||
        (type === 'side' && v.renderPlugin.dataConfig.side) ||
        (type === 'all' && v.renderPlugin.dataConfig.top && v.renderPlugin.dataConfig.side)
      ) {
        rs.push({ layer: v, index: i });
      }
    });
    return rs;
  }

  getMvtType() {
    const { geometry } = this.vt.getData().features[0];
    const mvtType =
      geometry.type === 'MultiPolygon' || geometry.type === 'Polygon' ? 'Polygon' : 'LineString';
    const imitateName = mvtType === 'Polygon' ? '建筑' : '铁路';
    return MaptalksMvtTypes[imitateName];
  }

  addSurface(name, isAdd) {
    const styles = this.getStyleByName(name);
    if (styles.length === 0) return;
    // 删除name的style
    const eleStyle = JSON.parse(JSON.stringify(styles[0].layer));
    const style = [];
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
}

export default GeoVt3DManager;
