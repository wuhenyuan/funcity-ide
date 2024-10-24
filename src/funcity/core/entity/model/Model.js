/* eslint-disable no-param-reassign */
/* eslint-disable import/extensions */
/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2024-03-25 14:52:03
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-10-14 15:15:16
 * @FilePath: \funcity-ide\src\funcity\core\entity\model\Model.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { BaseObject } from 'maptalks.three';
import { GLTFLoader } from '../../../lib/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from '../../../lib/examples/jsm/loaders/DRACOLoader.js';
import { setMinioUrl } from '../../../config';
import * as THREE from '../../../lib/three144';

export default class Model extends BaseObject {
  constructor(viewer, options) {
    super();
    // Initialize internal configuration
    this._initOptions(options);
    this.viewer = viewer;

    this._createGroup();
    this.clock = new THREE.Clock();
    const { url } = options;
    const type = url.substring(url.length, url.length - 4);
    if (type === 'gltf' || type === '.glb') {
      this.loadGltfModel(options);
    } else {
      throw new Error('目前只支持gltf文件');
    }
  }

  // eslint-disable-next-line sonarjs/cognitive-complexity
  loadGltfModel(options) {
    const loader = new GLTFLoader();
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath(`${this.viewer.baseUrl}version-test/assets/public/draco/`);
    dracoLoader.setDecoderConfig({ type: 'js' });
    loader.setDRACOLoader(dracoLoader);

    const { url, id, name } = this.options;
    const {
      minZoom,
      maxZoom,
      position,
      scale,
      rotation,
      isAnimationPlay,
      isAnimationLoop,
      renderOrder,
      colorSpace
    } = this.options.rightSideOptions;
    loader.load(setMinioUrl(url, this.viewer.baseUrl), (model) => {
      model.cid = id;
      const child = model.scene;
      child.up = new THREE.Vector3(0, 0, 1);
      child.name = name;
      child.cid = id;
      const envmap = this.viewer.threeLayer.getScene().envMap;
      child.renderOrder = typeof renderOrder === 'number' ? renderOrder : 1;

      child.traverse((v) => {
        if (v.isMesh) {
          v.layertype = 'modelLayer';
          if (envmap) {
            v.material.envMap = envmap;
            // v.material.envMapRotation.set(0, 0, Math.PI / 2, 'XYZ');
          }
          v.material.depthWrite = true;
          v.material.needsUpdate = true;
          v.userData = options.rightSideOptions;

          v.castShadow = true;
          v.receiveShadow = true;
        }
      });
      this.options.minZoom = minZoom || 0;
      this.options.maxZoom = maxZoom || 25;
      this.getObject3d().add(child);
      if (colorSpace) {
        this.setColorSpace(colorSpace);
      }
      this.getObject3d().cid = id;
      this.getObject3d().name = '模型';
      // 记录用户输入值
      this.getInputOrChangedPosition(position);
      this.getInputOrChangedScale(scale);
      this.setScale(scale);
      this.setRotation(rotation);
      this.setPosition(position);
      // 模型加载前计算缩放因子
      const calculateScaleFactors = this.calculateScalingFactor(position);
      const scaledValues = Model.updateScale(scale, calculateScaleFactors);
      // 更新缩放
      this.setScale(scaledValues);
      // 模型加载后需要乘以缩放倍
      const { animations } = model;
      if (animations.length > 0) {
        const mixer = new THREE.AnimationMixer(child);
        this.animationPlayer = mixer.clipAction(animations[0]);
        this.animationPlayer.loop = isAnimationLoop ? THREE.LoopRepeat : THREE.LoopOnce;
        if (isAnimationPlay) {
          this.toggleAnimationPlay(isAnimationPlay);
        }
      }
      if (options.onload) {
        options.onload();
      }
    });
  }

  // 更新rightSideOptions
  reset(options) {
    if (this.getObject3d().children.length === 0) return;
    const { position, scale, rotation, isAnimationPlay, isAnimationLoop, renderOrder, colorSpace } =
      options;
    const child = this.getObject3d().children[0];
    const envmap = this.viewer.threeLayer.getScene().envMap;
    child.renderOrder = typeof renderOrder === 'number' ? renderOrder : 1;
    child.traverse((v) => {
      if (v.isMesh) {
        v.layertype = 'modelLayer';
        if (envmap) {
          v.material.envMap = envmap;
          // v.material.envMapRotation.set(0, 0, Math.PI / 2, 'XYZ');
        }
        v.material.depthWrite = true;
        v.material.needsUpdate = true;
        v.userData = options;
      }
    });
    if (colorSpace) {
      this.setColorSpace(colorSpace);
    }
    if (scale) {
      this.setScale(scale);
    }
    if (rotation) {
      this.setRotation(rotation);
    }
    if (position) {
      this.setPosition(position);
    }

    if (this.animationPlayer) {
      this.animationPlayer.loop = isAnimationLoop ? THREE.LoopRepeat : THREE.LoopOnce;
      this.toggleAnimationPlay(isAnimationPlay);
    }
  }

  setZoom(type, value) {
    this.options[type] = value;
    this.viewer.map.fire('zoomend');
  }

  setLoop(isBool) {
    if (!this.animationPlayer) return;
    this.animationPlayer.loop = isBool ? THREE.LoopRepeat : THREE.LoopOnce;
    if (isBool) {
      this.animationPlayer.stop();
      this.animationPlayer.play();
    }
  }

  toggleAnimationPlay(isBool) {
    if (!this.animationPlayer) return;
    if (isBool) {
      this.animationPlayer.play();
    } else {
      this.animationPlayer.stop();
    }
  }

  // 计算缩放因子
  calculateScalingFactor(position) {
    // 1定义地理上的固定距离为 100 米
    const geoDistance = 100; // 地理上的 100 米
    // 2调用 this.viewer.threeLayer.distanceToVector3 方法
    const vector = this.viewer.threeLayer.distanceToVector3(geoDistance, geoDistance, position);
    // 将转换后的向量的 x 方向分量（即三维空间中的 x 轴值）取出，用于计算缩放因子
    const x1 = vector.x;
    const x2 = vector.x;
    const x3 = vector.x;
    // 3计算 x 方向的最大尺寸（在这里 x1, x2, x3 实际上是相同的值）
    const xSize = Math.max(x1, x2, x3); // 三维空间中的 x 方向尺寸
    // 4返回三维空间中的 x 方向尺寸与地理距离之间的比率，作为缩放因子
    return xSize / geoDistance;
  }

  // 缩放因子和输入缩放相乘
  static updateScale(scale, xScalingFactor) {
    return scale.map((val) => val * xScalingFactor);
  }

  setPosition(position) {
    let height = this.viewer.threeLayer.altitudeToVector3(position[2], position[2]).x;
    if (position.zType !== 'tureHeight') {
      // eslint-disable-next-line prefer-destructuring
      height = position[2];
    }
    // 更新物体的位置
    const p = this.viewer.threeLayer.coordinateToVector3([position[0], position[1]]);
    this.object3d.position.set(p.x, p.y, height);
  }

  // 处理位置变化
  handlePositionChange(position) {
    // 计算缩放因子
    const calculateScaleFactors = this.calculateScalingFactor(position);
    // 拿到缩放输入值
    const initscale = this.currentScale;
    // 计算缩放值
    const scaleValue = Model.updateScale(initscale, calculateScaleFactors);
    // 更新缩放
    this.setScale(scaleValue);
  }

  // 处理缩放变化
  handleScaleChange(scale) {
    // 拿到输入或者改变的位置
    const initialPosition = this.currentPosition;
    // 拿到输入或者改变的位置
    const calculateScaleFactors = this.calculateScalingFactor(initialPosition);
    // 计算缩放值
    const scaleValue = Model.updateScale(scale, calculateScaleFactors);
    // 重新设置缩放
    this.setScale(scaleValue);
  }

  setRenderOrder(renderorder) {
    this.object3d.traverse((v) => {
      v.renderOrder = renderorder;
    });
  }

  setScale(scale) {
    this.object3d.scale.set(...scale);
  }

  getInputOrChangedScale(scale) {
    this.currentScale = scale;
  }

  getInputOrChangedPosition(position) {
    this.currentPosition = position;
  }

  setRotation(rotation) {
    this.object3d.rotation.set(...rotation.map((v) => THREE.MathUtils.degToRad(v)));
  }

  setColorSpace(type) {
    let ctype = THREE.SRGBColorSpace;
    ctype = type === THREE.SRGBColorSpace ? type : THREE.LinearSRGBColorSpace;
    const mapList = [
      'map',
      'lightMap',
      'emmisiveMap',
      'alphaMap',
      'aoMap',
      'roughnessMap',
      'metalnessMap',
      'normalMap'
    ];
    this.getObject3d().traverse((mesh) => {
      if (mesh.isMesh) {
        // eslint-disable-next-line no-shadow
        mapList.forEach((v) => {
          if (mesh.material[v]) {
            mesh.material[v].colorSpace = ctype;
            mesh.material[v].needsUpdate = true;
          }
        });
        if (ctype === THREE.SRGBColorSpace) {
          mesh.material.color.convertSRGBToLinear();
        } else {
          mesh.material.color.convertLinearToSRGB();
        }
        mesh.material.needsUpdate = true;
      }
    });
  }

  update(key, val) {
    switch (key) {
      case 'rightSideOptions':
        this.reset(val);
        break;
      case 'position':
        this.getInputOrChangedPosition(val);
        this.setPosition(val);
        this.handlePositionChange(val);
        break;
      case 'scale':
        this.getInputOrChangedScale(val);
        this.handleScaleChange(val);
        break;
      case 'rotation':
        this.setRotation(val);
        break;
      case 'isAnimationLoop':
        this.setLoop(val);
        break;
      case 'isAnimationPlay':
        this.toggleAnimationPlay(val);
        break;
      case 'renderOrder':
        this.setRenderOrder(val);
        break;
      case 'colorSpace':
        this.setColorSpace(val);
        break;
      case 'minZoom':
      case 'maxZoom':
        this.setZoom(key, val);
        break;
      default:
        break;
    }
  }

  toggle(isBool) {
    this.object3d.visible = !!isBool;
  }

  destroy() {
    // 从场景中移除模型
    // this.viewer.threeLayer.getScene().remove(this.object3d);
    // 将模型从模型编辑器中移除
    window.viewer.funcity.layerClickHandle.transformControls.controls.detach();
    this.object3d.remove();
    // 清除材质和纹理
    this.object3d.traverse((child) => {
      if (child.isMesh) {
        const mesh = child;
        if (mesh.material.isMaterial) {
          mesh.material.dispose();
        }
        if (mesh.geometry) {
          mesh.geometry.dispose();
        }
      }
    });
    // 将模型设置为null，避免内存泄漏
    this.object3d = null;
  }

  _animation() {
    if (this.animationPlayer) {
      this.animationPlayer.getMixer().update(this.clock.getDelta());
    }
  }
}
