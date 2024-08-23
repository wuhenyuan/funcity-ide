/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2024-04-11 17:53:23
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-08-22 11:31:56
 * @FilePath: \funcity-ide\src\funcity\core\ThreeManager\api\pointLayer.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { ThreeLayer } from 'maptalks.three';
import * as THREE144 from '../../../lib/three144';

/**
 * ScatterplotLayer 类，用于在Map中创建和管理一个散点图层。
 */
class ScatterplotLayer {
  /**
   * 构造函数，初始化散点图层。
   * @param {Object} options - 配置选项，包括材质、数据等。
   * @param {string} options.texture - 散点的纹理路径，用于加载渲染点的材质。
   * @param {Array} options.data - 包含散点数据的数组，每个元素表示一个点的位置信息及其他属性。
   * @param {Object} viewer - Funcity.viewer。
   * @param {Function} callback - 图层初始化完成后的回调函数。
   */
  constructor(options, viewer, callback) {
    this.options = options;
    this.viewer = viewer;
    this.callback = callback;
    this.initMaterial();
    this.initLayer(callback);
  }

  initMaterial() {
    const { texture, highLightTexture } = this.options;
    const vs = `
      attribute float size;
      varying vec3 vColor;
      void main() {
          vColor = color;
          vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );
          gl_PointSize = size * ( 1.0);
          gl_Position = projectionMatrix * mvPosition;
      }
    `;
    const fs = `
      uniform sampler2D pointTexture;
      varying vec3 vColor;
      void main() {
          gl_FragColor = vec4( vColor, 1.0 );
          gl_FragColor = gl_FragColor * texture2D( pointTexture, gl_PointCoord );
      }
    `;
    this.material = new THREE144.ShaderMaterial({
      uniforms: {
        pointTexture: {
          value: new THREE144.TextureLoader().load(texture)
        }
      },
      vertexShader: vs,
      fragmentShader: fs,
      transparent: true,
      vertexColors: true,
      depthWrite: false
    });
    this.highlightmaterial = new THREE144.ShaderMaterial({
      uniforms: {
        pointTexture: {
          value: new THREE144.TextureLoader().load(highLightTexture)
        }
      },
      vertexShader: vs,
      fragmentShader: fs,
      transparent: true,
      depthWrite: false
    });
  }

  initLayer(callback) {
    const { data } = this.options;
    if (!data) throw new Error('请提供数据');
    const threeLayer = new ThreeLayer(`point_${Math.random() * 10000}_${Math.random() * 1000}`, {
      forceRenderOnMoving: true,
      forceRenderOnRotating: true,
      zIndex: 100
      // animation: true
    });
    threeLayer.prepareToDraw = (gl, scene) => {
      const light = new THREE144.DirectionalLight(0xffffff);
      light.position.set(0, -10, 10).normalize();
      scene.add(light);

      const point = threeLayer.toPoints(data, {}, this.material);
      threeLayer.addMesh([point]);

      callback();
    };
    threeLayer.addTo(this.viewer.map);
    this.layer = threeLayer;
  }
}

export default ScatterplotLayer;
