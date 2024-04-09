/* eslint-disable no-param-reassign */
/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2024-01-22 16:41:20
 * @LastEditors: cy
 * @LastEditTime: 2024-04-09 15:40:25
 * @FilePath: \funcity-ide\src\funcity\core\skybox\index.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { ThreeLayer } from 'maptalks.three';
import { strToJson } from '../../utils/util';

import * as THREE from '../../lib/three144';
import rightPng from '../../data/map/day1/right.jpg';
import leftPng from '../../data/map/day1/left.jpg';
import bottomPng from '../../data/map/day1/bottom.jpg';
import topPng from '../../data/map/day1/top.jpg';
import frontPng from '../../data/map/day1/front.jpg';
import backPng from '../../data/map/day1/back.jpg';
import { setMinioUrl } from '../../config';

class SkyBox {
  constructor(viewer, options) {
    this.viewer = viewer;
    this.options = options;
    this.skyboxLayer = this.addDefaultSkyBoxLayer(viewer.map, options);
  }

  addDefaultSkyBoxLayer(map, options) {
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
      this.setSkyBox(options);
    };
    const { baseUrl } = this.viewer;
    // eslint-disable-next-line func-names
    threeLayerSky.setSkyBox = function (skyBoxConfig) {
      const { enable, backgroundColor, skyboxData, backgroundUrl, backgroundType } = skyBoxConfig;
      const scene = this.getScene();
      if (!scene) return;
      if (!enable) {
        scene.background = null;
        return;
      }
      // 颜色
      if (backgroundType === '颜色') {
        scene.background = new THREE.Color(backgroundColor);
        return;
      }
      // 贴图
      let urls = [rightPng, leftPng, bottomPng, topPng, frontPng, backPng];
      if (backgroundUrl && skyboxData.img) {
        if (typeof skyboxData.img === 'string') {
          urls = strToJson(skyboxData.img).map((v) => setMinioUrl(v.trim(), baseUrl));
        } else {
          urls = skyboxData.img.map((v) => setMinioUrl(v.trim(), baseUrl));
        }
      }
      const textureCube = new THREE.CubeTextureLoader().load(urls);
      scene.background = textureCube;
    };
    threeLayerSky.addTo(map);
    return threeLayerSky;
  }
}

export default SkyBox;
