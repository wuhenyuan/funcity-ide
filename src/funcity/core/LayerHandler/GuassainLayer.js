/* eslint-disable prefer-destructuring */
import * as GaussianSplats3D from '@mkkellogg/gaussian-splats-3d';
import { MathUtils } from 'three';
import NormalMesh from '../entity/NormalMesh';

/**
 * GuassainLayer 类用于在地图中管理高斯点云层的添加、更新、显示和移除。该类支持加载自定义配置的高斯点云数据。
 */
class GuassainLayer {
  /**
   * GuassainLayer 构造函数
   * @param {Object} viewer funcity.viewer
   */
  constructor(viewer) {
    this.viewer = viewer;
    this.resource = {};
  }

  /**
   * 初始化高斯点云层，并将其添加到地图上。
   * @param {Object} options - 高斯点云层的配置选项。
   * @example
   * {
   *   id: 'layer-id',                  // 图层ID
   *   name: 'GaussianLayer',           // 图层名称
   *   rightSideOptions: {              // 右侧配置项
   *     url: 'path/to/splat.file',     // 高斯点云文件路径
   *     position: [0, 0, 0],           // 图层位置 [x, y, z]
   *     quaternion: [0, 0, 0],         // 图层旋转角度 [x, y, z]
   *     rotation: [0, 0, 0],           // 图层旋转四元数 [x, y, z]
   *     scale: [1, 1, 1]               // 图层缩放比例 [x, y, z]
   *   }
   * }
   */
  init(options) {
    const { threeLayer } = this.viewer;
    const { position, quaternion, rotation, scale, url } = options.rightSideOptions;
    const gaussianViewer = new GaussianSplats3D.DropInViewer({
      // gpuAcceleratedSort: true,
      camera: threeLayer.getCamera(),
      renderer: threeLayer.getThreeRenderer(),
      sharedMemoryForWorkers: false,
      dynamicScene: true,
      integerBasedSort: false,
      Gradual: 1,
      ignoreDevicePixelRatio: false,
      gpuAcceleratedSort: false,
      halfPrecisionCovariancesOnGPU: true
    });
    gaussianViewer
      .addSplatScenes(
        [
          {
            path: url,
            // path: 'http://10.7.11.123:8000/f/projectData/gaosi/yuanqu.splat',
            rotation: [...(rotation.map((v) => MathUtils.degToRad(v)) || [0, 0, 0]), 1],
            scale: [1, 1, 1],
            position: [0, 0, 0]
          }
        ],
        false
      )
      .then(() => {
        // gaussianViewer.splatMesh.material.depthWrite = true;
      });
    gaussianViewer.renderOrder = 10000;
    const threePos = threeLayer.coordinateToVector3(position);
    const gaussianMesh = new NormalMesh(this.viewer, gaussianViewer, {
      position: [threePos.x, threePos.y, position[2]],
      scale: scale || [1, 1, 1],
      name: 'gaussian'
    });
    gaussianMesh.getObject3d().cid = options.id;
    gaussianMesh.getObject3d().layertype = 'GaussianSplatsLayer';
    gaussianMesh.getObject3d().children[0].name = options.name;
    gaussianMesh.getObject3d().rotation.set(...quaternion.map((v) => MathUtils.degToRad(v)));
    gaussianMesh.layerconfig = options;
    threeLayer.addMesh(gaussianMesh);

    this.resource[options.id] = gaussianMesh;
  }

  /**
   * 更新指定高斯点云层的 Mesh 属性。
   * @param {string} id - 图层的 ID。
   * @param {string} key - 需要更新的属性名称。
   * @param {*} value - 需要更新的属性值。
   */
  updateMesh(id, key, value) {
    const curLayer = this.resource[id];
    if (!curLayer) return;
    if (key === 'url') {
      this.remove(id);
      this.init(value);
      return;
    }
    const mesh = curLayer.getObject3d();
    const splatScene = mesh.children[0].viewer.getSplatScene(0);
    switch (key) {
      case 'rotation':
        splatScene.quaternion.x = MathUtils.degToRad(value[0]);
        splatScene.quaternion.y = MathUtils.degToRad(value[1]);
        splatScene.quaternion.z = MathUtils.degToRad(value[2]);
        break;
      case 'position':
        // eslint-disable-next-line no-case-declarations
        const pos = this.viewer.threeLayer.coordinateToVector3(value);
        mesh.position.set(pos.x, pos.y, value[2]);
        break;
      case 'scale':
        mesh.scale.set(...value);
        break;
      case 'quaternion':
        mesh.rotation.set(...value.map((v) => MathUtils.degToRad(v)));
        break;
      default:
        break;
    }
  }

  /**
   * 通过配置初始化高斯点云层。
   * @param {Object} config - 高斯点云层的配置对象。
   */
  initLayerByConfig(config) {
    const { id, enable, onload, rightSideOptions } = config;
    if (!rightSideOptions.url || !id) throw new Error('no dataSource or no id provided!');
    this.init(config);
    this.toggle(id, enable);
    if (typeof onload === 'function') {
      onload();
    }
  }

  /**
   * 调整视图以适应高斯点云层的范围。
   * @param {Object} config - 高斯点云层的配置对象。
   */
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

  /**
   * 更新指定图层的属性。
   * @param {string} id - 图层的 ID。
   * @param {string} key - 需要更新的属性名称。
   * @param {*} val - 需要更新的属性值。
   */
  update(id, key, val) {
    this.updateMesh(id, key, val);
  }

  /**
   * 显示或隐藏指定的高斯点云层。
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
   * 移除指定的高斯点云层。
   * @param {string} id - 图层的 ID。
   */
  remove(id) {
    const model = this.resource[id];
    if (!model) return;
    this.viewer.threeLayer.removeMesh(model);
    model.getObject3d().children[0].dispose();
    delete this.resource[id];
  }
}

export default GuassainLayer;
