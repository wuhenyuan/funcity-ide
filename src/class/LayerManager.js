/* eslint-disable max-classes-per-file */
/* eslint-disable no-unused-expressions */
/* eslint-disable class-methods-use-this */
class LayerData {
  constructor(layer, children) {
    this.id = Math.random().toString(16).slice(2);
    this.label = layer.getId();
    this.target = layer;
    this.children = children;
    return this;
  }
}

export default class LayerManager {
  constructor(map) {
    this.map = map;
    this.root = map.getLayer('group');
    if (!this.root) return undefined;

    this.layerList = [];
    this.layerList.push(...this.generateLayerTreeData(this.map.getLayers()));

    return this;
  }

  // 增加图层
  addLayer(layer) {
    this.root && layer.addTo(this.root);
  }

  generateLayerTreeData(layers) {
    if (!layers || layers.length === 0) return undefined;
    const cache = [];
    layers.forEach((layer) => {
      const data = new LayerData(layer, this.generateLayerTreeData(layer.layers));
      cache.push(data);
    });
    return cache;
  }

  checkVisible(layerList) {
    const data = layerList;
    const ids = [];
    if (data) {
      data.forEach((item) => {
        item.target.isVisible() && ids.push(item.id);
        if (item.children) {
          const cache = this.checkVisible(item.children);
          ids.push(...cache);
        }
      });
    }
    return ids;
  }

  allowDrop(draggingNode, dropNode, type) {
    const { target } = dropNode.data;
    const dropType = target._jsonType || target.type || target.getJSONType();
    if (['GroupGLLayer'].includes(dropType)) {
      return true;
    }
    return type !== 'inner';
  }

  // 删除图层 重排序
}
