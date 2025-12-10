/*
 * @Author: hebaodan 2936408361@qq.com
 * @Date: 2025-11-03 17:12:30
 * @LastEditors: hebaodan 2936408361@qq.com
 * @LastEditTime: 2025-12-10 10:48:58
 * @FilePath: \funcity-ide\src\v3\common\components\PointComponent\NormalPointComponent.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { PointLayer } from 'maptalks-gl';
import { EntityComponent } from '../../../core/component'
import * as maptalks from 'maptalks-gl';
import { useMaptalks } from '../../../core/plugins/index';
import { resourceLoader } from '../../../core/resource/resourceLoader';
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
    private _fitViewValue: boolean = false;
    private _lastVisibleState: boolean | null = null;
    public map: any = null;
    public layer: any = null;
    private _groupLayer: any = null;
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
        // 初始化可见性状态
        if (this.entity) {
            this._lastVisibleState = this.entity.visible;
            // 同步初始可见性状态到图层
            this.toggle(this.entity.visible);
        }
    }
    private _create(config: any, options: any) {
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
        this._fitViewValue = style.fitView || false;
        if (style.fitView) {
            this.fitView(layer, style.fitView);
        }
        this._groupLayer = this.map.getLayer('group');
        layer.addTo(this._groupLayer);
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

    /**
     * 更新某个层级的style
     * @param key 样式键
     * @param val 样式值
     */
    private setStyle(key: string, val: any): void {
        if (!this.layer) return;
        const style = this.layer.getStyle();
        const target = Array.isArray(style) ? style[0] : style;
        target.symbol[key] = val;
        this.layer.setStyle([target]);
    }

    /**
     * 设置离地高度
     * @param alt 高度值
     */
    private setAltitude(alt: number): void {
        if (!this.layer) return;
        this.layer.onConfig({ altitude: alt });
    }


    /**
     * 切换标记类型
     * @param ftMarkerType 标记类型
     */
    private changeFtMarkerType(ftMarkerType: string): void {
        if (!this.layer || !this._config) return;
        const { rightSideOptions } = this._config.config;
        const style = rightSideOptions.style[ftMarkerType];
        if (!style) return;

        const symbol = this.setFtSymbol(style);
        symbol.markerFillOpacity = rightSideOptions.markerFillOpacity;
        const styles = this.layer.getStyle();
        const target = Array.isArray(styles) ? styles[0] : styles;
        target.symbol = symbol;
        this.layer.setStyle([target]);

        // 更新标记尺寸
        this._markerWidth = symbol.markerWidth;
        this._markerHeight = symbol.markerHeight;
    }

    /**
     * 更新normalPoint的样式
     * @param key 更新key值
     * @param value 更新value值
     */
    public updateFtSymbol(key: string, value: any): void {
        if (!this.layer) return;

        let val = value;
        let k = key;


        // 处理 markerFillOpacity 转换为 markerOpacity
        if (k === 'markerFillOpacity') {
            k = 'markerOpacity';
        }

        // 更新标记尺寸缓存
        if (k === 'markerWidth') {
            this._markerWidth = val;
        }
        if (k === 'markerHeight') {
            this._markerHeight = val;
        }

        // 根据不同的key进行不同的处理
        switch (k) {
            case 'maxZoom':
            case 'minZoom':
                this.layer.setOptions({ [k]: val });
                break;
            case 'altitude':
                this.setAltitude(val);
                break;
            case 'bringToTop':
                this.layer.bringToFront();
                break;
            case 'fitView':
                this._fitViewValue = val;
                this.fitView(this.layer, val);
                break;
            case 'ftMarkerType':
                this.changeFtMarkerType(val);
                break;
            default:
                this.setStyle(k, val);
                break;
        }

        // 如果更新了 markerWidth 或 markerHeight，且 fitView 开启，需要重新应用 fitView
        if ((k === 'markerWidth' || k === 'markerHeight') && this._fitViewValue) {
            this.fitView(this.layer, true);
        }
    }

    /**
     * 切换图层的显示状态
     * @param isBool 是否显示图层，true 表示显示，false 表示隐藏
     */
    public toggle(isBool: boolean): void {
        if (this.layer) {
            this.layer[isBool ? 'show' : 'hide']();
        }
    }

    onTick(deltaTime: number): void {
        // 监听 Entity 的 visible 变化，同步到 maptalks 图层
        if (this.entity && this.layer) {
            const currentVisible = this.entity.visible;
            if (this._lastVisibleState !== currentVisible) {
                this._lastVisibleState = currentVisible;
                this.toggle(currentVisible);
            }
        }
    }

    onDispose(): void {
        console.log('NormalPointComponent: onDispose 被调用', this.layer?.id);
        if (this.layer) {
            const layerId = this.layer.id;
            try {
                if (this._groupLayer) {
                    try {
                        // 检查图层是否还在 groupLayer 中
                        const hasLayer = this._groupLayer.getLayer?.(layerId);
                        if (hasLayer && typeof this._groupLayer.removeLayer === 'function') {
                            this._groupLayer.removeLayer(this.layer);
                            console.log('NormalPointComponent: 从 groupLayer 中移除图层成功', layerId);
                            this.layer = null;
                            return;
                        }
                    } catch (e) {
                        console.warn('NormalPointComponent: 从 groupLayer 移除失败，尝试其他方法', e);
                    }
                }

                if (this.map) {
                    try {
                        const groupLayer = this.map.getLayer?.('group');
                        if (groupLayer) {
                            const hasLayer = groupLayer.getLayer?.(layerId);
                            if (hasLayer && typeof groupLayer.removeLayer === 'function') {
                                groupLayer.removeLayer(this.layer);
                                console.log('NormalPointComponent: 从重新获取的 groupLayer 中移除图层成功', layerId);
                                this.layer = null;
                                return;
                            }
                        }
                    } catch (e) {
                        console.warn('NormalPointComponent: 重新获取 groupLayer 失败，尝试直接移除', e);
                    }
                }

                if (this.layer && typeof this.layer.remove === 'function') {
                    this.layer.remove();
                    console.log('NormalPointComponent: 直接调用 layer.remove() 成功', layerId);
                }
            } catch (error) {
                console.error('NormalPointComponent: 清理图层时出错', error, layerId);
            } finally {
                this.layer = null;
            }
        }
        // 清理其他引用
        this.map = null;
        this._groupLayer = null;
        this._config = undefined;
        this._options = null;
        this._dataProps = null;
    }
}
