/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2025-05-08 10:51:49
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2025-05-08 17:14:20
 * @FilePath: \funcity-ide\src\funcity\core\tileLayer\ArcTilesThreeLayer.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
// eslint-disable-next-line import/no-extraneous-dependencies
import { ThreeTileLayer } from 'maptalks-three-proxy';
import { generateRandom } from '../../utils/common';
import BaseTileLayer from './BaseTileLayer';
import { MeshLambertMaterial } from '../../lib/three144';

export default class ArcTileThreeLayer extends BaseTileLayer {
  constructor(viewer, options) {
    super(viewer, options, true);
    this.initLayer(options);
  }

  initlayer(options) {
    const opts = {
      ...this.options.rightSideOptions,
      // repeatWorld: false,
      urlTemplate: this.options.rightSideOptions.url,
      spatialReference: {
        projection: this.options.rightSideOptions.crs || ''
      },
      format: this.options.rightSideOptions.layerFormat,
      // maxAvailableZoom: 16,
      zIndex: (this.options.zIndex ?? this.options.rightSideOptions.zIndex) || 0,
      visible: this.options.enable,
      renderer: 'gl'
    };
    if (this.options.rightSideOptions.crs.includes('4326')) {
      opts.tileSystem = [1, -1, -180, 90];
    }
    // 初始化Layer
    this.tileLayer = new ThreeTileLayer(this.options.id ? this.options.id : generateRandom(), opts);
    this.tileLayer.addTo(this.viewer.groupLayer);
    this.tileLayer.group.name = 'ArcTileLayerMesh';
    this.tileLayer.group.userData.cid = this.options.id;
    // 目前Layer在threeLayer初始化之后创建，所以可以直接添加
    this.viewer.threeLayer.getScene().add(this.tileLayer.group);
    // 设置默认材质
    this.tileLayer.getRenderer().defaultMaterial = new MeshLambertMaterial({
      color: 0xffffff,
      transparent: true
    });
    // this.createColorCorrectMaterial();

    if (options.onload) {
      options.onload();
    }
    this.added = true;
  }
}
