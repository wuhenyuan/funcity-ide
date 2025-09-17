import axios, { AxiosInstance, ResponseType } from 'axios';
import { Signal } from '../signal';
import { createIdbCache } from './utils/indexDBCache2';
import { Resource } from './resource';

// 定义资源类的类型约束
interface ResourceConstructor<T = any> {
  new (dataPromise: Promise<any>, sourceUrl: string): Resource<T>;
}

class ResourceLoader {
  _resources = new Map<string, Resource<any>>();
  _indexCache: ReturnType<typeof createIdbCache>;
  axios: AxiosInstance;

  onDownloadProgress = new Signal();

  constructor() {
    this.axios = axios.create();

    this.axios.defaults.onDownloadProgress = (e) => {
      this._handleDownloadProgress(e);
    };

    this._indexCache = createIdbCache('resource');
  }

  load<T = any>(url: string, resourceCls: ResourceConstructor<T>, option?: any): Resource<T> {
    let resourceKey = `${url}__${resourceCls.name || JSON.stringify(resourceCls)}`;
    if (this._resources.has(resourceKey)) {
      return this._resources.get(resourceKey)!;
    }

    // @ts-ignore
    let data = this._fetchByCache(url, resourceCls.responseType);

    // @ts-ignore
    let resource = new resourceCls(data, url);
    this._resources.set(resourceKey, resource);
    return resource;
  }

  clearCache() {
    this._indexCache.clear();
  }

  /**
   * 当下载进度时触发
   */
  private _handleDownloadProgress(progressEvent: any) {
    this.onDownloadProgress.emit(progressEvent);
  }

  /**
   * 从网络或者缓存中获取数据
   */
  private async _fetchByCache(url: string, resourceType?: ResponseType) {
    let cache = await this._indexCache.get(url);
    if (cache) return cache;

    let response = await this.axios.get(url, { responseType: resourceType || 'arraybuffer' });
    this._indexCache.set(url, response.data);
    return response.data;
  }
}

export const resourceLoader = new ResourceLoader();
resourceLoader.axios.interceptors.request.use((config) => {
  // 预留
  return config;
});
