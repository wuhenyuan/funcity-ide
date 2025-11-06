/*
 * @Author: hebaodan 2936408361@qq.com
 * @Date: 2025-10-29 17:19:57
 * @LastEditors: hebaodan 2936408361@qq.com
 * @LastEditTime: 2025-11-05 16:06:59
 * @FilePath: \funcity-ide\src\v3\common\service\layerHandleService.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { defineService, Service } from '../../core/service';
import { Signal } from '../../core/signal';
import { classDB } from '../../core/classDB';
import { getClassnameByType } from '../../utils/index';
import * as entitys from '../entitys/index';
// 临时
import { AmbientLight } from 'three';
import type { MapConfig, MapGroup } from '../type/mapConfig.d.ts'
import type { Engine } from '../../core/engine.ts';
const renderTypeToKey: Record<string, string> = {
  'TileLayer': 'tilelayer-wmts',
  'pointLayer': 'pointlayer-geojson',
};
export class LayerHandleService extends Service {
  layers: MapConfig;
  constructor(layers?: any) {
    super();
    console.log(entitys);

    this.layers = layers;
  }

  static _instance: LayerHandleService;
  static get instance() {
    if (!this._instance) {
      this._instance = new LayerHandleService();
    }
    return this._instance;
  }

  // static name = 'layerHandleService';
  static onLayerAddedSignal = new Signal();
  static onLayerRemovedSignal = new Signal();

  onInit(engine: Engine) {
    // 临时新增环境光
    // const ambientLight = new AmbientLight(0xffffff);
    // engine.root.add(ambientLight);

    const layers = this.formatLayer(this.layers);
    layers.forEach((lyr: any) => {
      const renderType = lyr.layerType
      const classtype = getClassnameByType(lyr.layerType, lyr.subType);
      const key = renderTypeToKey[renderType];
      const curClass = classDB.get(key);

      if (!curClass) {
        console.error(`[LayerLoader] 找不到图层类：${classtype}`);
      } else {
        try {
          const layerInstance = new curClass();
          layerInstance._setInitData(lyr);
          engine.root.add(layerInstance);
        } catch (err) {
          console.error(`[LayerLoader] 创建图层实例失败：${classtype}`, err);
        }
      }


    });
  }

  parseMaybeJSON(v: unknown): unknown {
    if (typeof v !== 'string') return v;
    try {
      return JSON.parse(v);
    } catch {
      return v;
    }
  }

  formatLayer(layers: MapConfig) {
    return layers.flatMap<MapGroup>((group) => {
      switch (group?.dataType) {
        case 'custom': {
          // layers 为字符串数组（或混合），逐个安全解析
          return (group.layers ?? []).map((v: any) => this.parseMaybeJSON(v));
        }
        case 'system': {
          // 二级结构：group.layers -> city -> city.layers
          return (group.layers ?? [])
            .flatMap((city: any) => city?.layers ?? [])
            .filter((lyr: any) => lyr?.minioUrl != null) // 过滤掉 minioUrl 为 null 的
            .map((lyr: any) => ({
              ...lyr,
              rightSideOptions: this.parseMaybeJSON(lyr?.rightSideOptions)
            }));
        }
        case 'base': {
          // 基础底图：规范化 rightSideOptions，并打上 tileType
          return (group.layers ?? []).map((bm: any) => ({
            ...bm,
            rightSideOptions: this.parseMaybeJSON(bm?.rightSideOptions)
          }));
        }

        default:
          return []; // 未知 dataType 直接忽略
      }
    });
  }
}
