/* eslint-disable no-restricted-properties */

import { BaseObject } from 'maptalks.three';
import { TextureLoader, RepeatWrapping, Group, Vector2 } from 'three';

import Atmosphere from './effects/atmosphere';
import AtmosphereInner from './effects/atmosphereInner';
import EarthCloud from './effects/cloud';
import SphereLine from './effects/sphereLine';
import PointArea from './effects/pointArea';
import Plane from './effects/plane';
import Vec from './effects/vec';
import normalpic from '../../../assets/texture/earthnormal.jpg';
// import ppp from '../../../assets/texture/level1FoamTexture.png';
// 测试

export default class FtEarth extends BaseObject {
  constructor(config, viewer) {
    super();
    this._initOptions({
      map: viewer.map,
      earthConfig: config,
      bloom: false
    });
    this.effects = {};
    this.viewer = viewer;
    this.config = config;
    // this.clock = new Clock();
    this.normalTexture = this.getloader().load(normalpic);
    this.normalTexture.offset.x = 0.25;
    this.normalTexture.wrapS = RepeatWrapping;
    this._createGroup();
    this.initEffects();
    this.getObject3d().position.set(0, 0, -180000);
    this.atmosphereMeshName = ['glowMeshInner', 'glowOutMeshInner', 'glowOutMesh', 'glowMesh'];
    this.rotateOffset = new Vector2(0, 0);
    window.earth = this;
  }

  initEffects() {
    const { effects } = this.config;
    if (effects) {
      effects.forEach((effect) => {
        switch (effect.type) {
          case 'pointArea':
            this.initPointArea(effect.config, effect.id);
            break;
          case 'lineArea':
            this.initArea(effect.config, effect.id);
            break;
          case 'cloud':
            this.initCloud(effect.config, effect.id);
            break;
          case 'plane':
            this.initPlane(effect.config, effect.id);
            break;
          case 'vec':
            this.initVec(effect.config, effect.id);
            break;
          default:
            break;
        }
      });
    }
    this.initAtmosphere();
  }

  initPlane(effconfig, id) {
    const planeEffect = new Plane(effconfig);
    if (this.normalTexture) {
      planeEffect.setNormalTexture(this.normalTexture);
    }
    this.effects[id] = { type: 'plane', object: planeEffect };
    planeEffect.onReady((mesh) => {
      // 设置平面的渲染顺序为 0（最先渲染）
      this.addMeshToScene(mesh, 0);
    });
  }

  /**
   * 添加mesh到场景并配置渲染顺序
   * @param {Mesh} mesh Three.js mesh对象
   * @param {number} renderOrder 渲染顺序
   */
  addMeshToScene(mesh, renderOrder) {
    const meshToAdd = mesh;
    meshToAdd.renderOrder = renderOrder;
    this.getObject3d().add(meshToAdd);
  }

  initArea(effconfig, id) {
    if (!this.areaGroup) {
      const group = new Group();
      group.name = 'areaLine';
      // 设置线条组的渲染顺序为 8
      group.renderOrder = 8;
      this.getObject3d().add(group);
      this.areaGroup = group;
    }
    const line = new SphereLine(effconfig);
    this.effects[id] = { type: 'lineArea', object: line };
    this.line = line;
    this.line.line.then((res) => {
      this.areaGroup.add(res);
    });
  }

  initPointArea(effconfig, id) {
    const pointarea = new PointArea(effconfig);
    this.effects[id] = { type: 'pointArea', object: pointarea };
    // 设置点阵的渲染顺序为 5
    pointarea.mesh.renderOrder = 5;
    this.getObject3d().add(pointarea.mesh);
  }

  initAtmosphere() {
    const atmosphere = new Atmosphere();
    const atmosphereinner = new AtmosphereInner();
    if (this.config.atmosphere === 'both' || this.config.atmosphere === 'outside') {
      atmosphere
        .createAtmoSphere({
          radius: 156500,
          color: '#1D77F8',
          opacity: 1
        })
        .forEach((mesh) => {
          this.getObject3d().add(mesh);
        });
    }
    if (this.config.atmosphere === 'both' || this.config.atmosphere === 'inside') {
      atmosphereinner
        .createAtmosphereInner({
          radius: 210000,
          color: '#ffffff',
          opacity: 0.5
        })
        .forEach((mesh) => {
          this.getObject3d().add(mesh);
        });
    }
  }

  initCloud(effconfig, id) {
    const cloud = new EarthCloud({
      radius: effconfig.radius,
      cloudUrl: effconfig.cloudUrl,
      speed: effconfig.speed,
      opacity: effconfig.opacity,
      direction: effconfig.direction || 0
    });
    this.effects[id] = { type: 'cloud', object: cloud };
    // 设置云层的渲染顺序为 10（在平面之后渲染）
    cloud.cloud.renderOrder = 10;
    this.getObject3d().add(cloud.cloud);
  }

  initVec(effconfig, id) {
    const vecEffect = new Vec(effconfig, this.viewer);
    this.effects[id] = { type: 'vec', object: vecEffect };
    // 设置矢量面的渲染顺序为 5
    vecEffect.mesh.renderOrder = 5;
    this.getObject3d().add(vecEffect.mesh);
  }

  rotateTo(rotateinfo) {
    const earthmesh = this.getObject3d();
    const { x, y } = rotateinfo;
    const container = this.options.map.getContainer();
    const screenTrueHeight =
      2 *
      Math.tan((Math.PI / 180) * (this.options.map.getFov() / 2)) *
      (this.options.map.getFrustumAltitude() + 180000);
    const screenTrueWidth = (container.clientHeight / container.clientWidth) * screenTrueHeight;
    const rotateXdelta = (x * screenTrueHeight) / 150000;
    const rotateYdelta = (y * screenTrueWidth) / 150000;

    const formerroatate = earthmesh.rotation.clone();
    let rotateX = formerroatate.x + rotateYdelta;
    let rotateY = formerroatate.y + rotateXdelta;
    // 计算X轴
    if (formerroatate.x + y > Math.PI / 2) {
      rotateX = Math.PI / 2;
    } else if (formerroatate.x + y < -Math.PI / 2) {
      rotateX = -Math.PI / 2;
    }
    // 计算Y轴
    if (formerroatate.y + x > Math.PI) {
      rotateY = -2 * Math.PI + formerroatate.y + x;
    } else if (formerroatate.y + x < -Math.PI) {
      rotateY = 2 * Math.PI + formerroatate.y + x;
    }
    earthmesh.rotation.set(rotateX, rotateY, 0);
    const cureuler = earthmesh.rotation;
    this.curPosition = { x: (-cureuler.y * 180) / Math.PI, y: (cureuler.x * 180) / Math.PI };
  }

  setRotate(rotate) {
    const earthmesh = this.getObject3d();
    earthmesh.rotation.set(rotate[0], rotate[1], 0);
    const cureuler = earthmesh.rotation;
    this.curPosition = { x: (-cureuler.y * 180) / Math.PI, y: (cureuler.x * 180) / Math.PI };
  }

  updateEffectByZoom(zoom) {
    if (zoom > 6 || zoom < 5) {
      return;
    }
    const curopasity = 6 - zoom;
    const ekeys = Object.keys(this.effects);
    ekeys.forEach((key) => {
      const effect = this.effects[key];
      if (effect.object.setOpacity) {
        effect.object.setOpacity(curopasity);
      }
    });
    // this.cloud.cloud.material.opacity = curopasity * this.cloud.cloud.material.formerOpacity;
    // this.areaGroup.traverse((child) => {
    //   if (child.isMesh) {
    //     child.material.opacity = curopasity;
    //   }
    // });
  }

  // _animation() {
  //   this.getObject3d().rotateY(0.01);
  // }

  getloader() {
    if (this.loader) {
      return this.loader;
    }
    this.loader = new TextureLoader();
    return this.loader;
  }

  _animation() {
    // const delta = this.clock.getDelta();
    const ekeys = Object.keys(this.effects);
    ekeys.forEach((key) => {
      const effect = this.effects[key];
      if (effect.object.update) {
        effect.object.update(1);
      }
    });
  }
}
