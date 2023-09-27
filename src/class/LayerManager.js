/* eslint-disable max-classes-per-file */
/* eslint-disable no-unused-expressions */
/* eslint-disable class-methods-use-this */

const { maptalks } = window;
class LayerData {
  constructor(layer, children) {
    this.id = Math.random().toString(16).slice(2);
    this.label = layer.getId();
    this.target = layer;
    this.children = children;
    this.zIndex = layer.getZIndex();
    return this;
  }
}

export default class LayerManager {
  constructor(map) {
    this.map = map;
    this.root = map.getLayer('group');
    if (!this.root) return undefined;

    this.list = [];
    // 插入底图
    this.list.push(...this.generateLayerList(this.map.getBaseLayer()));
    // 遍历group图层
    this.list.push(...this.generateLayerList(this.map.getLayers()));
    // eslint-disable-next-line no-param-reassign
    map.layerManager = this;
    return this;
  }

  // 增加图层
  addLayer(layer) {
    this.root && layer.addTo(this.root);
  }

  generateLayerList(layers) {
    if (!layers || layers.length === 0) return undefined;
    let _layers;
    layers instanceof maptalks.Layer ? (_layers = [layers]) : (_layers = layers);
    const cache = [];
    _layers.forEach((layer) => {
      const data = new LayerData(layer, this.generateLayerList(layer.layers));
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
