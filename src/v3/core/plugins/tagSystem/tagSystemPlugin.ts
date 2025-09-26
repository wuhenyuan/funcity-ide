import { SceneGraphWalker } from '@/v3/utils/sceneWalker';
import { watchSceneDirty } from '@/v3/utils/sceneUtils';
import { Object3D } from 'three';
import { defineEnginePlugin, Engine } from '../../engine';

const TAGS_KEY = '__tags__';

export const tagSystemPlugin = defineEnginePlugin(() => {
  return {
    install(engine) {
      // 初始化标签缓存：Map<tag, Set<objects>>，用于反向索引加速find
      const userData = engine.userData;
      userData.tagCache = new Map<string, Set<Object3D>>();
      userData.tagCacheDirty = false; // 缓存一致性标志
      Tags.buildCache(engine.root, engine); // 构建初始缓存

      // 监听场景变化（对象添加/移除），标记缓存dirty以lazy rebuild
      const dirtyHandler = () => {
        userData.tagCacheDirty = true;
      };
      const cancelWatch = watchSceneDirty(engine.root, dirtyHandler);
      userData.tagDirtyCancel = cancelWatch;
    },

    uninstall(engine) {
      // 清理监听器和缓存
      const userData = engine.userData;
      if (userData.tagDirtyCancel) {
        userData.tagDirtyCancel();
        delete userData.tagDirtyCancel;
      }

      if (userData.tagCache) {
        userData.tagCache.clear();
        delete userData.tagCache;
      }
      delete userData.tagCacheDirty;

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
  static add(obj: Object3D, tag: string) {
    this._getTags(obj).add(tag);
    const engine = Engine.current;

    if (!engine) return;

    const userData = engine.userData;
    const cache = userData.tagCache;
    if (!cache) return;

    let set = cache.get(tag);
    if (!set) {
      set = new Set<Object3D>();
      cache.set(tag, set);
    }
    set.add(obj);
  }

  /**
   *
   */
  static remove(obj: Object3D, tag: string) {
    this._getTags(obj).delete(tag);
    const engine = Engine.current;

    if (!engine) return;

    const userData = engine.userData;
    const cache = userData.tagCache;
    if (!cache) return;

    const set = cache.get(tag);
    if (!set) return;

    set.delete(obj);
    if (set.size === 0) {
      cache.delete(tag);
    }
  }

  /**
   *
   */
  static has(obj: Object3D, tag: string) {
    return this._getTags(obj).has(tag);
  }

  /**
   *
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
   *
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
   *
   */
  static treeFind(root: Object3D, tag: string) {
    return this._find(tag, { first: true, root }) as Object3D | null;
  }

  /**
   *
   */
  static treeFindAll(root: Object3D, tag: string) {
    return this._find(tag, { first: false, root }) as Object3D[];
  }

  /**
   * 从缓存中获取指定标签的对象集合，内部处理dirty rebuild
   */
  private static _getCachedObjects(tag: string, engine: Engine): Set<Object3D> | null {
    if (!engine) return null;

    const userData = engine.userData;
    let cache = userData.tagCache;
    const dirty = userData.tagCacheDirty;
    if (dirty) {
      // 如果缓存dirty（场景变化），重建缓存
      this.buildCache(engine.root, engine);
      userData.tagCacheDirty = false;
      cache = userData.tagCache;
    }
    return cache && cache.has(tag) ? cache.get(tag)! : null;
  }

  /**
   *
   */
  private static _getTags(obj: Object3D) {
    obj.userData ??= {};
    obj.userData[TAGS_KEY] ??= new Set<string>();
    return obj.userData[TAGS_KEY] as Set<string>;
  }

  /**
   *
   */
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

  /**
   * 重建整个缓存，从场景遍历所有对象和标签
   */
  public static buildCache(root: Object3D, engine: Engine) {
    const userData = engine.userData;
    const cache = userData.tagCache;

    if (!cache) return;
    cache.clear();

    SceneGraphWalker.traversePreOrder(root, (obj) => {
      const tags = obj.userData[TAGS_KEY] as Set<string> | undefined;
      if (!tags || tags.size === 0) return;

      tags.forEach((tag) => {
        let set = cache.get(tag);
        if (!set) {
          set = new Set<Object3D>();
          cache.set(tag, set);
        }
        set.add(obj);
      });
    });
  }
}

type FindOptions = { first: boolean; root: Object3D };
