/* eslint-disable no-param-reassign */
/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2024-01-22 16:41:20
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-03-18 17:12:52
 * @FilePath: \funcity-ide\src\funcity\core\skybox\index.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import * as THREE from 'three';
import { ThreeLayer } from 'maptalks.three';
import rightPng from '../../data/map/day1/right.jpg';
import leftPng from '../../data/map/day1/left.jpg';
import bottomPng from '../../data/map/day1/bottom.jpg';
import topPng from '../../data/map/day1/top.jpg';
import frontPng from '../../data/map/day1/front.jpg';
import backPng from '../../data/map/day1/back.jpg';

class SkyBox {
  constructor(viewer, options) {
    this.viewer = viewer;
    this.options = options;
    this.skyboxLayer = SkyBox.addDefaultSkyBoxLayer(viewer.map, options);
  }

  static addDefaultSkyBoxLayer(map) {
    const url = [rightPng, leftPng, bottomPng, topPng, frontPng, backPng];
    const threeLayerSky = new ThreeLayer('skyBox', {
      forceRenderOnMoving: false,
      forceRenderOnRotating: false,
      animation: true,
      geometryEvents: false,
      hitDetect: false,
      fps: 1,
      zIndex: -1000
    });
    // eslint-disable-next-line sonarjs/no-identical-functions
    threeLayerSky.prepareToDraw = function (gl, scene) {
      scene.rotation.x = -Math.PI / 2;
      if (!url || url.length === 0) return;
      const urls = url;
      const textureCube = new THREE.CubeTextureLoader().load(urls);
      scene.background = textureCube;
    };
    // eslint-disable-next-line func-names
    threeLayerSky.setSkyBox = function (skyBoxConfig) {
      const { enable, backgroundColor, skyboxData } = skyBoxConfig;
      const scene = this.getScene();
      if (!enable) scene.background = null;
      // 颜色
      if (backgroundColor) {
        scene.background = new THREE.Color(backgroundColor);
        return;
      }
      // 贴图
      let urls = [rightPng, leftPng, bottomPng, topPng, frontPng, backPng];
      if (skyboxData.img) {
        urls = skyboxData.img;
      }
      const textureCube = new THREE.CubeTextureLoader().load(urls);
      this.getScene().background = textureCube;
    };
    threeLayerSky.addTo(map);
    return threeLayerSky;
  }
}

export default SkyBox;
