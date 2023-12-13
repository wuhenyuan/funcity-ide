/* eslint-disable no-param-reassign */
/* eslint-disable sonarjs/no-identical-functions */
/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-11-07 16:07:10
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2023-12-12 18:03:03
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
    if (!options.isinit) {
      map.setCenter(LineStrings[0].getCenter());
    }

    this.createLine(LineStrings, config);
  }

  fitExtent(layer) {
    if (!this.resource[layer.id]) return;
    const firstMesh = this.resource[layer.id].meshes[0];
    this.map.setCenter(firstMesh.getCenter());
    this.map.setZoom(12.5);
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
    this.resource[config.id] = entity;
  }

  // changeRenderType(id) {
  //   this.resource[id]
  // }

  update(id, key, val) {
    if (key === 'renderType') {
      this.changeRenderType(id);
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
