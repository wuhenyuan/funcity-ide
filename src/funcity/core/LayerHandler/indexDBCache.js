const indexDB = window.indexedDB || window.webkitIndexedDB || window.mozIndexedDB;

class IndexDBCache {
  constructor(callback, dbversion) {
    this.db = null;
    this.transaction = null;
    this.request = null;
    this.cacheTableName = 'modalcache';
    this.dbversion = dbversion || 1;
    this.initDB(callback);
  }

  initDB(callback) {
    this.request = indexDB.open(`cacheData_${this.dbversion}`, this.dbversion);
    this.request.onsuccess = () => {
      this.db = this.request.result;
      console.log('success db');
      if (typeof callback === 'function') callback();
    };
    this.request.onerror = () => {
      console.log('indexdb初始化失败');
      if (typeof callback === 'function') callback();
    };
    this.request.onupgradeneeded = () => {
      console.log('upgradeneeded');
      const db = this.request.result;
      // console.log('dfsdfs');
      const store = db.createObjectStore(this.cacheTableName, { keyPath: 'id' });
      store.createIndex('INDEX_ID', 'id', { unique: true });
    };
  }

  loadNetSource(url) {
    return new Promise((resolve, reject) => {
      fetch(url).then((res) => {
        if (res.status === 200) {
          res.blob().then((blob) => {
            const transaction = this.db.transaction(this.cacheTableName, 'readwrite');
            const store = transaction.objectStore(this.cacheTableName);
            const storeReq = store.add({ id: url, blob });
            storeReq.onerror = () => {
              console.log('缓存失败');
              reject(url);
            };
            storeReq.onsuccess = () => {
              console.log(`创建${url}缓存成功`);
              resolve(blob);
            };
          });
        } else {
          console.log('未找到缓存资源');
          reject(url);
        }
      });
    });
  }

  cacheData(url) {
    // 返回一个新的 Promise 对象，用于处理异步操作
    return new Promise((resolve) => {
      // 开启一个针对缓存表的读写事务
      const transaction = this.db.transaction(this.cacheTableName, 'readwrite');
      // 获取事务中对应的对象存储（ObjectStore）
      const store = transaction.objectStore(this.cacheTableName);
      // 从对象存储中获取与 URL 对应的缓存数据
      const response = store.get(url);

      // 当数据成功获取时执行
      response.onsuccess = () => {
        // 如果缓存中不存在该 URL 的数据
        if (!response.result) {
          // 通过网络加载资源
          this.loadNetSource(url)
            .then((blob) => {
              // 将加载的资源转换为一个新的 URL 对象并返回
              const newUrl = URL.createObjectURL(blob);
              resolve(newUrl);
            })
            .catch(() => {
              // 如果加载失败，直接返回原始 URL
              resolve(url);
            });
          return;
        }
        // 如果缓存中存在该 URL 的数据，将其转换为一个新的 URL 对象并返回
        const newUrl = URL.createObjectURL(response.result.blob);
        resolve(newUrl);
      };

      // 当数据获取失败时执行，直接返回原始 URL
      response.onerror = () => {
        resolve(url);
      };
    });
  }

  deleteModel(url) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(this.cacheTableName, 'readwrite');
      const store = transaction.objectStore(this.cacheTableName);
      const response = store.get(url);
      response.onsuccess = () => {
        console.log('删除成功');
        resolve('删除成功');
      };
      response.onerror = (event) => {
        console.log('删除失败');
        reject(event);
      };
    });
  }
}

export default IndexDBCache;
