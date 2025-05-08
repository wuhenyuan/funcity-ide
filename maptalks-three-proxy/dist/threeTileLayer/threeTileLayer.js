import { TileLayer } from "maptalks-gl";
import { ThreeTileLayerRenderer } from "./threeTileLayerRenderer.js";
import { getThreeLayerSceneAsync } from "../tools/getThreeLayerSceneAsync.js";
class ThreeTileLayer extends TileLayer {
  /**
   * 事件列表 @see {@link EventMap}
   */
  get eventMap() {
    return this.getRenderer().eventMap;
  }
  /**所有tile three对象的根节点 */
  get group() {
    return this.getRenderer().group;
  }
  getRenderer() {
    return super.getRenderer();
  }
  addToThreeLayer(threeLayer) {
    getThreeLayerSceneAsync(threeLayer).then((scene) => {
      scene.add(this.group);
    });
  }
  setZIndex(zIndex) {
    var _a;
    const renderer = this.getRenderer();
    if (renderer) {
      for (const data of renderer._threeDatas.values()) {
        if (data.mesh && ((_a = data.mesh) == null ? void 0 : _a.material)) {
          data.mesh.material.polygonOffsetFactor = renderer.getMeshPolygonOffsetFactor(data.mesh, zIndex);
        }
      }
    }
    return super.setZIndex(zIndex);
  }
}
ThreeTileLayer.registerRenderer("gl", ThreeTileLayerRenderer);
export {
  ThreeTileLayer
};
