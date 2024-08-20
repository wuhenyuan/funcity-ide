/* eslint-disable prefer-destructuring */
import * as GaussianSplats3D from '@mkkellogg/gaussian-splats-3d';
import NormalMesh from '../entity/NormalMesh';
import { MathUtils } from '../../lib/three144';

class GuassainLayer {
  constructor(viewer) {
    this.viewer = viewer;
    this.resource = {};
  }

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
    threeLayer.addMesh(gaussianMesh);

    this.resource[options.id] = gaussianMesh;
  }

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

  initLayerByConfig(config) {
    const { id, enable, onload, rightSideOptions } = config;
    if (!rightSideOptions.url || !id) throw new Error('no dataSource or no id provided!');
    this.init(config);
    this.toggle(id, enable);
    if (typeof onload === 'function') {
      onload();
    }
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
    this.updateMesh(id, key, val);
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
    model.getObject3d().children[0].dispose();
    delete this.resource[id];
  }
}

export default GuassainLayer;
