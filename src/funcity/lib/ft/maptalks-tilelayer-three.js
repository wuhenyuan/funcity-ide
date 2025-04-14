var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) =>
  key in obj
    ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value })
    : (obj[key] = value);
var __publicField = (obj, key, value) =>
  __defNormalProp(obj, typeof key !== 'symbol' ? key + '' : key, value);
import { Point, renderer, TileLayer } from 'maptalks-gl';
import * as THREE from 'three';
const TILE_POINT = new Point(0, 0);
let geometry = new THREE.BufferGeometry();
const position = new Float32Array([0, 0, 0, 0, -1, 0, 1, 0, 0, 1, -1, 0]);
geometry.setAttribute('position', new THREE.BufferAttribute(position, 3));
const texCoords = new Uint8Array([0, 1, 0, 0, 1, 1, 1, 0]);
geometry.setAttribute('uv', new THREE.BufferAttribute(texCoords, 2));
geometry.setIndex([0, 1, 2, 2, 1, 3]);
geometry.computeVertexNormals();
new THREE.TextureLoader();
class TileLayerThreeRenderer extends renderer.TileLayerGLRenderer {
  constructor() {
    super(...arguments);
    __publicField(this, 'group', new THREE.Group());
    __publicField(this, 'OverrideDefaultMaterial', null);
    __publicField(this, '_textureCache', /* @__PURE__ */ new WeakMap());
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
    const mesh = this.loadTileMesh(tileInfo, tileImage);
    const material = this.createTileMaterial(tileInfo, tileImage);
    mesh.material = material;
    this.group.add(mesh);
    if (this.getTileFadingOpacity(tileImage) < 1) {
      this.setToRedraw();
    }
  }
  /**
   * @override
   */
  onDrawTileEnd(context, parentContext) {
    super.onDrawTileEnd(context, parentContext);
  }
  loadTileMesh(tileInfo, tileImage) {
    tileImage.mesh ?? (tileImage.mesh = this.createTileMesh(tileInfo, tileImage));
    return tileImage.mesh;
  }
  createTileMesh(tileInfo, tileImage) {
    const { extent2d, offset } = tileInfo;
    const w = extent2d.xmax - extent2d.xmin;
    const h = extent2d.ymax - extent2d.ymin;
    const scale = tileInfo.res / this.getMap().getGLRes();
    const point = TILE_POINT.set(extent2d.xmin - offset[0], tileInfo.extent2d.ymax - offset[1]);
    const x = point.x * scale;
    const y = point.y * scale;
    const mesh = new THREE.Mesh(geometry);
    mesh.name = tileInfo.id;
    const altitude = Number(this.layer.options['altitude']) || 0;
    mesh.position.set(x, y, altitude);
    mesh.scale.set(scale * w, scale * h, 1);
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    return mesh;
  }
  createTileMaterial(tileInfo, tileImage) {
    let mat;
    let texture = this.loadTileTexture(tileImage);
    if (this.OverrideDefaultMaterial) {
      mat = this.OverrideDefaultMaterial(new THREE.Texture(), tileInfo, tileImage);
    } else {
      mat = new THREE.MeshLambertMaterial({
        color: '#ffffff',
        // depthWrite:true,
        map: texture,
        // emissive: '#ffffff',
        // emissiveMap: texture,
        polygonOffset: true,
        polygonOffsetFactor: -tileInfo.z * 0.1
      });
    }
    return mat;
  }
  loadTileTexture(tileImage) {
    return tileImage.threeTexture;
  }
  loadTileImage(tileImage, url) {
    const crossOrigin = this.layer.options['crossOrigin'];
    tileImage.crossOrigin = crossOrigin !== null ? crossOrigin : '';
    tileImage.src = url;
    let orginalOnLoad = tileImage.onload;
    tileImage.onload = (...e) => {
      texture.needsUpdate = true;
      orginalOnLoad.call(...e);
    };
    let texture = new THREE.Texture();
    texture.image = tileImage;
    tileImage.threeTexture = texture;
  }
}
TileLayer.registerRenderer('gl', TileLayerThreeRenderer);
export { TileLayerThreeRenderer };
