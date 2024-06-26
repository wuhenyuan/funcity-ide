/*
 * @Description: 事件总线
 * @Author: Liu
 * @Date: 2024-05-21 16:57:26
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-06-26 16:36:17
 */
import { Raycaster, Vector2, Vector3 } from '../../lib/three144';
import { eventEmit, addEventListener } from '../eventHandle/eventHandle';
import TransformControl from '../../effects/transformControls';

export default class EventBus {
  constructor(threeLayer) {
    this.layer = threeLayer;
    this.renderer = threeLayer.getThreeRenderer();
    this.scene = this.layer.getScene();
    this.raycaster = new Raycaster();
    this.camera = threeLayer.getCamera();
    this.activeInfo = null;
    this.transformControls = new TransformControl(
      this.camera,
      this.layer,
      document.querySelector('.maptalks-canvas-layer') ||
        document.querySelector('.ftcity-canvas-layer')
    );
    this.transformControls.controls.enabled = false;
    // this.transformControls.controls.addEventListener('change', () => this.render());
    this.transformControls.controls.addEventListener('dragging-changed', (event) => {
      window.viewer.map.options.draggable = !event.value;
    });
    this.transformControls.controls.addEventListener('mouseUp', () => {
      const position = new Vector3();
      position.copy(
        window.viewer.threeLayer.vector3ToCoordinate(
          this.transformControls.controls.object.position
        )
      );
      position.z = this.transformControls.controls.object.position.z;
      eventEmit('modelMove', position);
    });
    this.transformControls.setSize(50);
    this.layer.addMesh(this.transformControls);
    this.initPointer();
    // this.render();
    this.initListener();
  }

  render() {
    // requestAnimationFrame(this.render.bind(this));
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
        (event.target.tagName === 'CANVAS' || event.target.className === 'maptalks-canvas-layer');
      this.initMeshes();
      this.activeMeshChose();
    });
  }

  initListener() {
    // 左侧菜单点击事件
    addEventListener('layerClick', (res) => {
      this.meshes.forEach((mesh) => {
        if (res.id === mesh.cid && res.type === 'ModelLayer') {
          this.transformControls.controls.enabled = true;
        } else {
          this.transformControls.controls.detach();
        }
      });
    });
  }

  static getParentObject(mesh) {
    // eslint-disable-next-line consistent-return
    const find = (m) => {
      if (!m.parent) return m;
      if (m.parent && m.parent.type === 'Scene') {
        return m;
      }
      return find(m.parent);
    };
    return find(mesh);
  }

  activeMeshChose() {
    if (!this.canChose) return;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const intersects = this.raycaster.intersectObjects(this.meshes);
    if (intersects[0]) {
      const parentMesh = EventBus.getParentObject(intersects[0].object);
      const { id, layertype, name, userData } = intersects[0].object;
      if (layertype === 'modelLayer') {
        this.transformControls.controls.attach(parentMesh);
        this.transformControls.controls.enabled = true;
      }
      this.activeInfo = {
        id,
        name: layertype === 'modelLayer' ? parentMesh.name : name,
        options: userData
      };
      eventEmit('sendInfo', this.activeInfo);
    } else this.transformControls.controls.detach();
  }

  pointLineChose() {
    eventEmit('sendInfo', this.activeInfo);
  }
}
