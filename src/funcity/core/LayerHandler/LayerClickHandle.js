/*
 * @Description: 事件总线
 * @Author: Liu
 * @Date: 2024-05-21 16:57:26
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-08-19 11:31:42
 */
import { debounce } from 'lodash';
import { Raycaster, Vector2, Vector3 } from 'three';
import { eventEmit } from '../eventHandle/eventHandle';
import TransformControl from '../../effects/transformControls';
import FTGeo3DTilesLayer from '../tileLayer/3dTilesLayer';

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
    this.tilesLayer = [];
    this.transformControls = new TransformControl(
      this.camera,
      this.layer,
      document.querySelector('.maptalks-canvas-layer') ||
        document.querySelector('.ftcity-canvas-layer')
    );
    this.transformControls.controls.enabled = false;
    this.transformControls.controls.addEventListener('mouseDown', () => {
      // 拖动物体时，禁用map点击事件、拖动事件
      this.enable = false;
      curview.map.options.draggable = false;
    });
    this.transformControls.controls.addEventListener('mouseUp', () => {
      const position = new Vector3();
      position.copy(
        viewer.threeLayer.vector3ToCoordinate(this.transformControls.controls.object.position)
      );
      position.z = this.transformControls.controls.object.position.z;
      position.zType = 'tureHeight';
      eventEmit('modelMove', position);
      // 拖动完成时，恢复map点击事件、拖动事件
      setTimeout(() => {
        this.enable = true;
      }, 800);
      curview.map.options.draggable = true;
    });
    this.transformControls.setSize(50);
    this.layer.addMesh(this.transformControls);
    this._initMouseEvent();
    this.enable = true;
  }

  // 遍历场景模型
  initMeshes() {
    this.meshes = [];
    this.scene.children.forEach((child) => {
      if (child.isMesh && child.visible) {
        this.meshes.push(child);
      } else if (
        child.isGroup &&
        (child.name === 'ocean' || child.name === '模型' || child.name === 'gaussian') &&
        child.visible
        // eslint-disable-next-line sonarjs/no-duplicated-branches
      ) {
        this.meshes.push(child);
      }
    });
  }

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
    const isFullscreen =
      document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.mozFullScreenElement ||
      document.msFullscreenElement;
    dom.addEventListener(
      'click',
      debounce((e) => {
        if (!this.enable || this.moving) return;
        this.tilesLayer = [];
        this.pointer = new Vector2();
        this.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        this.pointer.y =
          -(
            (e.clientY - (isFullscreen ? 0 : 60)) /
            (window.innerHeight - (isFullscreen ? 0 : 60))
          ) *
            2 +
          1;
        this.pointerOffset = { x: e.offsetX, y: e.clientY - (isFullscreen ? 0 : 60) };
        this.pointerEvent = e;
        this.initMeshes();
        this.activeMeshChose();
        this.tilesLayerClick();
        this.modelPointClick();
        this.getTilesLayers();
        // fire ft-click
        const params = {
          x: e.x,
          y: e.y,
          offsetX: e.offsetX,
          offsetY: e.offsetY,
          event: e
        };
        this.layer.map.fire('ft-click', params);
      }, 200)
    );
  }

  /**
   * @description 左侧图层点击
   */
  triggerLayerClick(e) {
    this.transformControls.controls.detach();
    if (!e) return;
    this.initMeshes();
    for (let i = 0, len = this.meshes.length; i < len; i += 1) {
      const mesh = this.meshes[i];
      if (
        e.id === mesh.cid &&
        (e.type === 'ModelLayer' || e.type === 'GaussianSplatsLayer') &&
        this.viewer.showType !== 'view'
      ) {
        this.transformControls.controls.enabled = true;
        this.transformControls.controls.attach(mesh);
        break;
      }
    }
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

  static getActualHeight(point) {
    const geoDistance = 100;
    const position = window.viewer.threeLayer.vector3ToCoordinate(point);
    const vector = window.viewer.threeLayer.altitudeToVector3(geoDistance, geoDistance, [
      position.x,
      position.y,
      0
    ]);
    const xSize = Math.max(vector.x, vector.y, vector.z);
    return (point.z * geoDistance) / xSize;
  }

  // 射线拾取模型
  activeMeshChose() {
    // if (!this.canChose) return;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const intersects = this.raycaster.intersectObjects(this.meshes);
    if (intersects[0]) {
      // 处理拾取点高度，适配GeoJSON
      const height = LayerClickHandle.getActualHeight(intersects[0].point);
      const coordinate = this.viewer.threeLayer.vector3ToCoordinate(intersects[0].point);
      const parentMesh = LayerClickHandle.getParentObject(intersects[0].object);
      const { cid } = parentMesh;
      const { layertype, name, userData } = intersects[0].object;
      this.activeInfo = {
        id: cid,
        type: intersects[0].object?.type ?? 'Model',
        name:
          layertype === 'modelLayer' || parentMesh.name === 'gaussian'
            ? parentMesh.children[0].name
            : name,
        options: userData,
        coordinate
      };
      this.tilesLayer.push({
        options: this.activeInfo,
        parentMesh,
        distance: intersects[0].distance,
        position: [coordinate.x, coordinate.y, height]
      });
    }
    this.transformControls.controls.detach();
    return null;
  }

  // 倾斜摄影模型点击事件
  tilesLayerClick() {
    const tilesLayers = this.viewer.groupLayer
      .getLayers()
      .filter((item) => item.type !== 'ThreeLayer' && item.getJSONType() === 'Geo3DTilesLayer');
    const closestTile = tilesLayers.reduce(
      (closest, layer) => {
        const pick = layer.identifyAtPoint(this.pointerOffset);
        if (!pick?.[0]) return closest;
        const tilesPosition = new Vector3(pick[0].point[0], pick[0].point[1], pick[0].point[2]);
        const distance = this.viewer.threeLayer.getCamera().position.distanceTo(tilesPosition);
        if (!closest.distance || distance < closest.distance) {
          return {
            distance,
            layer,
            pick: pick[0]
          };
        }
        return closest;
      },
      { distance: null, layer: null, pick: null }
    );
    if (closestTile.layer && closestTile.pick) {
      const activeInfo = {
        distance: closestTile.distance,
        options: {
          type: 'geo3dTiles',
          layer: closestTile.layer,
          id: closestTile.layer._id,
          options: {
            ...closestTile.layer.options
          }
        }
      };
      this.tilesLayer.push(activeInfo);
    }
  }

  // 模型点点击事件
  modelPointClick() {
    const tilesLayers = this.viewer.groupLayer
      .getLayers()
      .filter((item) => item.type !== 'ThreeLayer' && item.getJSONType() === 'GLTFLayer');
    const closestPoint = tilesLayers.reduce(
      (closest) => {
        if (!this.pointerEvent?.gltfPickingInfo) return closest;
        const markers = Object.values(this.pointerEvent.gltfPickingInfo);
        if (!markers?.[0]) return closest;
        const position = new Vector3(...markers[0].point);
        const distance = this.viewer.threeLayer.getCamera().position.distanceTo(position);
        if (!closest.distance || distance < closest.distance) {
          const { data } = markers[0];
          return {
            distance,
            options: {
              layer: data._layer,
              type: 'ModelPoint',
              options: { ...data.options.symbol, id: data.layer },
              coordinate: markers[0].coordinate,
              distance
            }
          };
        }
        return closest;
      },
      { distance: null, info: null }
    );
    if (closestPoint.options) {
      this.tilesLayer.push(closestPoint);
    }
  }

  static findMinDistanceObject(objects) {
    if (!Array.isArray(objects) || objects.length === 0) {
      return null;
    }
    return objects.reduce((minObj, currentObj) => {
      return currentObj.distance < minObj.distance ? currentObj : minObj;
    });
  }

  getTilesLayers() {
    const minObj = LayerClickHandle.findMinDistanceObject(this.tilesLayer);
    if (!minObj) return;
    this.activeInfo = minObj.options;
    const layer = this.viewer.groupLayer.getLayer(minObj.options.id);
    switch (this.activeInfo.type) {
      case 'Model':
        if (this.viewer.showType !== 'view') {
          this.transformControls.controls.attach(minObj.parentMesh);
          this.transformControls.controls.enabled = true;
        }
        break;
      case 'geo3dTiles':
        FTGeo3DTilesLayer.highlight('id', [this.activeInfo.id], { color: '#ffeeff' }, layer);
        break;
      default:
        break;
    }
    eventEmit('sendInfo', this.activeInfo);
  }

  // 拾取线
  pointLineChose() {
    eventEmit('sendInfo', this.activeInfo);
  }
}
