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
// import { TransformControls } from 'three/examples/jsm/controls/TransformControls';
import * as THREE from 'three';
import * as maptalks from '@maptalks/gl-layers';
import store from '../../../store/modules/active';

window.mts = maptalks;

export default class EventBus extends EventEmitter {
  constructor(threeLayer) {
    super();
    this.layer = threeLayer;
    this.renderer = threeLayer.getThreeRenderer();
    this.scene = this.layer.getScene();
    this.raycaster = new Raycaster();
    this.camera = threeLayer.getCamera();
    this.prevName = null;
    this.activeTag = null;
    this.activeName = null;
    // this.transformControls = new TransformControls(this.camera, this.renderer.domElement);
    // this.transformControls.addEventListener('change', () => this.render());
    // this.transformControls.addEventListener('dragging-changed', (event) => {
    //   this.layer.map.configs.dragging = event.value;
    //   // this.layer.map.configs.dragging = event.value;
    //   // this.layer.map.configs.dragging = event.value;
    // });
    this.treeLayerArray = document.getElementsByClassName('node-label');
    this.init();
    this.render();
  }

  render() {
    requestAnimationFrame(this.render.bind(this));
    this.renderer.render(this.scene, this.camera);
  }

  init() {
    this.geometry = new THREE.BoxGeometry(1, 1, 1);
    this.material = new THREE.MeshBasicMaterial({ color: 0xffff00 });
    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.position.set(152065.86468852623, 58213.65610251853, 1.7078430346316762);
    this.scene.add(this.mesh);
    // this.transformControls.attach(this.mesh);
    // this.transformControls.setSize(50);
    // this.scene.add(this.transformControls);
    this.choseMeshes();
  }

  choseMeshes() {
    document.addEventListener('mousedown', (event) => {
      this.downX = (event.clientX / window.innerWidth) * 2 - 1;
      this.downY = -(event.clientY / window.innerHeight) * 2 + 1;
    });
    document.addEventListener('mouseup', (event) => {
      const pointer = new Vector2();
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;
      if (
        this.downX === pointer.x &&
        this.downY === pointer.y &&
        event.target.tagName === 'CANVAS'
      ) {
        const objects = [];
        this.scene.children.forEach((child) => {
          if (child.isMesh) {
            objects.push(child);
          } else if (child.isGroup && (child.name === 'ocean' || child.name === '模型')) {
            objects.push(child.children[0]);
          }
        });
        this.raycaster.setFromCamera(pointer, this.camera);
        const intersects = this.raycaster.intersectObjects(objects);
        if (intersects[0]) this.meshChose(intersects[0].object);
      }
    });
  }

  meshChose(active) {
    const arr = [...this.treeLayerArray];
    this.prevName = store.state.layerActive.name;
    if (active.type === 'Water' || active.name === '建筑' || active.name === '绿地') {
      this.activeTag = arr.find((item) => item.innerText === active.name);
    } else {
      this.activeTag = arr.find((item) => Number(item.id) === active.parent.parent.cid);
      // this.transformControls.attach(active);
    }
    this.activeName = this.activeTag.innerText;
    if (this.prevName !== this.activeName) {
      this.activeTag.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    }
    this.emitOptions(active);
  }

  layerChose(active) {
    const arr = [...this.treeLayerArray];
    this.prevName = store.state.layerActive.name;
    if (active && active.name) {
      this.activeTag = arr.find((item) => item.innerText === active.name);
    } else {
      this.activeTag = arr.find((item) => item.id === active.layer);
    }
    this.activeName = this.activeTag.innerText;
    if (this.prevName !== this.activeName) {
      this.activeTag.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    }
    this.emitOptions(active);
  }

  emitOptions(target) {
    if (target) {
      this.emit('click', {
        model: target,
        options: store.state.layerActive
      });
    }
  }
}
