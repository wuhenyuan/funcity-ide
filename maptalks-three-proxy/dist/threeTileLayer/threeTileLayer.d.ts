import { TileLayer } from 'maptalks-gl';
import { ThreeTileLayerRenderer, EventMap } from './threeTileLayerRenderer';
import { ThreeLayer } from 'maptalks.three';
/**
 * 只是渲染器的挂载点 @see {ThreeTileLayerRenderer}
 */
export declare class ThreeTileLayer extends TileLayer {
    /**
     * 事件列表 @see {@link EventMap}
     */
    get eventMap(): import('three').EventDispatcher<EventMap>;
    /**所有tile three对象的根节点 */
    get group(): import('three').Group<import('three').Object3DEventMap>;
    getRenderer(): ThreeTileLayerRenderer;
    addToThreeLayer(threeLayer: ThreeLayer): void;
    setZIndex(zIndex: number): this;
}
