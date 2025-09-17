import { clear, createStore, del, get, set } from 'idb-keyval';

const TTL = 1000 * 60 * 60 * 24 * 7; // 缓存有效期

export function createIdbCache(name: string = 'default', version: number = 1) {
  let cacheStore = createStore(`_cache_${name}`, `_cache_store_${name}_${version}`);
  return {
    async get(url) {
      let res = await get(url, cacheStore);

      // 无缓存
      if (!res) return null;

      // 缓存失效, 清理资源
      if (res.expireTime < Date.now()) {
        del(url, cacheStore);
        return null;
      }

      // 缓存命中
      return res.data;
    },

    set(url, data) {
      return set(url, { data, expireTime: Date.now() + TTL }, cacheStore);
    },

    del(key) {
      return del(key, cacheStore);
    },

    clear() {
      return clear(cacheStore);
    },

    store: cacheStore
  };
}
