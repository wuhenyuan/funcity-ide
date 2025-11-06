import { defineService, Service } from '../../core/service';
import { Signal } from '../../core/signal';
import { classDB } from '../../core/classDB';
import { getClassnameByType } from '../../utils/index';
import * as entitys from '../entitys/index';
// 临时
import { AmbientLight } from 'three';

export class LayerHandleService extends Service {
  layers: any;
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

  onInit(engine) {
    // 临时新增环境光
    // const ambientLight = new AmbientLight(0xffffff);
    // engine.root.add(ambientLight);

    const layers = this.formatLayer(this.layers);
    layers.forEach((lyr: any) => {
      const classtype = getClassnameByType(lyr.layerType, lyr.subType);
      const curClass = classDB.get(classtype);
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

  formatLayer(layers: any[]): any[] {
    return layers.flatMap((group: any) => {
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
