/*
 * @Description:
 * @Author: Liu
 * @Date: 2024-06-06 10:57:13
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-06-07 17:28:07
 */

import * as maptalks from 'maptalks';
import { BaseObject } from 'maptalks.three';
import { TransformControls } from './ftTransformControls';
// import { TransformControls } from 'three/examples/jsm/controls/TransformControls';

class TransformControl extends BaseObject {
  constructor(camera, layer, domElement) {
    const options = maptalks.Util.extend(
      {},
      {
        layer
      }
    );
    super();
    this._initOptions(options);
    this._createGroup();
    this.controls = new TransformControls(camera, domElement);
    this.getObject3d().add(this.controls);
    this.getObject3d().position.copy(this.controls.position);
    this.getObject3d().renderOrder = 100000;
  }

  setSize(size) {
    this.controls.size = size;
  }
}

export default TransformControl;
