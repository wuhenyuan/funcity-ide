import { defineService, Service } from '../../service';
import { Signal } from '../../signal';

export interface ResourceProgress {
  id: string;
  loaded: number;
  total: number;
}

export class LoadingTrackerService extends Service {
  private _progressMap = new Map<string, ResourceProgress>();

  readonly onProgressChanged = new Signal<ResourceProgress>();
  readonly onTotalProgressChanged = new Signal<number>();
  readonly onReadySignal = new Signal()

  constructor() {
    super();
  }

  static _instance: LoadingTrackerService;
  static get instance() {
    if (!this._instance) {
      this._instance = new LoadingTrackerService();
    }
    return this._instance;
  }

  /**
   * 报告资源加载进度
   */
  reportProgress(id: string, loaded: number, total: number) {
    const progress: ResourceProgress = {
      id,
      loaded: Math.max(0, loaded),
      total: Math.max(1, total)
    };

    this._progressMap.set(id, progress);
    this.onProgressChanged.emit(progress);
    this._updateTotalProgress();
  }

  /**
   * 获取单个资源的进度
   */
  getProgressById(id: string): ResourceProgress | undefined {
    return this._progressMap.get(id);
  }

  /**
   * 获取所有资源的详细信息
   */
  getAllProgress(): ResourceProgress[] {
    return Array.from(this._progressMap.values());
  }

  /**
   * 获取总体加载进度（0-1）
   */
  getTotalProgress(): number {
    const progresses = Array.from(this._progressMap.values());
    if (progresses.length === 0) return 0;

    const totalLoaded = progresses.reduce((sum, p) => sum + p.loaded, 0);
    const totalTotal = progresses.reduce((sum, p) => sum + p.total, 0);

    return Math.min(1, totalLoaded / totalTotal);
  }

  /**
   * 移除资源进度记录
   */
  removeProgress(id: string): boolean {
    const existed = this._progressMap.delete(id);
    if (existed) {
      this._updateTotalProgress();
    }
    return existed;
  }

  /**
   * 清空所有进度记录
   */
  clearAllProgress() {
    this._progressMap.clear();
    this.onTotalProgressChanged.emit(0);
  }

  private _updateTotalProgress() {
    this.onTotalProgressChanged.emit(this.getTotalProgress());
  }

  /**
   * 与ResourceLoader集成的方法
   */
  bindToResourceLoader(resourceLoader: any) {
    if (resourceLoader && resourceLoader.onDownloadProgress) {
      resourceLoader.onDownloadProgress.add((progressEvent: any) => {
        if (progressEvent.url) {
          this.reportProgress(progressEvent.url, progressEvent.loaded, progressEvent.total);
        }
      });
    }
  }

  dispose() {
    this.clearAllProgress();
  }
}
// setClassName(LoadingTrackerService, 'LoadingTrackerService');

export const loadingTracker = LoadingTrackerService.instance;

export const useLoadingTrackerService = defineService(
  'LoadingTrackerService',
  () => LoadingTrackerService.instance
);
