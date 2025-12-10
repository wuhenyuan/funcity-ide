/*
 * @Author: hebaodan 2936408361@qq.com
 * @Date: 2025-10-29 17:19:57
 * @LastEditors: hebaodan 2936408361@qq.com
 * @LastEditTime: 2025-12-10 11:14:54
 * @FilePath: \funcity-ide\src\v3\common\service\layerHandleService.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { defineService, Service } from '../../core/service';
import { Signal } from '../../core/signal';
import { classDB } from '../../core/classDB';
import { getClassnameByType, deepMerge } from '../../utils/index';
import * as entitys from '../entitys/index';

import type { MapConfig, MapGroup } from '../type/mapConfig.d';
import { useEngine, type Engine } from '../../core/engine';
import { useEarth } from '../../core/plugins/earthViewPlugin';
export class LayerHandleService extends Service {
  layers: any;
  styleList: any;
  constructor(layers?: any, styleList?: any) {
    super();
    console.log(entitys);
    console.log(layers);

    this.layers = layers;

    this.styleList = styleList;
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

  onInit() {
    this.addEntities();
  }

  addEntities() {
    const layersobj = new Map();
    this.formatLayer(this.layers).forEach((lyr: any) => {
      if (lyr.rightSideOptions) {
        layersobj.set(lyr.id, lyr);
        this.addEntityByCfg(lyr);
      }
    });
    this.layers = layersobj;
  }

  addEntityByCfg(cfg: any) {
    const engine = useEngine();
    if (!cfg.rightSideOptions) return;
    // 已经存在的图层不再添加
    if (engine.getEntityById(cfg.id)) return;
    const classType = getClassnameByType(cfg.layerType, cfg.subType);
    const curClass = classDB.get(classType);

    if (!curClass) {
      console.error(`[LayerLoader] 找不到图层类：${classType}`);
    } else {
      try {
        const layerInstance = new curClass();
        layerInstance._setInitData(cfg);
        layerInstance.userData.id = cfg.id;
        if (cfg.layerType === 'earthLayer') {
          useEarth().add(layerInstance);
        } else {
          engine.root.add(layerInstance);
        }
      } catch (err) {
        console.error(`[LayerLoader] 创建图层实例失败：${classType}`, err);
      }
    }
  }

  addLayers(layers: any) {
    const inputlayers = this.formatLayer([layers]);
    inputlayers.forEach((lyr: any) => {
      if (!this.layers.has(lyr.id) && lyr.rightSideOptions) {
        this.layers.set(lyr.id, lyr);
        this.addEntityByCfg(lyr);
      }
    });
    return this.replaceLayersByMap(layers, this.layers);
  }

  replaceLayersByMap(tree: any, layerMap: Map<number | string, any>) {
    // 数组情况 → 遍历每项
    if (Array.isArray(tree)) {
      return tree.map((item) => this.replaceLayersByMap(item, layerMap));
    }

    // 对象情况
    if (tree && typeof tree === 'object') {
      // 如果节点有 id 且 map 中存在对应 layer → 整个节点替换
      if ('id' in tree && layerMap.has(tree.id)) {
        return layerMap.get(tree.id); // 替换
      }

      // 否则递归处理内部字段
      const newObj: any = {};
      for (const key in tree) {
        if (!Object.prototype.hasOwnProperty.call(tree, key)) continue;
        newObj[key] = this.replaceLayersByMap(tree[key], layerMap);
      }
      return newObj;
    }

    // 基础类型直接返回
    return tree;
  }

  addLayer(layer: any) {
    this.layers.set(layer.id, layer);
    this.addEntityByCfg(layer);
  }

  removeLayers(layers: any) {
    if (layers.layers) {
      layers.layers.forEach((layer: any) => {
        this.remove(layer);
      });
    } else {
      this.remove(layers);
    }
  }

  remove(layer: any) {

    const engine = useEngine();
    const entity = engine.getEntityById(layer.id);

    if (entity) {
      // if(layer.layerType === 'earthLayer') {
      //   useEarth().remove(entity);
      // }else{
      // 调用 dispose() 方法，这会触发组件的 onDispose() 并清理所有资源

      entity.dispose();
      // }
    } else {
      console.warn('LayerHandleService.remove: 未找到实体，ID:', layer.id);
    }
    this.layers.delete(layer.id);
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
            .filter((lyr: any) => lyr?.url != null) // 过滤掉 minioUrl 为 null 的
            .map((lyr: any) => {
              let rightSideOptions = this.parseMaybeJSON(lyr?.rightSideOptions);
              let enable = lyr.enable;
              if (this.styleList) {
                const curstyle = this.styleList.filter((st: any) => {
                  return st.type === lyr.featureType;
                })[0];
                enable = !!curstyle;
                if (curstyle && !rightSideOptions) {
                  rightSideOptions = curstyle.rightSideOptions;
                }
              }
              return {
                ...lyr,
                enable: enable,
                rightSideOptions: rightSideOptions
              };
            });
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
