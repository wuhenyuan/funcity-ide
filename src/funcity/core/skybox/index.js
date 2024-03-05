/* eslint-disable no-param-reassign */
/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2024-01-22 16:41:20
 * @LastEditors: cy
 * @LastEditTime: 2024-02-29 16:46:47
 * @FilePath: \funcity-ide\src\funcity\core\skybox\index.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import * as maptalks from 'maptalks';
import * as THREE from 'three';
import { BaseObject, ThreeLayer } from 'maptalks.three';
import rightPng from '@/assets/images/map/day1/right.jpg';
import leftPng from '@/assets/images/map/day1/left.jpg';
import bottomPng from '@/assets/images/map/day1/bottom.jpg';
import topPng from '@/assets/images/map/day1/top.jpg';
import frontPng from '@/assets/images/map/day1/front.jpg';
import backPng from '@/assets/images/map/day1/back.jpg';
import SkyUtils from './skyUtils';
import RippleWall from '../../effects/RippleWall';

// const { THREE } = window;
class SkyBox extends BaseObject {
  constructor(options, layer) {
    super();
    const OPTIONS = {};

    options = maptalks.Util.extend({}, OPTIONS, options, {
      layer
    });
    const { radius, map, positions } = options;
    this._initOptions(options);
    this._createGroup();
    this.getObject3d().visible = true;

    let vector = null;
    if (positions.x > 180 || positions.y > 180) {
      vector = positions;
    } else {
      vector = layer.coordinateToVector3(positions);
    }
    SkyUtils.createSphereSkyBox(radius, map, [vector.x, vector.y, vector.z]).then((skyBox) => {
      skyBox.rotation.x = Math.PI / 2;
      skyBox.rotation.y = 1.7;
      this.getObject3d().add(skyBox);
    });
    // this.createSkyBox(options);
  }

  createSkyBox({ radius, center, map }) {
    const polygon = new maptalks.Polygon([
      [center.x - radius, center.y - radius],
      [center.x - radius, center.y + radius],
      [center.x + radius, center.y + radius],
      [center.x + radius, center.y - radius],
      [center.x - radius, center.y - radius],
      [center.x - radius, center.y - radius]
    ]);
    const loader = new THREE.TextureLoader();
    const self = this;
    return new Promise((resolve) => {
      loader.load(map, (texture) => {
        const t = texture;
        t.wrapS = THREE.RepeatWrapping;
        t.wrapT = THREE.RepeatWrapping;
        t.encoding = THREE.sRGBEncoding;

        const c = {
          map: { type: 't', value: texture },
          color: { type: 'c', value: new THREE.Color(0xffffff) }
        };
        const material = new THREE.ShaderMaterial({
          uniforms: c,
          vertexShader:
            'precision lowp float;\r\nprecision lowp int;\r\n\r\nvarying vec2 vUv;\r\nvoid main() {\r\n  vUv = uv;\r\n  gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\r\n}\r\n',
          fragmentShader:
            'precision lowp float;\r\nprecision lowp int;\r\n\r\nvarying vec2 vUv;\r\nuniform sampler2D map;\r\nuniform vec3 color;\r\nvoid main() {\r\n  gl_FragColor = texture2D(map, vUv);\r\n  gl_FragColor.rgb *= color;\r\n}\r\n',
          side: THREE.DoubleSide,
          transparent: false
        });
        // const material = new THREE.MeshBasicMaterial({
        //   map: t,
        //   color: new THREE.Color(0x00ff00)
        // });
        const geometry = RippleWall.createGeometry(polygon, self.options.layer, 100000000);
        const sky = new THREE.Mesh(geometry, material);
        const p = self.options.layer.coordinateToVector3(center);
        sky.position.set(p.x, p.y, sky.position.z / 2);
        self.getObject3d().add(sky);
        resolve(true);
      });
    });
  }

  static addSkyBoxLayer(map, url) {
    const threeLayerSky = new ThreeLayer('skyBox', {
      forceRenderOnMoving: false,
      forceRenderOnRotating: false,
      animation: true,
      geometryEvents: false,
      hitDetect: false,
      fps: 1,
      zIndex: -1000
    });
    threeLayerSky.prepareToDraw = function (gl, scene) {
      scene.rotation.x = -Math.PI / 2;
      if (!url || url.length === 0) return;
      const urls = url.map((v) => `/images/maps/${v}`);
      // const urls = url.map((v) => `${process.env.VITE_APP_FUNCITY_SKYBOX_BASE_URL}/${v}`);
      const textureCube = new THREE.CubeTextureLoader().load(urls);
      scene.background = textureCube;
    };
    // eslint-disable-next-line func-names
    threeLayerSky.setSkyBox = function (urls) {
      const textureCube = new THREE.CubeTextureLoader().load(urls);
      this.getScene().background = textureCube;
    };
    threeLayerSky.addTo(map);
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
      console.log(gl, '=======================================================');
      scene.rotation.x = -Math.PI / 2;
      if (!url || url.length === 0) return;
      const urls = url;
      // const urls = url.map((v) => `${process.env.VITE_APP_FUNCITY_SKYBOX_BASE_URL}/${v}`);
      const textureCube = new THREE.CubeTextureLoader().load(urls);
      scene.background = textureCube;
    };
    // eslint-disable-next-line func-names
    threeLayerSky.setSkyBox = function (urls) {
      const textureCube = new THREE.CubeTextureLoader().load(urls);
      this.getScene().background = textureCube;
    };
    threeLayerSky.addTo(map);
  }

  // _animation() {
  //   if (this.getObject3d().children.length === 0) return;
  //   const cameraWorldPosition = new THREE.Vector3();
  //   cameraWorldPosition.setFromMatrixPosition(this.options.layer.getCamera().matrixWorld);
  //   const distanceToCamera = cameraWorldPosition.distanceTo(
  //     this.getObject3d().children[0].position
  //   );
  //   if (distanceToCamera < 40000) {
  //     // 自定义逻辑，例如根据距离调整尺寸
  //     const scaleFactor = 1 / (distanceToCamera * 0.1); // 调整尺寸的缩放因子

  //     // 限制最小尺寸，防止物体缩小到不可见
  //     const minScale = 0.1;
  //     this.getObject3d().children[0].scale.set(
  //       Math.max(minScale, scaleFactor),
  //       Math.max(minScale, scaleFactor),
  //       Math.max(minScale, scaleFactor)
  //     );
  //     console.log(Math.max(minScale, scaleFactor));
  //   }
  // }
}

export default SkyBox;
