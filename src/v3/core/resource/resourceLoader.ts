import axios, { AxiosInstance, ResponseType } from 'axios';
import { Signal } from '../signal';
import { createIdbCache } from './utils/indexDBCache2';
import { Resource } from './resource';

// 定义资源类的类型约束
interface ResourceConstructor<T = any> {
  new (dataPromise: Promise<any>, sourceUrl: string): Resource<T>;
  responseType?: ResponseType; // <-- 声明静态属性
}

// 自定义进度事件接口
interface CustomProgressEvent {
  url: string;
  loaded: number;
  total: number;
  status: 'cached' | 'loading' | 'completed';
}

class ResourceLoader {
  _resources = new Map<string, Resource<any>>();
  _indexCache: ReturnType<typeof createIdbCache>;
  axios: AxiosInstance;

  onDownloadProgress = new Signal<CustomProgressEvent>();

  constructor() {
    this.axios = axios.create();
    this._indexCache = createIdbCache('resource');
  }

  load<T = any>(url: string, resourceCls: ResourceConstructor<T>, option?: any): Resource<T> {
    let resourceKey = `${url}__${resourceCls.name || JSON.stringify(resourceCls)}`;
    if (this._resources.has(resourceKey)) {
      return this._resources.get(resourceKey)!;
    }

    // 立即发出开始加载事件，避免0/0导致NaN
    this._emitProgress(url, 0, 1, 'loading');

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
   * 当下载进度时触发（已更新为带URL参数）
   */
  private _handleDownloadProgress(url: string, progressEvent: any) {
    this.onDownloadProgress.emit({
      url,
      loaded: progressEvent.loaded || 0,
      total: progressEvent.total || 0,
      status: 'loading'
    });
  }

  /**
   * 发出自定义进度事件
   */
  private _emitProgress(
    url: string,
    loaded: number,
    total: number,
    status: 'cached' | 'loading' | 'completed'
  ) {
    // 确保total > 0，避免除零错误
    const safeTotal = Math.max(total, 1);
    const safeLoaded = Math.max(loaded, 0);

    this.onDownloadProgress.emit({
      url,
      loaded: safeLoaded,
      total: safeTotal,
      status
    });
  }

  /**
   * 从网络或者缓存中获取数据
   */
  private async _fetchByCache(url: string, resourceType?: ResponseType) {
    let cache = await this._indexCache.get(url);
    if (cache) {
      // 缓存命中，使用估算大小
      const estimatedSize = this._estimateResourceSize(cache, url);
      this._emitProgress(url, estimatedSize, estimatedSize, 'cached');
      return cache;
    }

    let response = await this.axios.get(url, {
      responseType: resourceType || 'arraybuffer',
      onDownloadProgress: (progressEvent) => {
        // 网络加载时的实时进度
        this._handleDownloadProgress(url, progressEvent);
      }
    });
    this._indexCache.set(url, response.data);

    // 网络加载完成，使用实际大小
    const actualSize =
      response.data.byteLength ||
      response.data.length ||
      this._estimateResourceSize(response.data, url);
    this._emitProgress(url, actualSize, actualSize, 'completed');
    return response.data;
  }

  /**
   * 估算资源大小，用于缓存命中时的进度计算
   */
  private _estimateResourceSize(data: any, url: string): number {
    // 处理ArrayBuffer类型
    if (data instanceof ArrayBuffer) {
      return data.byteLength;
    }

    // 处理字符串类型
    if (typeof data === 'string') {
      return data.length * 2; // 粗略估算，UTF-16每个字符2字节
    }

    // 处理Blob类型
    if (data instanceof Blob) {
      return data.size;
    }

    // 处理Uint8Array等TypedArray
    if (data && data.byteLength !== undefined) {
      return data.byteLength;
    }

    // 其他类型直接返回估算值，避免JSON序列化开销
    const urlLower = url.toLowerCase();
    if (urlLower.endsWith('.json')) return 1024; // 1KB JSON
    if (urlLower.endsWith('.png') || urlLower.endsWith('.jpg') || urlLower.endsWith('.jpeg'))
      return 512 * 1024; // 512KB 图片
    if (urlLower.endsWith('.glb') || urlLower.endsWith('.gltf')) return 2 * 1024 * 1024; // 2MB 3D模型
    if (urlLower.endsWith('.geojson')) return 50 * 1024; // 50KB GeoJSON

    // 默认大小：100KB
    return 100 * 1024;
  }
}

export const resourceLoader = new ResourceLoader();
resourceLoader.axios.interceptors.request.use((config) => {
  // 预留
  return config;
});
