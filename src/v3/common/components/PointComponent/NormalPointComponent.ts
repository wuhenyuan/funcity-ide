/*
 * @Author: hebaodan 2936408361@qq.com
 * @Date: 2025-11-03 17:12:30
 * @LastEditors: hebaodan 2936408361@qq.com
 * @LastEditTime: 2025-11-06 17:15:33
 * @FilePath: \funcity-ide\src\v3\common\components\PointComponent\NormalPointComponent.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { GeoJSONVectorTileLayer, PointLayer } from 'maptalks-gl';
import { EntityComponent } from '../../../core/component'
// RGBA，0~1 的归一化颜色
export type RGBA = [number, number, number, number];

// 可扩展的标记类型：内置 'ellipse'，也允许其他字符串
export type MarkerType = 'ellipse' | (string & {});

/** 标记配置 */
export interface MarkerOptions {
    /** 轮廓线颜色（RGBA，0~1） */
    markerLineColor: RGBA;
    /** 轮廓线宽 */
    markerLineWidth: number;
    /** 是否开启辉光/泛光 */
    markerBloom: boolean;
    /** 标记高度（像素或单位，按你的渲染实现） */
    markerHeight: number;
    /** 是否自动适配视图 */
    fitView: boolean;
    /** 填充颜色（RGBA，0~1） */
    markerFill: RGBA;
    /** 标记宽度 */
    markerWidth: number;
    /** 是否置顶渲染/提升层级 */
    bringToTop: boolean;
    /** 标记几何类型 */
    markerType: MarkerType;
}
export class NormalPointComponent extends EntityComponent {
    private _config?: { config?: any; geojson?: any; options?: any };
    private _options: any | null = null;
    constructor(private initData: any) {
        super();
        console.log('我是海量点NormalPointComponent')
        console.log(initData)
        this._config = initData.config
        this._options = initData.geojson
        this._create(this._config, this._options)
    }

    onStart(): void { }
    private _create(config: any, options: any) {
        console.log("log ~ NormalPointComponent.ts:24 ~ NormalPointComponent ~ _create ~ config: any, options: any:", config, options)
        const { rightSideOptions } = config;
        const layer = new GeoJSONVectorTileLayer(config.id, {
            minZoom: rightSideOptions.minZoom,
            maxZoom: rightSideOptions.maxZoom,
            data: options.data,
            collision: false,
            maxAvailableZoom: 20,
            visible: config.enable,
            zIndex: 200
        });
        const style: MarkerOptions = rightSideOptions.style[rightSideOptions.ftMarkerType];
        const symbol = this._setFtSymbol(style);

    }
    private _setFtSymbol(symbol: MarkerOptions) {
        const data = {};
        for (const key in symbol) {
            if (['bringToTop', 'fitView'].includes(key)) continue;
            if (key === 'markerFile') {
                data[key] = this.setResUrl(symbol[key]);
                continue;
            }
            data[key] = symbol[key];
        }
        return data;
    }
    onTick(deltaTime: number): void { }
}
