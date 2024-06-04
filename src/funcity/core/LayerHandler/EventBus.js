/*
 * @Description: 事件总线
 * @Author: Liu
 * @Date: 2024-05-21 16:57:26
 * @LastEditors: Liu
 * @LastEditTime: 2024-05-28 17:37:49
 */
import { EventEmitter } from 'events';
// eslint-disable-next-line import/no-cycle
import { Raycaster, Vector2 } from '@/funcity';
import { TransformControls } from 'three/examples/jsm/controls/TransformControls';

export default class EventBus extends EventEmitter {
  constructor(threeLayer) {
    super();
    this.layer = threeLayer;
    this.renderer = threeLayer.getThreeRenderer();
    this.scene = this.layer.getScene();
    this.raycaster = new Raycaster();
    this.camera = threeLayer.getCamera();
    this.activeInfo = null;
    this.transformControls = new TransformControls(this.camera, this.renderer.domElement);
    this.transformControls.addEventListener('change', () => this.render());
    this.transformControls.addEventListener('dragging-changed', (event) => {
      this.layer.map.configs.dragPitch = event.value;
      this.layer.map.configs.dragRotate = event.value;
      this.layer.map.configs.dragRotatePitch = event.value;
    });
    this.transformControls.setSize(50);
    this.scene.add(this.transformControls);
    this.initPointer();
    this.render();
  }

  render() {
    requestAnimationFrame(this.render.bind(this));
    this.renderer.render(this.scene, this.camera);
  }

  emitEvent(type, callback) {
    const eventList = {
      switchMesh: () => {
        this.activeMeshChose(callback);
      },
      switchPointLine: () => {
        this.pointLineChose(callback);
      }
    };
    eventList[type](callback);
  }

  initMeshes() {
    this.meshes = [];
    this.scene.children.forEach((child) => {
      if (child.isMesh && child.visible) {
        this.meshes.push(child);
      } else if (
        child.isGroup &&
        (child.name === 'ocean' || child.name === '模型') &&
        child.visible
      ) {
        this.meshes.push(child.children[0]);
      }
    });
  }

  initPointer() {
    document.addEventListener('mousedown', (event) => {
      this.downX = (event.clientX / window.innerWidth) * 2 - 1;
      this.downY = -(event.clientY / window.innerHeight) * 2 + 1;
    });
    document.addEventListener('mouseup', (event) => {
      this.pointer = new Vector2();
      this.pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      this.pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;
      this.canChose =
        this.downX === this.pointer.x &&
        this.downY === this.pointer.y &&
        event.target.tagName === 'CANVAS';
    });
  }

  updateRaycasterAndMeshes() {
    this.initMeshes();
    this.raycaster.setFromCamera(this.pointer, this.camera);
  }

  activeMeshChose(callback) {
    if (!this.canChose) return;
    this.updateRaycasterAndMeshes();
    const intersects = this.raycaster.intersectObjects(this.meshes);
    if (intersects[0]) {
      const { id, layertype, name, userData } = intersects[0].object;
      if (layertype === 'modelLayer') {
        this.transformControls.attach(intersects[0].object);
      }
      this.activeInfo = {
        id,
        name: layertype === 'modelLayer' ? intersects[0].object.parent.parent.name : name,
        options: userData
      };
    } else this.transformControls.detach();
    if (callback) callback();
    console.log(this.activeInfo);
  }

  pointLineChose(callback) {
    if (callback) callback();
    console.log(this.activeInfo);
  }
}
