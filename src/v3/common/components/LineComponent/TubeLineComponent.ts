/*
 * @Author: hebaodan 2936408361@qq.com
 * @Date: 2025-11-11 16:15:14
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2025-11-18 16:00:47
 * @FilePath: \funcity-ide\src\v3\common\components\LineComponent\TubeLineComponent.ts
 * @Description: TubeLineComponent - 管线组件，用于在地图中创建和管理三维管线的渲染
 */
import { GeoJSONVectorTileLayer } from 'maptalks-gl';
import { EntityComponent } from '../../../core/component';
import { resourceLoader } from '../../../core/resource/resourceLoader';
import { TextureRes } from '../../../core/resource/definitions';
import { useGroupLayer, useMaptalks } from '@/v3/core/plugins';

interface TubeSymbol {
    linePatternFile: string;
    lineWidth: number;
    metallicFactor?: number;
    roughnessFactor?: number;
    linePatternGap?: number;
    lineColor?: string;
    lineHeight?: number;
    uvScale?: [number, number];
    linePatternAnimSpeed?: number;
}

interface TubeDataConfig {
    type: string;
    radialSegments: number;
    metric: string;
    lineWidthKey?: string;
    lineWidthVal?: number;
}

interface TubeStyle {
    altitude: number;
    symbol: TubeSymbol;
    dataConfig: TubeDataConfig;
}

interface TubeLineOptions {
    id: string;
    enable: boolean;
    rightSideOptions: {
        style_tube: TubeStyle;
        minZoom: number;
        maxZoom: number;
    };
}

export class TubeLineComponent extends EntityComponent {
    private layer: GeoJSONVectorTileLayer | null = null;
    private options: TubeLineOptions;

    /**
     * 组件启动时调用，初始化管线图层
     */
    async onStart(): Promise<void> {
        const { _geojson, options } = this.entity as any;
        this.options = options;
        
        if (!_geojson) {
            throw new Error('没有提供 GeoJSON 数据');
        }

        if (!this.options) {
            console.warn('TubeLineComponent: 没有提供配置选项');
            return;
        }

        this.create(this.options, _geojson);

        if (this.options.enable) {
            this.toggle(this.options.enable);
        }

    }

    /**
     * 每帧更新时调用
     */
    onTick(deltaTime: number): void {
        // 如果需要动画效果，可以在这里实现
    }

    /**
     * 组件销毁时调用
     */
    onDispose(): void {
        this.destroy();
    }

    /**
     * 根据属性创建Tube管线
     * @param options 配置选项
     * @param data GeoJSON数据
     */
    private create(options: TubeLineOptions, data: any): void {
        const { id, rightSideOptions, enable } = options;
        const { style_tube } = JSON.parse(JSON.stringify(rightSideOptions));
        
        if (style_tube.symbol.linePatternFile) {
            style_tube.symbol.linePatternFile = resourceLoader.getMinioUrl(style_tube.symbol.linePatternFile);
        }
        
        // 设置线宽
        const lineWidth = TubeLineComponent.getLineWidth(style_tube.dataConfig);
        style_tube.symbol.lineWidth = lineWidth;
        
        const style = [
            {
                filter: true,
                renderPlugin: {
                    dataConfig: TubeLineComponent.getDataConfig(style_tube.dataConfig),
                    sceneConfig: {},
                    type: 'tube'
                },
                symbol: style_tube.symbol
            }
        ];
        
        const { minZoom, maxZoom } = rightSideOptions;
        
        this.layer = new GeoJSONVectorTileLayer(id, {
            data,
            style,
            collision: false,
            repatWorld: false,
            minZoom,
            maxZoom
        });
        
        const groupLayer = useGroupLayer(this.entity);
        this.layer.addTo(groupLayer);
        this.layer.setZIndex(9999);
        this.setAltitude(style_tube.altitude || 1);
        this.layer[enable ? 'show' : 'hide']();
    }

    /**
     * 计算 DataConfig 配置
     * @param config 数据配置对象
     * @returns 计算后的数据配置对象
     */
    private static getDataConfig(config: TubeDataConfig): TubeDataConfig {
        const { type, radialSegments, metric } = config;
        return {
            type: type || 'round-tube',
            radialSegments: radialSegments || 8,
            metric: metric || 'm'
        };
    }

    /**
     * 设置管道宽度
     * @param config 配置对象
     * @returns 管道的宽度
     */
    private static getLineWidth(config: TubeDataConfig): number | any {
        const { lineWidthKey, lineWidthVal } = config;
        let lineWidth: number | any = null;
        
        if (lineWidthKey) {
            lineWidth = {
                default: 10,
                type: 'calculate-expression',
                property: lineWidthKey,
                expression: ['*', lineWidthKey, lineWidthVal]
            };
        } else {
            lineWidth = lineWidthVal;
        }
        
        return lineWidth;
    }

    /**
     * 设置显示层级（缩放等级）
     * @param type 配置类型（minZoom 或 maxZoom）
     * @param value 缩放等级的值
     */
    private setZoom(type: 'minZoom' | 'maxZoom', value: number): void {
        if (this.layer) {
            this.layer.options[type] = value;
            useMaptalks().fire('zoomend', {});
        }
    }

    /**
     * 定位到图层范围
     */
    public fitExtent(): void {
        if (!this.layer) return;
        useMaptalks().fitExtent(this.layer.getExtent(), 0);
    }

    /**
     * 更新图层样式
     * @param key 样式属性的键
     * @param val 样式属性的值
     */
    private setStyle(key: string, val: any): void {
        if (!this.layer) return;
        
        const style = this.layer.getStyle();
        const target = Array.isArray(style) ? style[0] : style;
        target.symbol[key] = val;
        this.layer.setStyle([target]);
    }

    /**
     * 更新 DataConfig 配置
     * @param key 配置属性的键
     * @param val 配置属性的值
     */
    private updateDataConfig(key: string, val: any): void {
        if (!this.layer) return;
        
        const style = this.layer.getStyle();
        const target = Array.isArray(style) ? style[0] : style;
        
        if (!target.renderPlugin || !target.renderPlugin.dataConfig) {
            throw new Error('没有该属性');
        }
        
        target.renderPlugin.dataConfig[key] = val;
        this.layer.setStyle([target]);
    }

    /**
     * 根据面板传值，更新图层样式或配置
     * @param k 样式或配置的属性键
     * @param value 样式或配置的属性值
     */
    public update(k: string, value: any): void {
        let val = value;
        const key = k;
        
        if (key === 'linePatternFile') {
            val = this.setResUrl(value);
        }
        
        switch (key) {
            case 'maxZoom':
            case 'minZoom':
                this.setZoom(key as 'minZoom' | 'maxZoom', value);
                break;
            case 'altitude':
                this.setAltitude(val);
                break;
            case 'type':
            case 'radialSegments':
            case 'metric':
                this.updateDataConfig(key, val);
                break;
            case 'lineWidthKey':
            case 'lineWidthVal':
                this.setStyle('lineWidth', TubeLineComponent.getLineWidth(val));
                break;
            default:
                this.setStyle(key, val);
                break;
        }
    }

    /**
     * 设置资源URL
     * @param url 资源路径
     * @returns 完整的资源URL
     */
    private setResUrl(url: string): string {
        if (!url) return '';
        // 这里需要根据实际的项目配置来实现URL处理
        // 暂时返回原URL，实际项目中可能需要调用 setMinioUrl 函数
        return url;
    }

    /**
     * 设置离地高度
     * @param alt 离地高度值
     */
    public setAltitude(alt: number): void {
        if (this.layer) {
            this.layer.config({ altitude: alt });
        }
    }

    /**
     * 显示或隐藏图层
     * @param isBool 是否显示图层
     */
    public toggle(isBool: boolean): void {
        if (this.layer) {
            this.layer[isBool ? 'show' : 'hide']();
        }
    }

    /**
     * 销毁图层实例
     */
    public destroy(): void {
        if (this.layer) {
            this.layer.remove();
            this.layer = null;
        }
    }
}
