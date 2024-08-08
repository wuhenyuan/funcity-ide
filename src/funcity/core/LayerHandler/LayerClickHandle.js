/*
 * @Description: 事件总线
 * @Author: Liu
 * @Date: 2024-05-21 16:57:26
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-08-08 10:47:40
 */
import { debounce } from 'lodash';
import { Raycaster, Vector2, Vector3 } from '../../lib/three144';
import { eventEmit, addEventListener } from '../eventHandle/eventHandle';
import TransformControl from '../../effects/transformControls';

export default class LayerClickHandle {
  constructor(viewer) {
    this.viewer = viewer;
    const curview = viewer;
    this.layer = viewer.threeLayer;
    this.renderer = viewer.threeLayer.getThreeRenderer();
    this.scene = this.layer.getScene();
    this.raycaster = new Raycaster();
    this.camera = viewer.threeLayer.getCamera();
    this.activeInfo = null;
    this.transformControls = new TransformControl(
      this.camera,
      this.layer,
      document.querySelector('.maptalks-canvas-layer') ||
        document.querySelector('.ftcity-canvas-layer')
    );
    this.transformControls.controls.enabled = false;
    this.transformControls.controls.addEventListener('dragging-changed', (event) => {
      curview.map.options.draggable = !event.value;
    });
    this.transformControls.controls.addEventListener('mouseUp', () => {
      const position = new Vector3();
      position.copy(
        viewer.threeLayer.vector3ToCoordinate(this.transformControls.controls.object.position)
      );
      position.z = this.transformControls.controls.object.position.z;
      eventEmit('modelMove', position);
    });
    this.transformControls.setSize(50);
    this.layer.addMesh(this.transformControls);
    this._initMouseEvent();
    this.initModelEditListener();
    this.enable = true;
  }

  // 遍历场景模型
  initMeshes() {
    this.meshes = [];
    this.scene.children.forEach((child) => {
      if (child.isMesh && !child.visible) {
        this.meshes.push(child);
      } else if (
        child.isGroup &&
        (child.name === 'ocean' || child.name === '模型' || child.name === 'gaussian') &&
        child.visible
      ) {
        this.meshes.push(child.children[0]);
      }
    });
  }

  // // 注册鼠标点击事件
  // initPointer() {
  //   // 注册three模型事件
  //   document.addEventListener('mousedown', (event) => {
  //     this.downX = (event.clientX / window.innerWidth) * 2 - 1;
  //     this.downY = -(event.clientY / window.innerHeight) * 2 + 1;
  //   });
  //   document.addEventListener('mouseup', (event) => {
  //     this.pointer = new Vector2();
  //     this.pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
  //     this.pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;
  //     this.canChose =
  //       this.downX === this.pointer.x &&
  //       this.downY === this.pointer.y &&
  //       (event.target.tagName === 'CANVAS' || event.target.className === 'maptalks-canvas-layer');
  //     this.initMeshes();
  //     this.activeMeshChose();
  //   });
  //   // 注册maptalks事件
  //   this.viewer.map.on('click', (e) => {
  //     const hasEventLayers = this.viewer.map.getLayer('group').getLayers();
  //     hasEventLayers.forEach((helyr) => {
  //       if (!helyr.castomClick || !helyr.identify) return;
  //       const identifyData = helyr.identify(e.coordinate)[0];
  //       if (identifyData) {
  //         helyr.castomClick({ ...identifyData, options: helyr.userdata });
  //       }
  //     });
  //   });
  // }

  // /**
  //  * @description 注册点击地图事件
  //  */
  // initMouseEvent() {
  //   this.layer.map.addEventListener('click', (e) => {
  //     if (!this.enable) return;
  //     this.pointer = new Vector2();
  //     this.pointer.x = (e.viewPoint.x / window.innerWidth) * 2 - 1;
  //     this.pointer.y = -(e.viewPoint.y / window.innerHeight) * 2 + 1;
  //     this.initMeshes();
  //     this.activeMeshChose();
  //     // 注册maptalks事件
  //     const hasEventLayers = this.viewer.map.getLayer('group').getLayers();
  //     hasEventLayers.forEach((helyr) => {
  //       if (!helyr.castomClick || !helyr.identify) return;
  //       const identifyData = helyr.identify(e.coordinate)[0];
  //       console.log(identifyData);
  //       if (identifyData) {
  //         helyr.castomClick({ ...identifyData, options: helyr.userdata });
  //       }
  //     });
  //   });
  // }

  /**
   * @description 注册点击地图事件
   */
  _initMouseEvent() {
    // 地图拖动时不可以点击
    this.layer.map.addEventListener('movestart dragrotatestart', () => {
      this.moving = true;
    });
    // 增加debounce，让click事件先行
    this.layer.map.addEventListener(
      'moveend dragrotateend',
      debounce(() => {
        this.moving = false;
      }, 300)
    );
    const dom =
      document.querySelector('.maptalks-canvas-layer') ||
      document.querySelector('.ftcity-canvas-layer');
    dom.addEventListener(
      'click',
      debounce((e) => {
        if (!this.enable || this.moving) return;
        this.pointer = new Vector2();
        this.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        this.pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
        // this.initMeshes();
        this.activeMeshChose();
        // fire ft-click
        const params = {
          x: e.x,
          y: e.y,
          offsetX: e.offsetX,
          offsetY: e.offsetY
        };
        this.layer.map.fire('ft-click', params);
      }, 200)
    );
  }

  initModelEditListener() {
    // 左侧菜单点击事件
    addEventListener('layerClick', (res) => {
      this.meshes?.forEach((mesh) => {
        if (res.id === mesh.cid && res.type === 'ModelLayer') {
          this.transformControls.controls.enabled = true;
        } else {
          this.transformControls.controls.detach();
        }
      });
    });
  }

  /**
   * @description 获取mesh父级
   * @param mesh markers
   */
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

  // 射线拾取模型
  activeMeshChose() {
    // if (!this.canChose) return;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const intersects = this.raycaster.intersectObjects(this.scene.children);
    if (intersects[0]) {
      const parentMesh = LayerClickHandle.getParentObject(intersects[0].object);
      const { cid } = parentMesh;
      const { id, layertype, name, userData } = intersects[0].object;
      if (layertype === 'modelLayer' || parentMesh.name === 'gaussian') {
        this.transformControls.controls.attach(parentMesh);
        this.transformControls.controls.enabled = true;
      }
      this.activeInfo = {
        layerId: cid,
        id,
        name: layertype === 'modelLayer' ? parentMesh.children[0].name : name,
        options: userData
      };
      eventEmit('sendInfo', this.activeInfo);
    } else this.transformControls.controls.detach();
  }

  // 拾取线
  pointLineChose() {
    eventEmit('sendInfo', this.activeInfo);
  }
}
