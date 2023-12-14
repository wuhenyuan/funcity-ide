/* eslint-disable no-param-reassign */
/* eslint-disable sonarjs/no-identical-functions */
/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-11-07 16:07:10
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2023-12-14 10:58:47
 * @FilePath: \funcity-ide\src\funcity\core\vtLayer\geoPointLayer.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { useStore } from 'vuex';
import { setMinioUrl } from '@/config';
import NormalLine from '../entity/line/NormalLine';
import RippleWallLine from '../entity/line/RippleWallLine';

const { maptalks } = window;

class GeoLineLayer {
  constructor(map, lyr) {
    this.map = map;
    // threelayer
    this.lyr = lyr;
    this.resource = {};
    this.store = useStore();
  }

  async initLayerByConfig(config, options = {}) {
    const { map } = this;
    this.configs = config;
    const { data, url } = config;
    // 获取数据
    let geojson = null;
    if (data) {
      geojson = data;
    } else {
      geojson = await fetch(setMinioUrl(url)).then((json) => json.json());
    }
    // 生成Line
    const LineStrings = maptalks.GeoJSON.toGeometry(geojson);
    this.curExtent = GeoLineLayer.computeLineExtent(LineStrings);
    if (!options.isinit) {
      map.fitExtent(this.curExtent);
    }

    this.createLine(LineStrings, config);
  }

  static computeLineExtent(lineStrings) {
    return lineStrings
      .map((v) => v.getExtent())
      .reduce((prev, cur) => {
        return prev.combine(cur);
      }, new maptalks.Extent());
  }

  fitExtent(layer) {
    if (!this.resource[layer.id]) return;
    this.map.fitExtent(this.resource[layer.id].extent);
  }

  createLine(LineStrings, config) {
    const { renderType } = config.rightSideOptions;
    let entity = null;
    if (renderType === '普通线') {
      entity = new NormalLine(this.lyr, {
        lineStrings: LineStrings,
        config
      });
    } else if (renderType === '3D围栏') {
      entity = new RippleWallLine(this.lyr, {
        lineStrings: LineStrings,
        config
      });
    }
    entity.extent = this.curExtent;
    this.resource[config.id] = entity;
  }

  changeRenderType(id, changeObj) {
    const entity = this.resource[id];
    if (!entity) return;
    this.remove(id);
    this.initLayerByConfig(changeObj, { isinit: true });
  }

  update(id, key, val) {
    if (key === 'renderType') {
      this.changeRenderType(id, val);
      return;
    }
    const curLayer = this.resource[id];
    curLayer.updateFtSymbol(key, val);
  }

  toggle(id, isBool) {
    this.resource[id].toggle(isBool);
  }

  remove(id) {
    this.resource[id].destroy();
    delete this.resource[id];
  }
}

export default GeoLineLayer;
