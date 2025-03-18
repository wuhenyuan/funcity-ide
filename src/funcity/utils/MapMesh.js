/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2024-03-04 18:11:03
 * @LastEditors: cy
 * @LastEditTime: 2024-03-14 09:40:07
 * @FilePath: \funcity-ide\src\funcity\utils\MapMesh.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { BaseObject } from 'maptalks.three';

import * as maptalks from 'maptalks-gl';

class MapMesh extends BaseObject {
  constructor(mesh, option, layer) {
    super();

    // init options
    const options = maptalks.Util.extend({}, option, {
      layer
    });
    this._initOptions(options);

    // add mesh
    this._createGroup();
    this.getObject3d().visible = true;
    // this.getObject3d().layers.enable(10);
    this.getObject3d().name = 'MapMesh';
    this.getObject3d().add(mesh);
  }
}
export default MapMesh;
