import { ThreeLayer } from 'maptalks.three';
import * as maptalksgl from "maptalks-gl";
import * as THREE from "three";
export declare class ThreeTerrainPlugin {
    groupLayer: maptalksgl.GroupGLLayer;
    group: THREE.Group<THREE.Object3DEventMap>;
    defaultMaterial: THREE.Material;
    _emptyTexture: THREE.Texture;
    threeLayer: ThreeLayer;
    /**
     * 实现比较hack, 通过替换函数实现
     * 注入流程
     *  _injectGroupLayer > _injectTerrainLayer > {@link _injectPainter}  ◄─── 重点
     * @param threeLayer  如果有threeLayer 就直接挂载,否则需要自己挂载group或者调用 {@link attachToThreeLayer}
     */
    install(groupLayer: maptalksgl.GroupGLLayer, threeLayer: ThreeLayer): this;
    attachToThreeLayer(threeLayer: ThreeLayer): void;
    _injectGroupLayer(groupLayer: any): void;
    _injectTerrainLayer(terrainLayer: any): void;
    /**  关键代码 替换 {@link TerrainPainter } 中的 Mesh 创建逻辑 */
    _injectPainter(painter: any): void;
}
