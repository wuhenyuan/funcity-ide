/* eslint-disable no-param-reassign */
/* eslint-disable import/extensions */
/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2024-03-25 14:52:03
 * @LastEditors: cy
 * @LastEditTime: 2024-04-12 15:59:18
 * @FilePath: \funcity-ide\src\funcity\core\entity\model\Model.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { BaseObject } from 'maptalks.three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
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

  loadGltfModel(options) {
    const loader = new GLTFLoader();
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('three/examples/jsm/libs/draco/');
    loader.setDRACOLoader(dracoLoader);

    const { url, id, name, enable } = this.options;
    const { position, scale, rotation, isAnimationPlay, isAnimationLoop, renderOrder } =
      this.options.rightSideOptions;
    loader.load(setMinioUrl(url, this.viewer.baseUrl), (model) => {
      const child = model.scene;
      child.up = new THREE.Vector3(0, 0, 1);
      child.visible = !!enable;
      child.name = name;
      child.cid = id;
      const envmap = this.viewer.threeLayer.getScene().envMap;
      child.renderOrder = typeof renderOrder === 'number' ? renderOrder : 1;

      child.traverse((v) => {
        if (v.isMesh) {
          v.layertype = 'modellyaer';
          if (envmap) {
            v.material.envMap = envmap;
            // v.material.envMapRotation.set(0, 0, Math.PI / 2, 'XYZ');
          }
          v.material.depthWrite = true;
          v.material.needsUpdate = true;
        }
      });
      this.getObject3d().add(child);

      this.setScale(scale);
      this.setRotation(rotation);
      this.setPosition(position);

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

  setPosition(position) {
    const height = this.viewer.threeLayer.altitudeToVector3(position[2], position[2]).x;
    const p = this.viewer.threeLayer.coordinateToVector3([position[0], position[1]]);
    this.object3d.position.set(p.x, p.y, height);
  }

  setRenderOrder(renderorder) {
    this.object3d.traverse((v) => {
      v.renderOrder = renderorder;
    });
  }

  setScale(scale) {
    this.object3d.scale.set(...scale);
  }

  setRotation(rotation) {
    this.object3d.rotation.set(...rotation.map((v) => THREE.MathUtils.degToRad(v)));
  }

  update(key, val) {
    switch (key) {
      case 'position':
        this.setPosition(val);
        break;
      case 'scale':
        this.setScale(val);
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
