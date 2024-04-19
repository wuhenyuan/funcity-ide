/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2024-03-25 15:22:49
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-04-19 15:14:16
 * @FilePath: \funcity-ide\src\funcity\core\LayerHandler\ModelLayer.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import Model from '../entity/model/Model';

export default class ModelLayer {
  constructor(viewer) {
    this.viewer = viewer;
    this.resource = {};
  }

  initLayerByConfig(config) {
    const { url, id, enable } = config;
    if (!url || !id) throw new Error('no dataSource or no id provided!');
    const model = new Model(this.viewer, config);
    this.viewer.threeLayer.addMesh(model);
    this.resource[id] = model;
    this.toggle(id, enable);
  }

  fitExtent(config) {
    const { position } = config.rightSideOptions;
    if (!position) return;
    this.viewer.map.setView({
      bearing: -0.9790000000004966,
      center: [position[0], position[1]],
      pitch: 45.30000000000015,
      zoom: 15
    });
  }

  update(id, key, val) {
    const curLayer = this.resource[id];
    if (!curLayer) return;
    curLayer.update(key, val);
  }

  toggle(id, isBool) {
    if (isBool) {
      this.viewer.threeLayer.addMesh(this.resource[id]);
    } else {
      this.viewer.threeLayer.removeMesh(this.resource[id]);
    }
  }

  remove(id) {
    const model = this.resource[id];
    if (!model) return;
    this.viewer.threeLayer.removeMesh(model);
    this.resource[id].destroy();
    delete this.resource[id];
  }
}
