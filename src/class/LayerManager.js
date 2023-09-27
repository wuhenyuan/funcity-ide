/* eslint-disable no-param-reassign */
/* eslint-disable max-classes-per-file */
/* eslint-disable no-unused-expressions */
/* eslint-disable class-methods-use-this */

const { maptalks } = window;

const levelColor = ['#7f9aee', '#a281b9', '#c66985', '#e95050'];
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
          return true;
        }
        if (property === 'zIndex') {
          target.zIndex = value;
          target.layer.setZIndex(value);
          return true;
        }
        return false;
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
    // [ ] 响应性待定
    this.rootData = this.list.find((element) => element.label === 'group');
    map.layerManager = this;
    return this;
  }

  static print(layerData, level = 0) {
    const _level = level;
    layerData.forEach((item) => {
      console.log(
        `%c ${item.label} %c ${item.zIndex} %c`,
        `background: #686868 ; padding: 1px; border-radius: 3px 0 0 3px;  color: #fff; margin-left: ${
          _level * 10
        }px`,
        `background:${
          _level >= levelColor.length ? levelColor[levelColor.length - 1] : levelColor[_level]
        } ; padding: 1px; border-radius: 0 3px 3px 0;  color: #fff`,
        'background:transparent'
      );
      if (item.children && item.children.length !== 0) {
        LayerManager.print(item.children, _level + 1);
      }
    });
  }

  // 插入图层——末尾
  push(layer) {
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

  // 插入图层——队首
  unshift(layer) {
    if (this.root) {
      // 获取index
      const rootData = this.list.find((element) => element.label === 'group');
      const insertIndex = rootData.children.at(0).zIndex;
      // 将新图层加入到group中
      layer.setZIndex(insertIndex);
      layer.addTo(this.root);
      // 构造图层数据，更新groupData
      const layerData = this.generateLayerList(layer);
      if (layerData) {
        rootData.children.forEach((item, index) => {
          item.zIndex = insertIndex + index + 1;
        });
        rootData.children.unshift(...layerData);
      }
      return true;
    }
    return false;
  }

  // 默认插入到队尾
  add(layer) {
    return this.push(layer);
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

  // TODO 删除图层 任意位置
  remove(labelOrId) {
    if (this.rootData) {
      const index = this.rootData.children.findIndex(
        (item) => item.label === labelOrId || item.id === labelOrId
      );
      if (index !== -1) {
        this.rootData.children[index].layer.remove();
        console.log('this.rootData.children', this.rootData.children);

        this.rootData.children.splice(index, 1);
        console.log('this.rootData.children', this.rootData.children);
        for (let i = index; i < this.rootData.children.length; i += 1) {
          this.rootData.children[i].zIndex -= 1;
        }
      }
    }
  }

  //  输出图层
  log() {
    LayerManager.print(this.list);
  }
}
