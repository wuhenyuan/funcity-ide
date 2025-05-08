import { RenderContext, renderer, Tile } from 'maptalks-gl';
import * as THREE from "three";
/**
 * three tile的数据的容器
 */
interface ThreeTileData {
    mesh?: THREE.Mesh;
    texture?: THREE.Texture;
    tileImage: Tile["image"];
    tileInfo?: Tile["info"];
}
/**
 * OverrideMaterialFunc 用于覆盖tile材质的函数签名
 * @example
 */
type OverrideMaterialFunc = (threeData: ThreeTileData) => THREE.Material;
export interface EventMap {
    onTileDestroy: {
        tileData: ThreeTileData;
    };
    onGroupBeforeRender: {
        group: THREE.Group;
    };
}
/**
 * ThreeTileLayerRenderer 是一个渲染TileLayer的 ThreeLayerRenderer
 */
export declare class ThreeTileLayerRenderer extends renderer.TileLayerGLRenderer {
    readonly group: THREE.Group<THREE.Object3DEventMap>;
    eventMap: THREE.EventDispatcher<EventMap>;
    /**tile mesh的模版材质 */
    defaultMaterial: THREE.Material;
    /**
     * 用于覆盖tile mesh的材质函数, 设置这个函数以替换tile材质创建
     */
    get overrideTileMaterialFunc(): OverrideMaterialFunc;
    set overrideTileMaterialFunc(value: OverrideMaterialFunc);
    _overrideMaterial?: OverrideMaterialFunc;
    readonly _threeDatas: Map<import('maptalks').TileImage, ThreeTileData>;
    /**
     * @override
     */
    onAdd(): void;
    /**
     * @override
     */
    onDrawTileStart(context: any, parentContext: RenderContext): void;
    /**
     * @override
     */
    drawTile(tileInfo: Tile["info"], tileImage: Tile["image"], parentContext: RenderContext): void;
    /**
     * @override
     */
    onDrawTileEnd(context: any, parentContext: RenderContext): void;
    /**
     * @override 创建tile时
     */
    consumeTile(tileImage: Tile["image"], tileInfo: any): void;
    /**
     * @override 删除tile时
     */
    deleteTile(tile: Tile): void;
    /**
     * @override 加载图片时
     */
    loadTileImage(tileImage: HTMLImageElement, url: string): void;
    /**
     * @override
     */
    onRemove(): void;
    getOrCreateThreeData(tileImage: Tile["image"]): ThreeTileData;
    /**性能更好,相对 @see {getOrCreateThreeData} 来说*/
    getMeshThreeData(mesh: THREE.Mesh): ThreeTileData;
    getOrCreateTileMesh(tileInfo: Tile["info"], tileImage: Tile["image"]): THREE.Mesh;
    createTileMesh(tileInfo: Tile["info"], tileImage: Tile["image"]): THREE.Mesh<THREE.BufferGeometry<THREE.NormalBufferAttributes>, THREE.Material | THREE.Material[], THREE.Object3DEventMap>;
    createTileMaterial(tileInfo: Tile["info"], tileImage: Tile["image"]): THREE.Material;
    getMeshPolygonOffsetFactor(mesh: THREE.Mesh, zIndex?: number): number;
    updateTileMaterial(mesh: THREE.Mesh): void;
    /**
     * 更新所有mesh的材质,在设置overrideTileMaterialFunc后被调用
     *  @see overrideTileMaterialFunc
     * */
    updateAllMaterial(): void;
    _dispose(): void;
    _disposeThreeTile(threeData: ThreeTileData): void;
    _disposeMeshMaterial(mesh: THREE.Mesh): void;
    renderTerrainSkin(regl: any, terrainLayer: any, skinImages: any): void;
}
export {};
