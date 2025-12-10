/*
 * @Author: hebaodan 2936408361@qq.com
 * @Date: 2025-11-03 16:59:20
 * @LastEditors: hebaodan 2936408361@qq.com
 * @LastEditTime: 2025-12-10 10:17:09
 * @FilePath: \funcity-ide\src\v3\common\entitys\pointLayer.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import * as maptalks from 'maptalks-gl';
import { Entity } from '../../core/entity';
import { setClassName } from '../../core/classDB';
import { getClassnameByType } from '../../utils/index';
import { resourceLoader } from '../../core/resource/resourceLoader.ts';
import { JsonRes } from '../../core/resource/definitions/builtinResources';
import { EncryptedGeoJsonRes } from '../../core/resource/definitions/encryptedGeoJsonRes.ts';
import {
  HeatmapPointComponent,
  UIPointComponent,
  ClusterPointComponent,
  Heatmap3DPointComponent,
  ModelPointComponent,
  NormalPointComponent,
  SparkPointComponent
} from '../components';
import { useLoadingTrackerService, LoadingTrackerService } from '../../core/plugins/loadingTracker';
import { computeLineExtent } from '../components/LineComponent/lineUtils/LineUtils.js';
export interface PointInitData {
  geojson: any;
  config: any;
  options?: {
    heatmapMode?: 'column';
    [k: string]: any;
  };
}
type Source = 'origin' | 'minio';

interface UrlCfg {
  originUrl?: string;
  minioUrl?: string;
}
const renderTypeToComp: Record<string, any> = {
  常规点: UIPointComponent,
  点聚合: ClusterPointComponent,
  热力图: HeatmapPointComponent,
  海量点: NormalPointComponent,
  模型点: ModelPointComponent,
  三维热力: Heatmap3DPointComponent,
  荧光点: SparkPointComponent,
  柱状热力: HeatmapPointComponent
};
export class PointLayer extends Entity {
  loadingTracker: LoadingTrackerService;

  constructor() {
    super();
    this.loadingTracker = useLoadingTrackerService();
  }
  static {
    setClassName(this, getClassnameByType('geojsonLayer', 'point'));
  }
  /** 外部通过 _setInitData 传进来的原始配置 */
  private _cfg?: { url?: string; data?: any;[k: string]: any };
  private _geojson: any | null = null;
  private _sub?: { dispose: () => void };
  public extent: maptalks.Extent | null = null;
  async onInit(jsonData: any) {
    this._cfg = jsonData;
    this.loadingTracker.reportProgress(this._cfg?.id, 10, 100);
    try {
      const url = jsonData.url?.trim();
      if (!url) return;
      const sourceType = url?.toLowerCase().endsWith('.ftg') ? 'minio' : 'origin';
      // 根据加密情况选择解析器类型
      const ResourceCtor = sourceType === 'minio' ? EncryptedGeoJsonRes : JsonRes;
      const encRes = resourceLoader.load(url, ResourceCtor);
      const geojson = await encRes.instance();
      this._geojson = geojson;
      const geojsonGeo = maptalks.GeoJSON.toGeometry(geojson)
      this.extent = computeLineExtent(geojsonGeo);
    } catch (error) {
      console.error('处理文件时发生错误:', error);
      this._geojson = null; // 失败时清空
      return;
    }

    this._createPoint(this._geojson, jsonData);
  }

  async onStart() {
    // 启动逻辑
  }
  public getExtent() {
    if (this.extent) {
      return this.extent;
    }
    const components = this.getComponents();
    for (const comp of components) {
      const layer = (comp as any).layer;
      if (layer && typeof layer.getExtent === 'function') {
        const layerExtent = layer.getExtent();
        if (layerExtent) {
          this.extent = layerExtent;
          return this.extent;
        }
      }
    }
    return null;
  }
  private _createPoint(geojson: any, jsonData: any) {
    const { renderType } = jsonData.rightSideOptions;
    if (!renderType) {
      console.warn('[PointLayer] 缺少 renderType');
    }
    if (!geojson) {
      console.warn('[PointLayer] geojson 未就绪');
      return;
    }
    const CompCtor = renderTypeToComp[renderType];
    if (!CompCtor) return console.warn('[PointLayer] 不支持的点类型：', renderType);
    const initData: PointInitData = {
      geojson,
      config: jsonData,
      options: {
        ...(jsonData.options || {}),
        ...(renderType === '柱状热力' ? { heatmapMode: 'column' } : {})
      }
    };
    const comp = new CompCtor(initData);
    this.addComponent(comp);
    this.loadingTracker.reportProgress(this._cfg?.id, 100, 100);
  }
  onTick(deltaTime: number) {
    // 每帧更新逻辑
  }

  onDispose() {
    // 销毁逻辑
    this._geojson = null;
    this._cfg = undefined;
  }
}
