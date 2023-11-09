/* eslint-disable no-param-reassign */
/* eslint-disable no-unused-expressions */
/* eslint-disable class-methods-use-this */
/*
 * @Author: 苏东鹏
 * @Date: 2023-09-26 14:34:02
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-11-09 17:14:25
 * @Description: 图层管理器
 */

import Tools from '../../utils/Tools';
import GeometryData from './models/GeometryData';
import StyleData from './models/StyleData';
import LayerData from './models/LayerData';
import LayerLoader from './LayerLoader';
import GeojsonData from './models/GeoJsonData';

const { maptalks } = window;
const levelColor = ['#7f9aee', '#a281b9', '#c66985', '#e95050'];
export default class LayerManager {
  constructor(map) {
    this.map = map;
    this.root = map.getLayer('group');
    this.list = [];
    // 遍历group图层
    const list = this.generateLayerList(this.map.getLayers());
    if (list) this.list.push(...list);

    this.rootData = this.list.find((element) => element.label === 'group');
    this.loader = new LayerLoader(map, this);
    return this;
  }

  /**
   * 输出图层信息
   * @param {*} layerData
   * @param {*} level
   */
  static print(layerData, level = 0) {
    const _level = level;
    layerData.forEach((item) => {
      // eslint-disable-next-line no-console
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

  /**
   * 生成图层数据
   * @param {maptalks.Layer | maptalks.GroupGLLayer | maptalks.Layer[]  } layers 单个图层或者
   * @returns 列表形式，图层数据
   */
  generateLayerList(layers) {
    if (!layers || layers.length === 0) return undefined;
    let _layers;
    layers instanceof maptalks.Layer ? (_layers = [layers]) : (_layers = layers);
    const cache = [];
    _layers.forEach((layer) => {
      const data = new LayerData(layer, this.generateLayerList(layer.layers));
      data.content = this.generateContent(data);
      cache.push(data);
    });
    return cache;
  }

  generateContent(layerData) {
    const { _layer } = layerData;
    if (_layer instanceof maptalks.ThreeLayer) return undefined;
    const type = _layer.getJSONType();
    const handle = {
      GLTFLayer: () => {
        const geos = _layer.getGeometries();
        if (!geos || geos.length === 0) return undefined;
        return geos.map((geo, index) => {
          const id = geo.getId();
          if (!id) geo.setId(`geo_${Tools.generateRandom().slice(0, 5)}`);
          return new GeometryData(layerData, geo, index);
        });
      },
      VectorTileLayer: () => {
        const { style: styles } = _layer.getComputedStyle();
        if (!styles || styles.length === 0) return undefined;
        return styles
          .map((style, index) => {
            if (StyleData.isPass(style)) {
              return new StyleData(layerData, style, index);
            }
            return undefined;
          })
          .filter((item) => item !== undefined);
      },
      GeoJSONVectorTileLayer: () => [new GeojsonData(layerData)]
    };
    return handle[type] && handle[type]();
  }

  /**
   * //[ ] ==============================增加======================================
   */
  /**
   * 插入图层——末尾
   * @param {maptalks.Layer} layer
   * @returns boolean
   */
  push(layer) {
    // 绕过地面
    const tail = this.rootData.children.at(-2);
    if (this.root && layer) {
      tail ? layer.setZIndex(tail.zIndex + 1) : layer.setZIndex(0);
      layer.addTo(this.root);
      const layerData = this.generateLayerList(layer);
      layerData && this.rootData.children.push(...layerData);
      return true;
    }
    return false;
  }

  /**
   * 插入图层——队首
   * @param {maptalks.Layer} layer
   * @returns boolean
   */
  unshift(layer) {
    if (this.root) {
      // 获取index
      const insertIndex = this.rootData.children.at(0).zIndex;
      // 将新图层加入到group中
      layer.setZIndex(insertIndex);
      layer.addTo(this.root);
      // 构造图层数据，更新groupData
      const layerData = this.generateLayerList(layer);
      if (layerData) {
        this.rootData.children.forEach((item, index) => {
          item.zIndex = insertIndex + index + 1;
        });
        this.rootData.children.unshift(...layerData);
      }
      return true;
    }
    return false;
  }

  /**
   * 增加图层
   * @param { maptalks.Layer } layer 图层
   * @returns boolean
   */
  add(layer) {
    return this.push(layer);
  }

  /**
   * //[ ] ==============================删除======================================
   */
  remove(data) {
    if (data instanceof GeometryData) {
      this.removeGeometry(data.pid, data.id);
    }

    if (data instanceof LayerData) {
      this.removeLayer(data.id);
    }
    try {
      this.removeLayer(data);
    } catch (error) {
      console.log('error', error);
    }
  }

  /**
   *  删除图层 任意位置
   * @param {string | maptalks.Layer} _taget
   */
  removeLayer(target) {
    let _taget = target;
    if (target instanceof maptalks.Layer) _taget = target.getId();
    if (_taget && this.rootData) {
      const index = this.rootData.children.findIndex(
        (item) => item.label === _taget || item.id === _taget
      );
      if (index !== -1) {
        // 删除真实图册
        this.rootData.children[index]._layer.remove();
        // 数据层删除
        this.rootData.children.splice(index, 1);
        for (let i = index; i < this.rootData.children.length; i += 1) {
          this.rootData.children[i].zIndex -= 1;
        }
      }
    }
  }

  removeGeometry(pid, id) {
    const parentData = this.rootData.children.find((item) => item.id === pid);
    const index = parentData.content.findIndex((item) => item.id === id);
    if (index !== -1) {
      // 删除实例
      // const target = this.map
      //   .getLayer('group')
      //   .getLayer(parentData.label)
      //   .getGeometryById(parentData.content[index].label);
      // target.remove();
      parentData.content[index]._geometry.remove();

      // 数据层删除
      parentData.content.splice(index, 1);
      for (let i = index; i < parentData.content.length; i += 1) {
        parentData.content[i].zIndex -= 1;
      }
    }
  }

  /**
   * //[ ]==============================查询======================================
   */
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
        if (item.children || item.content) {
          const cache = this.checkVisible(item.children);
          ids.push(...cache);
        }
      });
    }
    return ids;
  }

  /**
   * 输出图层信息
   */
  log() {
    LayerManager.print(this.list);
  }

  /**
   * 用于判断是否可以拖拽进入图层， 结合ElementUI
   * @param {*} draggingNode
   * @param {*} dropNode
   * @param {*} type
   * @returns
   */
  allowDrop(draggingNode, dropNode, type) {
    const { target } = dropNode.data;
    const dropType = target._jsonType || target.type || target.getJSONType();
    if (['GroupGLLayer'].includes(dropType)) {
      return true;
    }
    return type !== 'inner';
  }

  // 通过id 查询图层
  findById(id) {
    let result = this.list.find((element) => element.label === id);
    if (result) {
      return result;
    }
    result = this.rootData.children.find((element) => element.label === id);
    return result;
  }

  /**
   * //[ ]==============================修改======================================
   */

  // 修改图层id
  // TODO 确保唯一性
  changeName(id, newId) {
    const target = this.findById(id);
    if (target) {
      target.label = `${newId}`;
    }
  }

  /**
   * //[ ]==============================复制======================================
   */
  copy(data) {
    let cache;
    if (data instanceof LayerData) {
      const layerType = data._layer.getJSONType();
      const id = data._layer.getId();
      try {
        cache = maptalks[layerType].fromJSON(Tools.copy(data._layer.toJSON()));
        cache.setId(Tools.iterativeId(id, this.rootData.children));
      } catch (error) {
        console.log('复制失败', error);
      }
      cache && this.add(cache);
      return true;
    }
    if (data instanceof GeometryData) {
      const parentData = this.rootData.children.find((item) => item.label === data.parent);
      const parentLayer = parentData._layer;
      const baseId = data.label;
      try {
        cache = parentLayer.getGeometryById(baseId).copy();
        cache.setId(Tools.iterativeId(baseId, parentData.content));
      } catch (error) {
        console.log('复制失败', error);
      }
      if (cache) {
        parentData.content.push(
          new GeometryData(parentData, cache, parentData.content.at(-1).zIndex + 1)
        );
        cache.addTo(parentLayer);
      }
    }
    return false;
  }
}
