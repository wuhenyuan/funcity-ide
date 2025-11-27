/*
 * @Author: hebaodan 2936408361@qq.com
 * @Date: 2025-10-29 17:19:57
 * @LastEditors: hebaodan 2936408361@qq.com
 * @LastEditTime: 2025-11-11 14:54:10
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
  layers: MapConfig;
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
    const formatlayers = this.formatLayer(this.layers);
    formatlayers.forEach((lyr: any) => {
      this.addEntityByCfg(lyr);
    });
    return formatlayers;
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
    let added = null;
    if (this.layers.find((v: any) => v.dataType === 'system')) {
      const mergedobj = deepMerge(this.layers, layers);
      this.layers = mergedobj.merged;
      added = mergedobj.added;
    } else {
      this.layers.push(layers);
      added = layers;
    }

    console.log(added);

    const formatlayers = this.addEntities(this.layers);
    return this.extractLayersFromSource(added, formatlayers, []);
  }

  addLayer(layer: any) {
    const mergedobj = deepMerge(this.layers, [{ name: '我的数据', layers: [layer] }]);
    this.layers = mergedobj.merged;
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
      entity.parent.remove(entity);
      // }
    }
    this.layers = this.deleteLayerById(this.layers, layer.id);
  }
  deleteLayerById(json: any, targetId: any): any {
    // ===== 1. 处理数组 =====
    if (Array.isArray(json)) {
      return json
        .map((item) => {
          // ---- A. item 是字符串（可能是 JSON）----
          if (typeof item === 'string') {
            try {
              const parsed = JSON.parse(item);

              // 若解析成功且为对象
              if (parsed && typeof parsed === 'object') {
                // 1) 有 id 且命中 → 删除
                if (parsed.id === targetId) {
                  return null;
                }

                // 2) 有 id 但不命中 → 保留原字符串，不递归
                if ('id' in parsed) {
                  return item;
                }

                // 3) 无 id → 保留原字符串，不递归
                return item;
              }

              // 非对象 → 保留原字符串
              return item;
            } catch (err) {
              // JSON.parse 失败 → 保留原字符串
              return item;
            }
          }

          // ---- B. item 是对象 ----
          if (item && typeof item === 'object') {
            // 1) 有 id 且命中 → 删除
            if ('id' in item && item.id === targetId) {
              return null;
            }

            // 2) 继续递归处理对象
            return this.deleteLayerById(item, targetId);
          }

          // ---- C. 其他基本类型 → 保留 ----
          return item;
        })
        .filter((item) => item !== null); // 删除 null 项
    }

    // ===== 2. 处理对象（递归所有字段） =====
    if (json && typeof json === 'object') {
      const newObj: any = {};
      for (const key in json) {
        if (!Object.prototype.hasOwnProperty.call(json, key)) continue;
        newObj[key] = this.deleteLayerById(json[key], targetId);
      }
      return newObj;
    }

    // ===== 3. 基本类型直接返回 =====
    return json;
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

  extractLayersFromSource(json: any, allLayers: any[], result: any[] = []) {
    if (Array.isArray(json)) {
      json.forEach((item) => {
        // ---- 字符串 JSON ----
        if (typeof item === 'string') {
          try {
            const parsed = JSON.parse(item);
            if (parsed && typeof parsed === 'object' && 'id' in parsed) {
              const layer = allLayers.find((l) => l.id === parsed.id);
              if (layer && !result.some((r) => r.id === layer.id)) {
                result.push(layer);
              }
            }
          } catch {
            // ignore
          }
          return;
        }

        // ---- 对象 ----
        if (item && typeof item === 'object') {
          if ('id' in item) {
            const layer = allLayers.find((l) => l.id === item.id);
            if (layer && !result.some((r) => r.id === layer.id)) {
              result.push(layer);
            }
          }

          this.extractLayersFromSource(item, allLayers, result);
          return;
        }

        // 基本类型忽略
      });
      return result;
    }

    // 对象，递归扫描全部 key
    if (json && typeof json === 'object') {
      for (const key in json) {
        this.extractLayersFromSource(json[key], allLayers, result);
      }
    }

    return result;
  }
}
