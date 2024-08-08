import { BaseObject } from 'maptalks.three';

class NormalMesh extends BaseObject {
  constructor(viewer, mesh, options) {
    super();

    this._initOptions(options || {});
    this.viewer = viewer;
    this._createGroup();
    if (mesh && mesh.isObject3D) {
      this.getObject3d().add(mesh);
      this.getObject3d().name = options.name;
      this.setPosition(options.position);
      this.setScale(options.scale);
    }
  }

  setPosition(position) {
    this.getObject3d().position.set(...(position || [0, 0, 0]));
  }

  setScale(scale) {
    this.getObject3d().scale.set(...(scale || [1, 1, 1]));
  }
}

export default NormalMesh;
