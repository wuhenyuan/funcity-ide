/*
 * @Author: hebaodan 2936408361@qq.com
 * @Date: 2025-11-03 17:12:30
 * @LastEditors: hebaodan 2936408361@qq.com
 * @LastEditTime: 2025-12-09 16:16:10
 * @FilePath: \funcity-ide\src\v3\common\components\PointComponent\NormalPointComponent.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { PointLayer } from 'maptalks-gl';
import { EntityComponent } from '../../../core/component'
import * as maptalks from 'maptalks-gl';
import { useMaptalks } from '../../../core/plugins/index';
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
    private _markerWidth: any = null;
    private _markerHeight: any = null;
    private _dataProps: any = null;
    public map: any = null;
    public layer: any = null;
    constructor(private initData: any) {
        super();
        console.log('我是海量点NormalPointComponent')
        console.log(initData)
        this._config = initData.config
        this._options = initData.geojson
        this._create(this._config, this._options)
    }

    onStart(): void {
        // 尝试从 layer 获取 extent 并设置到 Entity 上
        if (this.entity && this.layer) {
            try {
                const layerExtent = this.layer.getExtent();
                if (layerExtent && (this.entity as any).extent === null) {
                    (this.entity as any).extent = layerExtent;
                }
            } catch (error) {
                // layer 的 extent 可能还未准备好，忽略错误
                console.debug('NormalPointComponent: layer extent not ready yet', error);
            }
        }
    }
    private _create(config: any, options: any) {
        console.log("log ~ NormalPointComponent.ts:24 ~ NormalPointComponent ~ _create ~ config: any, options: any:", config, options)
        this.map = useMaptalks()
        const { rightSideOptions } = config;
        const layer: any = new PointLayer(config.id, {
            minZoom: rightSideOptions.minZoom,
            maxZoom: rightSideOptions.maxZoom,
            visible: config.enable,
            zIndex: 1001
        });
        this.layer = layer;
        const style = rightSideOptions.style[rightSideOptions.ftMarkerType];
        const symbol = this.setFtSymbol(style);
        symbol.markerFillOpacity = rightSideOptions.markerFillOpacity;
        layer.setStyle([
            {
                filter: true,
                renderPlugin: {
                    dataConfig: {
                        type: 'point'
                    },
                    sceneConfig: {
                        collision: true,
                        fading: false,
                        depthFunc: 'always'
                    },
                    type: 'icon'
                },
                cursor: 'pointer',
                symbol
            }
        ]);
        this._markerWidth = symbol.markerWidth;
        this._markerHeight = symbol.markerHeight;
        layer.onConfig({ altitude: rightSideOptions.altitude });
        const markerList = maptalks.GeoJSON.toGeometry(options);
        const markers = Array.isArray(markerList) ? markerList : [markerList];
        this._dataProps = Object.keys(markers[0].properties);
        markers.forEach((marker: any) => {
            marker
                .on('mouseenter', (e) => {
                    const { target } = e;
                    target.updateSymbol({
                        markerHeight: target._sizeSymbol.markerHeight * 1.5,
                        markerWidth: target._sizeSymbol.markerWidth * 1.5
                    });
                })
                .on('mouseout', (e) => {
                    const { target } = e;
                    target.updateSymbol({
                        markerHeight: target._sizeSymbol.markerHeight / 1.5,
                        markerWidth: target._sizeSymbol.markerWidth / 1.5
                    });
                    // 单体自己有symbol，则显示自己的symbol，否则则显示图层style的symbol，所以需要删除；
                    delete target._symbol;
                })
                .setProperties({
                    jsonProperties: marker.getProperties(),
                    ...config
                });
            marker.addTo(layer);
        });
        // eslint-disable-next-line sonarjs/no-identical-functions
        layer.on('renderercreate', () => {
            // 将 layer 的 extent 设置到 Entity 上
            if (this.entity && (this.entity as any).extent === null) {
                const layerExtent = layer.getExtent();
                if (layerExtent) {
                    (this.entity as any).extent = layerExtent;
                }
            }
            if (!options.isinit) {
                this.map.fitExtent(layer.getExtent());
            }
        });
        if (style.fitView) {
            this.fitView(layer, style.fitView);
        }
        layer.addTo(this.map.getLayer('group'));
        return layer;
    }
    setFtSymbol(symbol: any) {
        const data: Record<string, unknown> = {};
        for (const key in symbol) {
            if (['bringToTop', 'fitView'].includes(key)) continue;
            data[key] = symbol[key];
        }
        return data;
    }
    fitView(layer: any, isBool: boolean) {
        const style = layer.getStyle();
        const target = Array.isArray(style) ? style[0] : style;
        if (isBool) {
            const widthList = new Array(9).fill(1).map((v, i) => (i + 1) * 0.1);

            target.symbol.markerHeight = {
                stops: widthList.map((v) => [v * 22, this._markerHeight * v])
            };
            target.symbol.markerWidth = {
                stops: widthList.map((v) => [v * 22, this._markerWidth * (v + 0.1)])
            };
        } else {
            target.symbol.markerHeight = this._markerHeight;
            target.symbol.markerWidth = this._markerWidth;
        }
        layer.setStyle([target]);
    }
    onTick(deltaTime: number): void { }
}
