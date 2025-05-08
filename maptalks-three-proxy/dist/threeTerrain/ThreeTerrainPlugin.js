var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { getThreeLayerSceneAsync } from "../tools/getThreeLayerSceneAsync.js";
import * as maptalksgl from "maptalks-gl";
import * as THREE from "three";
class ThreeTerrainPlugin {
  constructor() {
    __publicField(this, "groupLayer");
    __publicField(this, "group", new THREE.Group());
    __publicField(this, "defaultMaterial", new THREE.MeshLambertMaterial({
      color: 16777215
    }));
    __publicField(this, "_emptyTexture", new THREE.Texture());
    __publicField(this, "threeLayer");
  }
  /**
   * 实现比较hack, 通过替换函数实现
   * 注入流程
   *  _injectGroupLayer > _injectTerrainLayer > {@link _injectPainter}  ◄─── 重点
   * @param threeLayer  如果有threeLayer 就直接挂载,否则需要自己挂载group或者调用 {@link attachToThreeLayer}
   */
  install(groupLayer, threeLayer) {
    this.groupLayer = groupLayer;
    this.threeLayer = threeLayer;
    if (threeLayer) {
      this.attachToThreeLayer(threeLayer);
    }
    this._injectGroupLayer(groupLayer);
    return this;
  }
  attachToThreeLayer(threeLayer) {
    getThreeLayerSceneAsync(threeLayer).then((scene) => {
      scene.add(this.group);
    });
  }
  _injectGroupLayer(groupLayer) {
    if (groupLayer._terrainLayer) {
      this._injectTerrainLayer(groupLayer._terrainLayer);
    } else {
      groupLayer.once("terrainlayercreated", (...args) => {
        this._injectTerrainLayer(groupLayer._terrainLayer);
      });
    }
  }
  _injectTerrainLayer(terrainLayer) {
    const terrainRenderer = terrainLayer.getRenderer();
    const source = {
      _deleteTerrainImage: terrainRenderer._deleteTerrainImage
    };
    const _deleteTerrainImage = (tileInfo, image) => {
      var _a;
      if ((_a = image.skin) == null ? void 0 : _a.threeTexture) {
        image.skin.threeTexture.dispose();
      }
      source._deleteTerrainImage.call(terrainRenderer, tileInfo, image);
    };
    Object.assign(terrainRenderer, {
      _deleteTerrainImage
    });
    if (terrainRenderer._painter) {
      this._injectPainter(terrainRenderer._painter);
    } else {
      terrainLayer.once("paintercreated", () => {
        this._injectPainter(terrainRenderer._painter);
      });
    }
  }
  /**  关键代码 替换 {@link TerrainPainter } 中的 Mesh 创建逻辑 */
  _injectPainter(painter) {
    const source = {
      createTerrainMesh: painter.createTerrainMesh,
      addTerrainImage: painter.addTerrainImage,
      deleteMesh: painter.deleteMesh,
      startFrame: painter.startFrame,
      delete: painter.delete
    };
    const createTerrainMesh = (tileInfo, terrainImage) => {
      var _a, _b;
      const { mesh: terrainGeo, image: heightTexture } = terrainImage;
      const {
        positions,
        texcoords,
        triangles,
        leftSkirtIndex,
        rightSkirtIndex,
        bottomSkirtIndex,
        numVerticesWithoutSkirts
      } = terrainGeo;
      const mesh = source.createTerrainMesh.call(painter, tileInfo, terrainImage);
      let geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      if (terrainGeo.triangles) {
        let index = terrainGeo.triangles;
        if (terrainGeo.triangles.buffer) {
          index = new Uint32Array(terrainGeo.triangles.buffer);
        }
        geometry.setIndex([...index]);
      }
      geometry.setAttribute("uv", new THREE.BufferAttribute(texcoords, 2));
      geometry.computeVertexNormals();
      const threeMesh = new THREE.Mesh(geometry, this.defaultMaterial.clone());
      threeMesh.receiveShadow = true;
      (_b = (_a = mesh.threeMesh) == null ? void 0 : _a.geometry) == null ? void 0 : _b.dispose();
      mesh.threeMesh = threeMesh;
      threeMesh.matrix.fromArray(mesh.localTransform);
      threeMesh.position.setFromMatrixPosition(threeMesh.matrix);
      threeMesh.scale.setFromMatrixScale(threeMesh.matrix);
      threeMesh.scale.z *= mesh._positionMatrix[10];
      threeMesh.rotation.setFromRotationMatrix(threeMesh.matrix);
      threeMesh.frustumCulled = false;
      mesh.threeMesh = threeMesh;
      return mesh;
    };
    const addTerrainImage = (tileInfo, tileImage) => {
      const mesh = tileImage.terrainMesh;
      if (mesh && mesh.geometry && tileImage.skin) {
        const threeMesh = mesh.threeMesh;
        const renderer = this.threeLayer.getRenderer().context;
        if (!tileImage.skin.threeTexture) {
          tileImage.skin.threeTexture = new THREE.Texture();
          tileImage.skin.threeTexture.offset.y = 1;
          tileImage.skin.threeTexture.repeat.y = -1;
        }
        const textureProperty = renderer.properties.get(tileImage.skin.threeTexture);
        textureProperty.__webglTexture = tileImage.skin.colorTex._texture.texture;
        threeMesh.material.map = tileImage.skin.threeTexture;
        this.group.add(threeMesh);
      }
    };
    const startFrame = () => {
      this.group.clear();
      source.startFrame.call(painter);
    };
    const endFrame = (context) => {
      painter.updateIBLDefines(painter.shader);
      let renderCount = 0;
      const uniforms = painter.getUniformValues();
      const fbo = painter._getRenderFBO(context);
      painter.shader.filter = context && context.sceneFilter;
      maptalksgl.ContextUtil.setIncludeUniformValues(uniforms, context);
      renderCount += painter.renderer.render(painter.shader, uniforms, painter._leafScene, fbo);
      return renderCount;
    };
    const deleteMesh = (terrainMesh) => {
      var _a, _b, _c, _d, _e;
      (_a = terrainMesh.threeMesh) == null ? void 0 : _a.removeFromParent();
      (_c = (_b = terrainMesh.threeMesh) == null ? void 0 : _b.geometry) == null ? void 0 : _c.dispose();
      (_e = (_d = terrainMesh.threeMesh) == null ? void 0 : _d.material) == null ? void 0 : _e.dispose();
      terrainMesh.threeMesh = void 0;
      source.deleteMesh.call(painter, terrainMesh);
    };
    const deleteFunc = () => {
      source.delete.call(painter);
      this.group.clear();
    };
    Object.assign(painter, {
      createTerrainMesh,
      deleteMesh,
      startFrame,
      addTerrainImage,
      endFrame,
      delete: deleteFunc
    });
  }
}
export {
  ThreeTerrainPlugin
};
