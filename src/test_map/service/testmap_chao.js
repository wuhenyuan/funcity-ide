/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2025-07-07 15:18:04
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2025-09-09 17:59:42
 * @FilePath: \funcity-ide\src\test_map\service\testmap_chao.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { ThreeLayer } from 'maptalks.three';
import * as THREE from 'three';
import { ThreeTileLayer } from 'maptalks-three-proxy';
import CityRenderer from '../../funcity/core/renderer/CityRenderer';
import { GroupGLLayer, Map } from 'maptalks-gl';
window.THREE = THREE;

export default class TestMap {
  constructor(containerId) {
    this.init(containerId);
  }

  init(containerId) {
    this.map = new Map(containerId, {
      center: [112.113049, 23.498568],
      zoom: 14,
      
    });

    this.threeLayer = new ThreeLayer('threeLayer', {
      forceRenderOnMoving: true,
      forceRenderOnRotating: true,
      animation: true,
      fps: 60,
      zIndex: -1
    });
    // this.threeLayer.originCoordinateToVector = this.threeLayer.coordinateToVector3;
    // this.threeLayer.coordinateToVector3 = function () {
    //   const base = this.originCoordinateToVector(this.map._center);
    //   const pos = this.originCoordinateToVector(...arguments);
    //   pos.x -= base.x;
    //   pos.y -= base.y;
    //   return pos;
    // };
    this.groupLayer = new GroupGLLayer('group', [this.threeLayer], {
      onlyWebGL1: false
    });
    this.viewer = {
      map: this.map,
      threeLayer: this.threeLayer,
      groupLayer: this.groupLayer
    };
    this.threeLayer.prepareToDraw = () => {
      this.cityRenderer = new CityRenderer(this.viewer);
      this.initBaseLayer();
    };

    this.map.addLayer(this.groupLayer);
  }

  initBaseLayer() {
    const baseLayer = new ThreeTileLayer('tile', {
      urlTemplate:
        'http://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=0e018e8c8af00c9073d72c6e4def7729',
      subdomains: ['a', 'b', 'c'],
      debug: false,
      renderer: 'gl',
      maxAvailableZoom: 16,
      repeatWorld: false
    });
    this.groupLayer.addLayer(baseLayer);
    this.baseLayer = baseLayer;
    if (this.baseLayer && this.baseLayer['group']) {
      this.defaultMaterial = new THREE.MeshPhysicalMaterial({
        transparent: true
        // color: new THREE.Color().setScalar(params.BaseMap.intensity)
      });
      this.threeLayer.getScene().add(this.baseLayer.group);
      this.baseLayer.getRenderer().defaultMaterial = this.defaultMaterial;
    }
  }

  destroy() {
    this.map.remove();
  }
}
