import { SceneGraphWalker } from '../../../utils/sceneWalker';
import { Object3D } from 'three';
import { defineEnginePlugin, Engine } from '../../engine';
import { ownAction } from '../../disposable';
import { defineService } from '../../service';

const TAGS_KEY = '__tags__';

export const tagSystemPlugin = defineEnginePlugin(() => {
  return {
    name: 'tags',
    install(engine) {
      // 初始化标签缓存：Map<tag, Set<objects>>，用于反向索引加速find
      const userData = engine.userData;
      userData.tagCache = new Map<string, Set<Object3D>>();
      Tags.buildCache(engine.root, engine); // 构建初始缓存

      // 监听entity进入事件，注册清理函数
      engine.onEntityInitedSignal.add((entity) => {
        ownAction(entity, () => Tags.removeAll(entity));
      });
    },

    uninstall(engine) {
      // 清理缓存
      const userData = engine.userData;
      if (userData.tagCache) {
        userData.tagCache.clear();
        delete userData.tagCache;
      }

      // 清理所有对象的标签数据
      engine.root.traverse((obj) => {
        if (!obj.userData) return;
        if (obj.userData[TAGS_KEY]) {
          obj.userData[TAGS_KEY] = undefined;
        }
      });
    }
  };
});

/**
 *
 */
export class Tags {
  // ========================================================================================
  // 基础操作 - 标签的增删查
  // ========================================================================================

  /**
   * 给对象添加标签
   */
  static add(obj: Object3D, tag: string) {
    this._getTags(obj).add(tag);
    const engine = Engine.current;

    if (!engine) return;

    const cache = this._getCache(engine);
    if (!cache) return;

    this._addToCache(cache, obj, tag);
  }

  /**
   * 从对象移除标签
   */
  static remove(obj: Object3D, tag: string) {
    this._getTags(obj).delete(tag);
    const engine = Engine.current;

    if (!engine) return;

    const cache = this._getCache(engine);
    if (!cache) return;

    this._removeFromCache(cache, obj, tag);
  }

  /**
   * 从对象移除所有标签
   */
  static removeAll(obj: Object3D) {
    const tags = this._getTags(obj);
    const engine = Engine.current;

    if (engine) {
      const cache = this._getCache(engine);
      if (cache) {
        tags.forEach((tag) => {
          this._removeFromCache(cache, obj, tag);
        });
      }
    }

    tags.clear();
  }

  /**
   * 检查对象是否有指定标签
   */
  static has(obj: Object3D, tag: string) {
    return this._getTags(obj).has(tag);
  }

  // ========================================================================================
  // 查询操作 - 基于缓存的快速查找
  // ========================================================================================

  /**
   * 查找第一个具有指定标签的对象
   */
  static find(tag: string) {
    if (!Engine.current) {
      console.warn('Please install engine first');
      return null;
    }

    const engine = Engine.current;
    const set = this._getCachedObjects(tag, engine);

    // 从缓存set取第一个对象，或null
    return set && set.size > 0 ? Array.from(set)[0] : null;
  }

  /**
   * 查找所有具有指定标签的对象
   */
  static findAll(tag: string): Object3D[] {
    if (!Engine.current) {
      console.warn('Please install engine first');
      return [];
    }
    const engine = Engine.current;
    const set = this._getCachedObjects(tag, engine);
    // 从缓存set返回数组，或空数组
    return set ? Array.from(set) : [];
  }

  /**
   * 在指定根节点下查找第一个具有指定标签的对象
   */
  static treeFind(root: Object3D, tag: string) {
    return this._find(tag, { first: true, root }) as Object3D | null;
  }

  /**
   * 在指定根节点下查找所有具有指定标签的对象
   */
  static treeFindAll(root: Object3D, tag: string) {
    return this._find(tag, { first: false, root }) as Object3D[];
  }

  // ========================================================================================
  // 缓存操作 - 缓存管理相关方法
  // ========================================================================================

  /**
   * 重建整个缓存，从场景遍历所有对象和标签
   */
  public static buildCache(root: Object3D, engine: Engine) {
    const cache = this._getCache(engine);

    if (!cache) return;
    cache.clear();

    SceneGraphWalker.traversePreOrder(root, (obj) => {
      const tags = obj.userData[TAGS_KEY] as Set<string> | undefined;
      if (!tags || tags.size === 0) return;

      tags.forEach((tag) => {
        this._addToCache(cache, obj, tag);
      });
    });
  }

  // ========================================================================================
  // 私有辅助方法 - 内部实现细节
  // ========================================================================================

  private static _getTags(obj: Object3D) {
    obj.userData ??= {};
    obj.userData[TAGS_KEY] ??= new Set<string>();
    return obj.userData[TAGS_KEY] as Set<string>;
  }

  private static _getCache(engine: Engine): Map<string, Set<Object3D>> | null {
    const userData = engine.userData;
    return userData.tagCache || null;
  }

  private static _ensureSet(cache: Map<string, Set<Object3D>>, tag: string): Set<Object3D> {
    let set = cache.get(tag);
    if (!set) {
      set = new Set<Object3D>();
      cache.set(tag, set);
    }
    return set;
  }

  private static _addToCache(cache: Map<string, Set<Object3D>>, obj: Object3D, tag: string) {
    const set = this._ensureSet(cache, tag);
    set.add(obj);
  }

  private static _removeFromCache(cache: Map<string, Set<Object3D>>, obj: Object3D, tag: string) {
    const set = cache.get(tag);
    if (set) {
      set.delete(obj);
      if (set.size === 0) {
        cache.delete(tag);
      }
    }
  }

  private static _getCachedObjects(tag: string, engine: Engine): Set<Object3D> | null {
    if (!engine) return null;

    const cache = this._getCache(engine);
    return cache && cache.has(tag) ? cache.get(tag)! : null;
  }

  private static _find(tag: string, { first: findFirst = true, root }: FindOptions) {
    let results: Object3D[] = [];
    SceneGraphWalker.traversePreOrder(root, (entity) => {
      if (Tags.has(entity, tag)) {
        results.push(entity);
        return !findFirst; // true继续遍历, false停止遍历
      }
    });

    if (findFirst) {
      return results.length > 0 ? results[0] : null;
    }
    return results;
  }
}

type FindOptions = { first: boolean; root: Object3D };

// 统一api
export const useTags = defineService('Tags', (engine) => {
  return Tags;
});
