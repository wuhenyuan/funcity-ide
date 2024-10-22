/* eslint-disable no-param-reassign */
/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2024-01-22 16:41:20
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-09-02 12:09:03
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

/**
 * SkyBox 类用于在地图视图中添加和管理天空盒。
 * 在funcity实例中，有一个默认的skyboxLayer，可以通过funcity.skyboxLayer访问。
 */
class SkyBox {
  /**
   * 构造函数，初始化 SkyBox 实例。
   * @param {Object} viewer - 地图视图对象，用于渲染天空盒。
   * @param {Object} options - 配置项，用于设置天空盒的属性。
   * @example
   * {
   *   enable: true,                  // 是否启用天空盒
   *   backgroundColor: '#000000',    // 背景颜色，仅当 backgroundType 为 '颜色' 时生效
   *   skyboxData: { img: [] },       // 天空盒贴图的图片数组
   *   backgroundUrl: '',             // 背景图像的 URL
   *   backgroundType: '颜色'         // 背景类型（'颜色' 或 '贴图'）
   * }
   */
  constructor(viewer, options) {
    this.viewer = viewer;
    this.options = options;
    this.isReady = false;
    this.skyboxLayer = this.addDefaultSkyBoxLayer(viewer.map, options);
  }

  addDefaultSkyBoxLayer(map, options) {
    const _that = this;
    const threeLayerSky = new ThreeLayer('skyBox', {
      forceRenderOnMoving: false,
      forceRenderOnRotating: false,
      animation: true,
      geometryEvents: false,
      hitDetect: false,
      fps: 1,
      zIndex: -1
    });
    // eslint-disable-next-line sonarjs/no-identical-functions
    threeLayerSky.prepareToDraw = function (gl, scene) {
      scene.rotation.x = -Math.PI / 2;
      _that.isReady = true;
      this.setSkyBox(options);
    };
    const { baseUrl } = this.viewer;
    // eslint-disable-next-line func-names
    threeLayerSky.setSkyBox = function (skyBoxConfig) {
      if (!_that.isReady) return;
      if (skyBoxConfig.isOpen === undefined) {
        skyBoxConfig.isOpen = true;
      }
      const { enable, backgroundColor, backgroundUrl, skyboxData, backgroundType, isOpen } =
        skyBoxConfig;
      const scene = this.getScene();
      if (!scene) return;
      scene.background = null;

      if (!enable || !isOpen) {
        return;
      }
      // 颜色
      if (backgroundType === '颜色') {
        scene.background = new THREE.Color(backgroundColor);
        return;
      }
      // 贴图
      let urls = [rightPng, leftPng, bottomPng, topPng, frontPng, backPng];
      if (backgroundUrl && Array.isArray(skyboxData.img) && skyboxData.img.length > 0) {
        if (typeof skyboxData.img === 'string') {
          urls = strToJson(skyboxData.img).map((v) => setMinioUrl(v.trim(), baseUrl));
        } else {
          urls = skyboxData.img.map((v) => setMinioUrl(v.trim(), baseUrl));
        }
        const textureCube = new THREE.CubeTextureLoader().load(urls);
        scene.background = textureCube;
      } else {
        scene.background = new THREE.Color('#000');
      }
    };
    threeLayerSky.addTo(map);
    return threeLayerSky;
  }

  /**
   * 设置天空盒的属性。
   * @param {Object} options - 配置项，用于设置天空盒的属性。
   */
  setSkyBox(options) {
    this.skyboxLayer.setSkyBox(options);
  }
}

export default SkyBox;
