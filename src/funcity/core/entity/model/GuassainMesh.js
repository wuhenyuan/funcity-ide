/* eslint-disable prefer-destructuring */
import * as GaussianSplats3D from '@mkkellogg/gaussian-splats-3d';
import { BaseObject } from 'maptalks.three';
import { MathUtils } from '../../../lib/three144';

class GuassainLayer extends BaseObject {
  constructor(viewer, options) {
    super();
    this._initOptions(options || {});
    this.viewer = viewer;
    this._createGroup();

    this.init(options);
  }

  setPosition(position) {
    this.getObject3d().position.set(...(position || [0, 0, 0]));
  }

  setScale(scale) {
    this.getObject3d().scale.set(...(scale || [1, 1, 1]));
  }

  init(options) {
    const { threeLayer } = this.viewer;
    const { position, quaternion, rotation, scale, url } = options.rightSideOptions;
    if (!url) throw new Error('no dataSource or no id provided!');
    const gaussianViewer = new GaussianSplats3D.DropInViewer({
      camera: threeLayer.getCamera(),
      renderer: threeLayer.getThreeRenderer(),
      sharedMemoryForWorkers: false,
      dynamicScene: true,
      integerBasedSort: false,
      Gradual: 1,
      ignoreDevicePixelRatio: false,
      gpuAcceleratedSort: false,
      halfPrecisionCovariancesOnGPU: true,

      selfDrivenMode: false,
      useBuiltInControls: false,
      sceneRevealMode: GaussianSplats3D.SceneRevealMode.Instant
    });
    gaussianViewer.addSplatScenes(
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
    );
    gaussianViewer.renderOrder = 10000;

    this.getObject3d().add(gaussianViewer);

    this.getObject3d().name = 'gaussian';
    const threePos = threeLayer.coordinateToVector3(position);
    this.setPosition([threePos.x, threePos.y, position[2]]);
    this.setScale(scale || [1, 1, 1]);
    this.getObject3d().rotation.set(...quaternion.map((v) => MathUtils.degToRad(v)));

    // this.toggle(options.enable);
    if (typeof options.onload === 'function') {
      options.onload();
    }
  }

  update(key, value) {
    const mesh = this.getObject3d();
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

  destroy() {
    this.getObject3d().children[0].dispose();
  }
}

export default GuassainLayer;
