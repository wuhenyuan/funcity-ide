/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2024-03-25 15:22:49
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-08-29 10:52:23
 * @FilePath: \funcity-ide\src\funcity\core\LayerHandler\ModelLayer.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import * as THREE from 'three';
import Model from '../entity/model/Model';

/**
 * ModelLayer 类用于管理三维模型层的加载、显示、更新以及移除操作。该类允许通过配置来初始化模型，并支持在地图视图中动态操作三维模型的显示状态和位置。
 */
class ModelLayer {
  /**
   * 创建一个 ModelLayer 实例。
   * @param {Object} viewer - funcity.viewer
   */
  constructor(viewer) {
    this.viewer = viewer;
    this.resource = {};
  }

  /**
   * 通过配置初始化三维模型层，并将其添加到地图的threeLayer图层中。
   * @param {Object} config - 三维模型层的配置对象。
   * @example
   * {
   *   url: 'path/to/model.file',  // 模型文件路径
   *   id: 'model-id',             // 图层ID
   *   enable: true                // 是否启用图层
   * }
   */
  initLayerByConfig(config) {
    const { url, id, enable } = config;
    if (!url || !id) throw new Error('no dataSource or no id provided!');
    const model = new Model(this.viewer, config);
    this.viewer.threeLayer.addMesh(model);
    this.resource[id] = model;
    this.toggle(id, enable);
  }

  copyLayerByConfig(config) {
    const { index, newIndex } = config;
    const currentModelConfig = this.resource[index].layerconfig;
    currentModelConfig.id = newIndex;
    Object.assign(currentModelConfig.rightSideOptions, config);
    const model = new Model(this.viewer, currentModelConfig);
    this.viewer.threeLayer.addMesh(model);
    this.resource[newIndex] = model;
    this.toggle(newIndex, currentModelConfig.enable);
  }

  /**
   * 调整视图以适应三维模型层的范围。
   * @param {Object} config - 三维模型层的配置对象。
   */
  fitExtent(config) {
    // 拿到三维物体
    const model = this.resource[config.id];
    const box = new THREE.Box3().setFromObject(model.object3d);
    // 获取包围盒的中心和大小
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    // 计算包围盒的经纬度范围
    const bounds = {
      southwest: [center.x - size.x / 2, center.y - size.y / 2],
      northeast: [center.x + size.x / 2, center.y + size.y / 2]
    };
    const southwestCoord = this.viewer.threeLayer.vector3ToCoordinate(bounds.southwest);
    const northeastCoord = this.viewer.threeLayer.vector3ToCoordinate(bounds.northeast);
    const extent = {
      xmin: southwestCoord.x,
      ymin: southwestCoord.y,
      xmax: northeastCoord.x,
      ymax: northeastCoord.y
    };

    this.viewer.map.setView({
      bearing: -0.9790000000004966,
      pitch: 45.30000000000015,
      zoom: 15
    });
    this.viewer.map.fitExtent(extent, -1);
  }

  /**
   * 更新指定三维模型层的属性。
   * @param {string} id - 图层的 ID。
   * @param {string} key - 需要更新的属性名称。
   * @param {*} val - 需要更新的属性值。
   */
  update(id, key, val) {
    const curLayer = this.resource[id];
    if (!curLayer) return;
    curLayer.update(key, val);
  }

  getEntityById(id) {
    return this.resource[id];
  }

  /**
   * 显示或隐藏指定的三维模型层。
   * @param {string} id - 图层的 ID。
   * @param {boolean} isBool - 是否显示图层。
   */
  toggle(id, isBool) {
    if (isBool) {
      this.viewer.threeLayer.addMesh(this.resource[id]);
    } else {
      this.viewer.threeLayer.removeMesh(this.resource[id]);
    }
  }

  /**
   * 移除指定的三维模型层。
   * @param {string} id - 图层的 ID。
   */
  remove(id) {
    const model = this.resource[id];
    if (!model) return;
    this.viewer.threeLayer.removeMesh(model);
    this.resource[id].destroy();
    delete this.resource[id];
  }
}

export default ModelLayer;
