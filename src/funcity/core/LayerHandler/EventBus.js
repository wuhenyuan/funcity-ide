/*
 * @Description: 事件总线
 * @Author: Liu
 * @Date: 2024-05-21 16:57:26
 * @LastEditors: Liu
 * @LastEditTime: 2024-05-28 17:37:49
 */
// eslint-disable-next-line import/no-cycle
import { TransformControls } from 'three/examples/jsm/controls/TransformControls';
import { Raycaster, Vector2 } from '../../lib/three144';
import { eventEmit } from '../eventHandle/eventHandle';

export default class EventBus {
  constructor(threeLayer, onOnceClick) {
    this.layer = threeLayer;
    this.onOnceClick = onOnceClick;
    this.renderer = threeLayer.getThreeRenderer();
    this.scene = this.layer.getScene();
    this.raycaster = new Raycaster();
    this.camera = threeLayer.getCamera();
    this.activeInfo = null;
    this.transformControls = new TransformControls(
      this.camera,
      document.querySelector('.maptalks-canvas-layer')
    );
    // this.transformControls = new TransformControls(this.camera, window.viewer.document);
    this.transformControls.enabled = false;
    this.transformControls.addEventListener('change', () => this.render());
    // this.transformControls.addEventListener('mouseOver-changed', () => {
    //   this.transformControls.enabled = false;
    // });
    this.transformControls.addEventListener('mouseOn', () => {
      this.transformControls.enabled = true;
    });
    this.transformControls.addEventListener('mouseUp', () => {
      this.transformControls.enabled = false;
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
      this.activeMeshChose();
    });
  }

  updateRaycasterAndMeshes() {
    this.initMeshes();
    this.raycaster.setFromCamera(this.pointer, this.camera);
  }

  activeMeshChose() {
    if (!this.canChose) return;
    this.updateRaycasterAndMeshes();
    const intersects = this.raycaster.intersectObjects(this.meshes);
    if (intersects[0]) {
      const { id, layertype, name, userData } = intersects[0].object;
      if (layertype === 'modelLayer') {
        this.transformControls.attach(intersects[0].object.parent.parent);
      }
      this.activeInfo = {
        id,
        name: layertype === 'modelLayer' ? intersects[0].object.parent.parent.name : name,
        options: userData
      };
      eventEmit('sendInfo', this.activeInfo);
      this.onOnceClick(this.activeInfo);
    } else {
      this.transformControls.detach();
    }
  }

  pointLineChose() {
    eventEmit('sendInfo', this.activeInfo);
    this.onOnceClick(this.activeInfo);
  }
}
