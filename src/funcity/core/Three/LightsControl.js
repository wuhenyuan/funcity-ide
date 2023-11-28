/* eslint-disable no-unused-vars */
/* eslint-disable class-methods-use-this */

const { THREE, maptalks } = window;
export default class LightsControl {
  constructor(lightGroup, threeLayer, scene) {
    this.lights = lightGroup;
    this.threeLayer = threeLayer;
    this.scene = scene;
  }

  list() {
    return this.lights.children;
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

  // 设置颜色
  setColor(id, val) {
    const target = this.findLightByUUID(id);
    if (target) {
      target.color = new THREE.Color(val);
    }
    return this.lights;
  }

  // 设置距离 平行光没有
  setDistance(id, val) {}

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
  setFocus(id, lonlat, height) {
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
        light.shadow.mapSize.set(val);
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
  setStartPosition(id, val) {}

  // 设置最大范围
  setMaxRenge(id, val) {}

  // 天空颜色
  setSkyColor(id, val) {}

  // 设置地面颜色
  setGroundColor(id, val) {}

  // 设置可见性
  setVisible(id, val) {}
}
