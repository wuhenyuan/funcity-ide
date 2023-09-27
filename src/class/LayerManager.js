/* eslint-disable no-param-reassign */
/* eslint-disable max-classes-per-file */
/* eslint-disable no-unused-expressions */
/* eslint-disable class-methods-use-this */

const { maptalks } = window;
class LayerData {
  constructor(layer, children) {
    this.id = Math.random().toString(16).slice(2);
    this.label = layer.getId();
    this.layer = layer; // 指向真实的图层
    this.children = children;
    this.zIndex = layer.getZIndex();
    this.visible = layer.isVisible();
    return new Proxy(this, {
      get: (target, property) => target[property],
      set: (target, property, value) => {
        if (property === 'visible') {
          target.visible = value;
          try {
            target.layer.setOptions({ visible: value });
          } catch (error) {
            console.log('error', error);
          }
          return value;
        }
        if (property === 'zIndex') {
          target.zIndex = value;
          target.layer.setZIndex(value);
          return value;
        }
        return target[property];
      }
    });
  }
}

export default class LayerManager {
  constructor(map) {
    this.map = map;
    this.root = map.getLayer('group');
    if (!this.root) return undefined;

    this.list = [];
    // 插入底图
    // TODO 判空
    this.list.push(...this.generateLayerList(this.map.getBaseLayer()));
    // 遍历group图层
    this.list.push(...this.generateLayerList(this.map.getLayers()));
    // eslint-disable-next-line no-param-reassign
    map.layerManager = this;
    return this;
  }

  // 增加图层
  addLayer(layer) {
    if (this.root) {
      const rootData = this.list.find((element) => element.label === 'group');
      layer.setZIndex(rootData.children.at(-1).zIndex + 1);
      layer.addTo(this.root);
      const layerData = this.generateLayerList(layer);
      layerData && rootData.children.push(...layerData);
      return true;
    }
    return false;
  }

  generateLayerList(layers) {
    if (!layers || layers.length === 0) return [];
    let _layers;
    layers instanceof maptalks.Layer ? (_layers = [layers]) : (_layers = layers);
    const cache = [];
    _layers.forEach((layer) => {
      const data = new LayerData(layer, this.generateLayerList(layer.layers));
      cache.push(data);
    });
    return cache;
  }

  /**
   * 获取可见图层的id
   * @param {LayerData[]} layerList
   * @returns 图层id
   */
  checkVisible(layerList) {
    const data = layerList;
    const ids = [];
    if (data) {
      data.forEach((item) => {
        item.layer.isVisible() && ids.push(item.id);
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
