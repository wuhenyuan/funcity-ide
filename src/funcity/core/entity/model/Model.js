/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2024-03-25 14:52:03
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-03-26 09:40:43
 * @FilePath: \funcity-ide\src\funcity\core\entity\model\Model.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import * as THREE from 'three';
import { BaseObject } from 'maptalks.three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader';
import { setMinioUrl } from '../../../config';

export default class Model extends BaseObject {
  constructor(viewer, options) {
    super();
    // Initialize internal configuration
    this._initOptions(options);
    this.viewer = viewer;

    this._createGroup();
    this.loadModel();
  }

  loadModel() {
    const loader = new GLTFLoader();
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('three/examples/jsm/libs/draco/');
    loader.setDRACOLoader(dracoLoader);

    const { url, id, name, enable } = this.options;
    const { position, scale, rotation } = this.options.rightSideOptions;
    loader.load(setMinioUrl(url, this.viewer.baseUrl), (model) => {
      const child = model.scene;
      child.visible = !!enable;
      child.name = name;
      child.cid = id;
      this.getObject3d().add(child);

      this.setScale(scale);
      this.setRotation(rotation);
      this.setPosition(position);
    });
  }

  setPosition(position) {
    const height = this.viewer.threeLayer.altitudeToVector3(position[2], position[2]).x;
    const p = this.viewer.threeLayer.coordinateToVector3([position[0], position[1]]);
    this.object3d.position.set(p.x, p.y, height);
  }

  setScale(scale) {
    this.object3d.scale.set(...scale);
  }

  setRotation(rotation) {
    this.object3d.rotation.set(...rotation.map((v) => THREE.MathUtils.degToRad(v)));
  }

  update(key, val) {
    console.log(key, val);
    switch (key) {
      case 'position':
        this.setPosition(val);
        break;
      case 'scale':
        this.setScale(val);
        break;
      case 'rotation':
        this.setRotation(val);
        break;
      default:
        break;
    }
  }

  toggle(isBool) {
    this.object3d.visible = !!isBool;
  }

  destroy() {
    // 从场景中移除模型
    // this.viewer.threeLayer.getScene().remove(this.object3d);
    this.object3d.remove();
    // 清除材质和纹理
    this.object3d.traverse((child) => {
      if (child.isMesh) {
        const mesh = child;
        if (mesh.material.isMaterial) {
          mesh.material.dispose();
        }
        if (mesh.geometry) {
          mesh.geometry.dispose();
        }
      }
    });

    // 将模型设置为null，避免内存泄漏
    this.object3d = null;
  }
}
