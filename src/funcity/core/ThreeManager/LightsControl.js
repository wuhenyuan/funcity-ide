/*
 * @Author: 苏东鹏
 * @Date: 2023-11-28 11:45:14
 * @LastEditors: cy
 * @LastEditTime: 2024-01-19 16:50:32
 * @Description:灯光管理器
 */
/* eslint-disable no-unused-vars */
/* eslint-disable class-methods-use-this */

import * as maptalks from 'maptalks';
import * as THREE from '@/funcity/lib/three144';

export default class LightsControl {
  constructor(viewer) {
    this.viewer = viewer;
    this.threeLayer = viewer.threeLayer;
    this.lightGroup = new THREE.Group();
    const scene = this.threeLayer.getScene();
    scene.add(this.lightGroup);

    this.initDefaultLight();
  }

  initDefaultLight() {
    const light = new THREE.AmbientLight(0xffffff, 2); // soft white light
    this.lightGroup.add(light);
  }

  syncCameraPosition(map) {
    return new THREE.Vector3(...map.cameraPosition);
  }

  syncCenterPosition(map) {
    const center = map.getCenter();
    const altitude = map.getFrustumAltitude();
    if (!this.threeLayer) return new Error('threeLayer未实例化');
    const z = this.threeLayer.altitudeToVector3(altitude, altitude).x;
    return this.threeLayer.coordinateToVector3(center, z);
  }

  list() {
    return this.lights.children;
  }

  findSingleByName(name) {
    const result = this.lights.children.filter((item) => item.name === name);
    return result.length !== 0 ? result[0] : undefined;
  }

  findLightsByName(name) {
    const result = this.lights.children.filter((item) => item.name === name);
    return result.length !== 0 ? result : undefined;
  }

  findLightByUUID(uuid) {
    return this.lights.children.filter((item) => item.uuid === uuid)[0];
  }

  findIndexByUUID(uuid) {
    const result = this.lights.children.findIndex((item) => item.uuid === uuid);
    return result.length !== -1 ? result : undefined;
  }

  // 设置强度
  setIntensity(id, val) {
    if (typeof val !== 'number') return new Error(`val: ${val}，为无效值`);
    const target = this.findLightByUUID(id);
    if (target) {
      target.intensity = val;
    }
    return this.lights;
  }

  // 设置颜色   半球光天空颜色
  setColor(id, val) {
    const target = this.findLightByUUID(id);
    if (target) {
      target.color = new THREE.Color(val);
    }
    return this.lights;
  }

  // 设置距离
  setDistance(id, val) {
    const target = this.findLightByUUID(id);
    if (target) {
      target.shadow.camera.far = val;
    }
  }

  // 设置旋转角
  setRotateZ(id, val) {
    const target = this.findLightByUUID(id);
    if (target) {
      target.rotation.set(target.rotation.x, target.rotation.y, val, 'XYZ');
    }
  }

  // 设置俯仰角
  setRotateY(id, val) {
    const target = this.findLightByUUID(id);
    if (target) {
      target.rotation.set(target.rotation.x, val, target.rotation.z, 'XYZ');
    }
  }

  setRotateX(id, val) {
    const target = this.findLightByUUID(id);
    if (target) {
      target.rotation.set(val, target.rotation.y, target.rotation.z, 'XYZ');
    }
  }

  // 设置焦点 平行光
  setTargetPosition(id, lonlat, height) {
    const light = this.findLightByUUID(id);
    if (light) {
      const coordinate = new maptalks.Coordinate(...lonlat);
      const result = this.threeLayer.coordinateToVector3(coordinate, height);
      light.target.postion.copy(result);
    }
  }

  // 设置阴影
  setShadow(id, property, val) {
    if (typeof val !== 'number') return new Error(`val: ${val}，为无效值`);
    const light = this.findLightByUUID(id);
    const handle = {
      mapSize: () => {
        light.shadow.mapSize.set(val, val);
      },
      bias: () => {
        light.shadow.bias = val;
      },
      radius: () => {
        light.shadow.radius = val;
      }
    };
    return light && handle[property]();
  }

  // 设置起点位置
  setStartPosition(id, lonlat, height) {
    if (!this.threeLayer) return new Error('this.threeLayer为undefined');
    let z;
    if (height) {
      const altitude = height;
      z = this.threeLayer.altitudeToVector3(altitude, altitude).x;
    }
    const result = this.threeLayer.coordinateToVector3(lonlat, z);
    const light = this.findLightByUUID(id);
    if (light) {
      light.postion.copy(result);
    }
    return light.postion;
  }

  // 设置最大范围
  setMaxRenge(id, val) {}

  // 设置地面颜色
  setGroundColor(id, val) {
    const light = this.findLightByUUID(id);
    if (light && light.type === 'HemisphereLight') {
      light.color = new THREE.Color(val);
    }
  }

  // 设置可见性
  setVisible(id, val) {
    if (this.findLightByUUID(id)) this.findLightByUUID(id).visible = Boolean(val);
  }

  setFocus(id, val) {
    const light = this.findLightByUUID(id);
    if (light && light.shadow) {
      light.shadow.focus = Number(val);
    }
  }

  followCamera(id) {
    const light = this.findLightByUUID(id);
    if (light) {
      this.followList.push(light);
      return 'succeed';
    }
    return 'fail';
  }

  registEventRendering(map, callback) {
    map.on(
      'moving dragrotating animating zooming touchacting',
      () => {
        // handle
        const newPosition = this.syncCameraPosition(map);
        if (newPosition) {
          this.followList.forEach((light) => {
            light.position.copy(newPosition);
          });
        }

        if (callback && callback instanceof Function) {
          callback();
        }
      },
      this
    );
  }
}
