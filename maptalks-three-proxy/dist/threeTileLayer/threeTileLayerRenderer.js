var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { Point, renderer } from "maptalks-gl";
import * as THREE from "three";
const TILE_POINT = new Point(0, 0);
let geometry = new THREE.BufferGeometry();
const position = new Float32Array([0, 0, 0, 0, -1, 0, 1, 0, 0, 1, -1, 0]);
geometry.setAttribute("position", new THREE.BufferAttribute(position, 3));
const texCoords = new Uint8Array([0, 1, 0, 0, 1, 1, 1, 0]);
geometry.setAttribute("uv", new THREE.BufferAttribute(texCoords, 2));
geometry.setIndex([0, 1, 2, 2, 1, 3]);
geometry.computeVertexNormals();
class ThreeTileLayerRenderer extends renderer.TileLayerGLRenderer {
  constructor() {
    super(...arguments);
    __publicField(this, "group", new THREE.Group());
    __publicField(this, "eventMap", new THREE.EventDispatcher());
    /**tile mesh的模版材质 */
    __publicField(this, "defaultMaterial", new THREE.MeshBasicMaterial({
      color: "#ffffff",
      transparent: true
    }));
    __publicField(this, "_overrideMaterial");
    __publicField(this, "_threeDatas", /* @__PURE__ */ new Map());
  }
  /**
   * 用于覆盖tile mesh的材质函数, 设置这个函数以替换tile材质创建
   */
  get overrideTileMaterialFunc() {
    return this._overrideMaterial;
  }
  set overrideTileMaterialFunc(value) {
    this._overrideMaterial = value;
    this.updateAllMaterial();
  }
  /**
   * @override
   */
  onAdd() {
    super.onAdd();
  }
  /**
   * @override
   */
  onDrawTileStart(context, parentContext) {
    super.onDrawTileStart(context, parentContext);
    this.group.clear();
  }
  /**
   * @override
   */
  drawTile(tileInfo, tileImage, parentContext) {
    const map = this.getMap();
    if (!tileInfo || !map || !tileImage) {
      return;
    }
    if (!this.group.visible) {
      return;
    }
    const mesh = this.getOrCreateTileMesh(tileInfo, tileImage);
    this.group.add(mesh);
    if (this.getTileFadingOpacity(tileImage) < 1) {
      this.setToRedraw();
    } else {
      this.setCanvasUpdated();
    }
  }
  /**
   * @override
   */
  onDrawTileEnd(context, parentContext) {
    super.onDrawTileEnd(context, parentContext);
    this.eventMap.dispatchEvent({
      type: "onGroupBeforeRender",
      group: this.group
    });
  }
  /**
   * @override 创建tile时
   */
  consumeTile(tileImage, tileInfo) {
    let threeData = this.getOrCreateThreeData(tileImage);
    threeData.mesh ?? (threeData.mesh = this.createTileMesh(tileInfo, tileImage));
    return super.consumeTile(tileImage, tileInfo);
  }
  /**
   * @override 删除tile时
   */
  deleteTile(tile) {
    let threeData = this.getOrCreateThreeData(tile.image);
    this._disposeThreeTile(threeData);
    super.deleteTile(tile);
  }
  /**
   * @override 加载图片时
   */
  loadTileImage(tileImage, url) {
    const crossOrigin = this.layer.options["crossOrigin"];
    tileImage.crossOrigin = crossOrigin !== null ? crossOrigin : "";
    tileImage.src = url;
    let threeData = this.getOrCreateThreeData(tileImage);
    let texture = new THREE.Texture(tileImage);
    texture.minFilter = THREE.NearestFilter;
    threeData.texture = texture;
    const onload = () => {
      threeData.texture.needsUpdate = true;
      tileImage.removeEventListener("load", onload);
    };
    tileImage.addEventListener("load", onload);
  }
  /**
   * @override
   */
  onRemove() {
    super.onRemove();
    this._dispose();
  }
  getOrCreateThreeData(tileImage) {
    if (!this._threeDatas.has(tileImage)) {
      this._threeDatas.set(tileImage, { tileImage });
    }
    return this._threeDatas.get(tileImage);
  }
  /**性能更好,相对 @see {getOrCreateThreeData} 来说*/
  getMeshThreeData(mesh) {
    var _a;
    return (_a = mesh == null ? void 0 : mesh.userData) == null ? void 0 : _a["threeData"];
  }
  getOrCreateTileMesh(tileInfo, tileImage) {
    let threeData = this.getOrCreateThreeData(tileImage);
    threeData.mesh ?? (threeData.mesh = this.createTileMesh(tileInfo, tileImage));
    return threeData.mesh;
  }
  createTileMesh(tileInfo, tileImage) {
    const threeData = this.getOrCreateThreeData(tileImage);
    threeData.tileInfo = tileInfo;
    const { extent2d, offset } = tileInfo;
    const w = extent2d.xmax - extent2d.xmin;
    const h = extent2d.ymax - extent2d.ymin;
    const scale = tileInfo.res / this.getMap().getGLRes();
    const point = TILE_POINT.set(extent2d.xmin - offset[0], tileInfo.extent2d.ymax - offset[1]);
    const x = point.x * scale;
    const y = point.y * scale;
    const mesh = new THREE.Mesh(geometry);
    threeData.mesh = mesh;
    const altitude = Number(this.layer.options["altitude"]) || 0;
    mesh.name = tileInfo.id;
    mesh.position.set(x, y, altitude);
    mesh.scale.set(scale * w, scale * h, 1);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData ?? (mesh.userData = {});
    mesh.userData["threeData"] = threeData;
    mesh.material = this.createTileMaterial(tileInfo, tileImage);
    return mesh;
  }
  createTileMaterial(tileInfo, tileImage) {
    let threeData = this.getOrCreateThreeData(tileImage);
    const { mesh, texture } = threeData;
    let mat;
    if (this.overrideTileMaterialFunc) {
      mat = this.overrideTileMaterialFunc(threeData);
      mesh.material = mat;
    } else {
      mat = this.defaultMaterial.clone();
      mat.map = texture;
    }
    mat.polygonOffset = true;
    const zIndex = this.layer.getZIndex() || 0;
    mat.polygonOffsetFactor = this.getMeshPolygonOffsetFactor(mesh, zIndex);
    return mat;
  }
  getMeshPolygonOffsetFactor(mesh, zIndex = 0) {
    const { tileInfo } = this.getMeshThreeData(mesh);
    return 2 - tileInfo.z * 0.1 - zIndex;
  }
  updateTileMaterial(mesh) {
    var _a;
    const { tileInfo, tileImage } = this.getMeshThreeData(mesh);
    if (mesh.material instanceof THREE.Material) {
      (_a = mesh.material) == null ? void 0 : _a.dispose();
    }
    mesh.material = this.createTileMaterial(tileInfo, tileImage);
  }
  /**
   * 更新所有mesh的材质,在设置overrideTileMaterialFunc后被调用
   *  @see overrideTileMaterialFunc
   * */
  updateAllMaterial() {
    for (const data of this._threeDatas.values()) {
      if (!data.mesh) return;
      this.updateTileMaterial(data.mesh);
    }
  }
  _dispose() {
    this.group.clear();
    this._threeDatas.forEach((threeData) => {
      this._disposeThreeTile(threeData);
    });
    this._threeDatas.clear();
  }
  _disposeThreeTile(threeData) {
    const { mesh, texture, tileImage } = threeData;
    this.eventMap.dispatchEvent({ type: "onTileDestroy", tileData: threeData });
    this._disposeMeshMaterial(mesh);
    texture == null ? void 0 : texture.dispose();
    mesh == null ? void 0 : mesh.removeFromParent();
    this._threeDatas.delete(tileImage);
  }
  _disposeMeshMaterial(mesh) {
    let mat = mesh == null ? void 0 : mesh.material;
    if (mat instanceof THREE.Material) {
      mat.dispose();
    } else if (mat instanceof Array) {
      mat.forEach((e) => e.dispose());
    }
  }
  renderTerrainSkin(regl, terrainLayer, skinImages) {
    const tileSize = this.layer.getTileSize().width;
    const debug = terrainLayer.options["debug"];
    for (let i = 0; i < skinImages.length; i++) {
      const { tile, texture } = skinImages[i];
      if (!tile.image) {
        continue;
      }
      const canvas = document.createElement("canvas");
      skinImages[i].canvas = canvas;
      canvas.width = tileSize;
      canvas.height = tileSize;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(tile.image, 0, 0);
      if (debug) {
        const { x, y, z } = tile.info;
      }
      texture({
        data: canvas,
        width: tileSize,
        height: tileSize,
        flipY: true,
        min: "linear mipmap linear",
        mag: "linear"
      });
    }
  }
}
export {
  ThreeTileLayerRenderer
};
