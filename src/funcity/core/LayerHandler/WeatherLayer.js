/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2024-10-10 11:45:48
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-10-10 18:39:12
 * @FilePath: \funcity-ide\src\funcity\core\LayerHandler\WeatherLayer.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
/* eslint-disable prefer-destructuring */
import * as THREE from 'three';
import Weather from '../../effects/weather';

/**
 * WeatherLayer 类用于在地图中管理天气云层的添加、更新、显示和移除。该类支持加载自定义配置的雨、雪
 */
class WeatherLayer {
  /**
   * 创建一个 WeatherLayer 实例。
   * @param {Object} viewer - funcity.viewer
   */
  constructor(viewer) {
    this.viewer = viewer;
    this.resource = {};
  }

  initLayerByConfig(config) {
    const { id, enable } = config;
    if (!id) throw new Error('no dataSource or no id provided!');
    const options = {
      ...config,
      ...config.rightSideOptions
    };
    const weather = new Weather(options, this.viewer.threeLayer);
    this.viewer.threeLayer.addMesh(weather);
    this.resource[id] = weather;
    this.toggle(id, enable);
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
    model.remove();
    this.viewer.threeLayer.removeMesh(model);
    delete this.resource[id];
  }

  getEntityById(id) {
    return this.resource[id];
  }
}

export default WeatherLayer;
