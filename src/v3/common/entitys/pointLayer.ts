/*
 * @Author: hebaodan 2936408361@qq.com
 * @Date: 2025-11-03 16:59:20
 * @LastEditors: hebaodan 2936408361@qq.com
 * @LastEditTime: 2025-11-06 17:51:12
 * @FilePath: \funcity-ide\src\v3\common\entitys\pointLayer.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */

import { Entity } from '@/v3/core/entity';
import { setClassName, getObjClassName } from '@/v3/core/classDB';
import { getClassnameByType } from '@/v3/utils/index';
import { defineResource } from '@/v3/core/resource/definitions/common';
import { resourceLoader } from '@/v3/core/resource/resourceLoader.ts';
import { JsonRes } from '../../core/resource/definitions/builtinResources';
import { EncryptedGeoJsonRes } from '../../core/resource/definitions/encryptedGeoJsonRes.ts';
import { setMinioUrl } from '../../utils/setMinioUrl'
import { HeatmapPointComponent, UIPointComponent, ClusterPointComponent, Heatmap3DPointComponent, ModelPointComponent, NormalPointComponent, SparkPointComponent } from '../components'
import * as entitys from '../entitys/index';
import GeoJsonDecryptor from '../../utils/GeoJsonDecryptor.js'
import { classDB } from '../../core/classDB';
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
    '常规点': UIPointComponent,
    '点聚合': ClusterPointComponent,
    '热力图': HeatmapPointComponent,
    '海量点': NormalPointComponent,
    '模型点': ModelPointComponent,
    '三维热力': Heatmap3DPointComponent,
    '荧光点': SparkPointComponent,
    '柱状热力': HeatmapPointComponent,
};
export class PointLayer extends Entity {
    constructor() {
        super();
        console.log(entitys);
    }
    static {
        setClassName(this, getClassnameByType('geojsonLayer', 'point'));
    }
    /** 外部通过 _setInitData 传进来的原始配置 */
    private _cfg?: { url?: string; data?: any;[k: string]: any };
    private _geojson: any | null = null;
    private _sub?: { dispose: () => void };
    async onInit(jsonData: any) {
        this._cfg = jsonData;
        let fullUrl: string;
        let source: Source;
        try {
            ({ fullUrl, source } = this._resolveFileSource(this._cfg));
        } catch (e) {
            console.warn(String(e));
            return;
        }
        try {
            // 根据加密情况选择解析器类型
            const ResourceCtor = source === 'minio' ? EncryptedGeoJsonRes : JsonRes;
            const encRes = resourceLoader.load(fullUrl, ResourceCtor);
            const geojson = await encRes.instance();

            this._geojson = geojson;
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
    private _resolveFileSource(cfg: any): { fullUrl: string; source: Source } {
        const origin = cfg.originUrl?.trim();
        const minio = cfg.minioUrl?.trim();
        const baseUrl = import.meta.env.VITE_APP_MINIO_BASE_URL as string
        if (minio) {
            const full = setMinioUrl(minio, baseUrl);
            return { fullUrl: full, source: 'minio' };
        }
        if (origin) {
            const full = setMinioUrl(origin, baseUrl);
            return { fullUrl: full, source: 'origin' };
        }
        throw new Error('[PointLayer] 缺少 originUrl/minioUrl');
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
