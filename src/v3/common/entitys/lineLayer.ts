/*
 * @Author: hebaodan 2936408361@qq.com
 * @Date: 2025-11-11 14:32:46
 * @LastEditors: hebaodan 2936408361@qq.com
 * @LastEditTime: 2025-12-03 17:58:43
 * @FilePath: \funcity-ide\src\v3\common\entitys\polygonLayer.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
/* eslint-disable */
import * as maptalks from 'maptalks-gl';
import { Entity } from '../../core/entity';
import { setClassName } from '../../core/classDB';
import { getClassnameByType } from '../../utils/index';
import { resourceLoader } from '../../core/resource/resourceLoader.ts';
import { JsonRes } from '../../core/resource/definitions/builtinResources';
import { EncryptedGeoJsonRes } from '../../core/resource/definitions/encryptedGeoJsonRes.ts';
import { computeLineExtent } from '../components/LineComponent/lineUtils/LineUtils.js';
import {
  NormalLineComponent,
  RippleWallLineComponent,
  TubeLineComponent
} from '../components/index.ts';
import GeoJsonDecryptor from '../../utils/GeoJsonDecryptor';
import { setMinioUrl } from '../../core/resource/utils/setMinioUrl';
import { useLoadingTrackerService, LoadingTrackerService } from '../../core/plugins/loadingTracker';

export class lineLayer extends Entity {
  /** 外部通过 _setInitData 传进来的原始配置 */
  public jsonData!: any;
  private options: { url?: string; data?: any;[k: string]: any };
  private _geojson: any | null = null;
  public center: maptalks.Coordinate | null | undefined = null;
  public extent: maptalks.Extent | null = null;
  private _sub?: { dispose: () => void };
  private _currentRenderComponent:
    | NormalLineComponent
    | RippleWallLineComponent
    | TubeLineComponent;
  loadingTracker: LoadingTrackerService;

  name = 'lineLayer';
  static {
    setClassName(this, getClassnameByType('geojsonLayer', 'line'));
  }

  constructor() {
    super();
    this.loadingTracker = useLoadingTrackerService();
  }

  async onInit(jsonData: any) {
    console.log('log ~ lineLayer.ts:30 ~ lineLayer ~ onInit ~ jsonData:', jsonData);
    this.options = jsonData;
    this.loadingTracker.reportProgress(this.options.id, 10, 100);
    try {
      const url = jsonData.url?.trim();
      if (!url) return;

      const sourceType = url?.toLowerCase().endsWith('.ftg') ? 'minio' : 'origin';
      // 根据加密情况选择解析器类型
      const decryptor = new GeoJsonDecryptor();
      const ResourceCtor = sourceType === 'minio' ? EncryptedGeoJsonRes : JsonRes;
      const encRes = resourceLoader.load(url, ResourceCtor);
      const geojson = await encRes.instance();
      this._geojson = geojson;

      const geojsonGeo = maptalks.GeoJSON.toGeometry(geojson)
      this.extent = computeLineExtent(geojsonGeo);
      this.center = this.extent?.getCenter();

      if (this._geojson && this._geojson.features) {
        this.switchRenderType();
      }
      //  临时线加载策略---------------------------------------------------
      // decryptor.loadFile(setMinioUrl(url, window.cityMgr.baseUrl)).then((res) => {
      //   const { decrypte } = res;

      //   if (!decrypte) {
      //     throw new Error('解密后的数据无效');
      //   }
      //   this._geojson = decrypte;
      //   const geojsonGeo = maptalks.GeoJSON.toGeometry(this._geojson);
      //   this.extent = computeLineExtent(geojsonGeo);
      //   this.center = this.extent?.getCenter();

      //   if (this._geojson && this._geojson.features) {
      //     this.switchRenderType();
      //   }
      // });
    } catch (error) {
      console.error('处理文件时发生错误:', error);
      this._geojson = null; // 失败时清空
      return;
    }
    //  临时线加载策略---------------------------------------------------
  }

  onStart() {
    // 组件会在引擎启动时自动调用 onStart
  }

  onTick(deltaTime: number) {
    // 如果需要每帧更新，可以在这里实现
  }

  onSave() {
    // 保存配置
    // return this._cfg;
  }

  updateRenderProps(key, value) {
    if (this._currentRenderComponent) {
      this._currentRenderComponent.update(key, value);
    }
  }

  /**
   * 从 GeoJSON 数据创建普通线条
   */
  public switchRenderType() {
    if (this._currentRenderComponent) {
      this._currentRenderComponent.dispose();
      this.removeComponent(this._currentRenderComponent);
    }
    const renderMap = {
      普通线: NormalLineComponent,
      '3D围栏': RippleWallLineComponent,
      地下管线: TubeLineComponent
    };
    this._currentRenderComponent = new renderMap[this.options.rightSideOptions.renderType]();
    this.addComponent(this._currentRenderComponent);
    this.loadingTracker.reportProgress(this.options.id, 100, 100);
  }
}
