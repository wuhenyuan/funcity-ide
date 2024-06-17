/* eslint-disable no-param-reassign */
/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2024-03-04 16:59:06
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-06-14 11:58:00
 * @FilePath: \funcity-ide\src\funcity\core\ThreeManager\LightHandler.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import * as THREE from '../../lib/three144';
import LightsGroup from './LightsGroup';
import MapMesh from '../../utils/MapMesh';

class LightHandler {
  constructor(viewer, data) {
    this.viewer = viewer;
    this.initLights(data);
    // this.initTestObj();
  }

  initTestObj() {
    const geometry = new THREE.BoxGeometry(1000, 1000, 1000);
    const material = new THREE.MeshPhongMaterial({ color: new THREE.Color(0xff00ff) });
    for (let i = 0; i < 10000; i += 1) {
      const mesh = new THREE.Mesh(geometry, material);
      const m = new MapMesh(mesh, {}, this.viewer.threeLayer);

      const scale = Math.random();
      mesh.scale.set(scale, scale, scale);
      mesh.position.set(
        164871.1883734579 + (Math.random() - 0.5) * 100000,
        36355.04559352547 + (Math.random() - 0.5) * 100000,
        0
      );
      this.viewer.threeLayer.addMesh(m);

      mesh.receiveShadow = true;
      mesh.castShadow = true;
    }
    // const mhelper = new THREE.AxesHelper(10000);
    // mesh.add(mhelper);

    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(100000, 100000),
      new THREE.MeshPhongMaterial({ color: new THREE.Color(0xffffff) })
    );
    const p = new MapMesh(plane, {}, this.viewer.threeLayer);
    this.viewer.threeLayer.addMesh(p);
    plane.receiveShadow = true;
    plane.position.set(164871.1883734579, 36355.04559352547, 0);
  }

  update(key, lightConfig) {
    if (key === '新增灯光') {
      this.lightUtils.addLightByType(lightConfig);
      return;
    }
    if (key === '删除灯光') {
      this.lightUtils.remove(lightConfig.index);
      return;
    }
    const { index, type } = lightConfig;
    const light = this.lightUtils.getLightByIndex(index);
    if (!light) return;
    if (key === 'type') {
      this.lightUtils.remove(light.cid);
      this.lightUtils.addLightByType(lightConfig);
      return;
    }
    switch (type) {
      case 'spotLight':
        this.updateSpotLight(key, lightConfig, light);
        break;
      case 'directionalLight':
        this.updateDirectionalLight(key, lightConfig, light);
        break;
      case 'ambientLight':
        LightHandler.updateAmbientLight(key, lightConfig, light);
        break;
      case 'PointLight':
        LightHandler.updatePointLight(key, lightConfig, light);
        break;
      case 'HemisphereLight':
        LightHandler.updateHemisphereLight(key, lightConfig, light);
        break;
      default:
        break;
    }
  }

  updateSpotLight(key, lightConfig, alight) {
    const light = alight;
    const val = lightConfig[key];
    switch (key) {
      case 'show':
        this.lightUtils.toggleByCid(lightConfig.index, lightConfig.show);
        break;
      case 'target':
        this.lightUtils.setTargetPosition(light, lightConfig.target);
        this.lightUtils.updateHelper(lightConfig);
        break;
      case 'position':
        this.lightUtils.setLightPosition(light, lightConfig.position);
        this.lightUtils.updateHelper(lightConfig);
        break;
      case 'distance':
        light.distance = val;
        this.lightUtils.updateHelper(lightConfig);
        break;
      case 'angle':
        light.angle = THREE.MathUtils.degToRad(val);
        this.lightUtils.updateHelper(lightConfig);
        break;
      case 'intensity':
        light[key] = val;
        break;
      case 'isCastShadow':
        light.castShadow = val;
        break;
      case 'color':
        light[key] = new THREE.Color(val);
        break;
      case 'bias':
      case 'focus':
      case 'radius':
      case 'mapSize':
      case 'shadowArea':
        this.lightUtils.setLightShadow(light, lightConfig);
        break;
      case 'isHelper':
        this.lightUtils.switchLightHelper(lightConfig);
        break;
      default:
        break;
    }
  }

  updateDirectionalLight(key, lightConfig, alight) {
    const light = alight;
    const val = lightConfig[key];
    switch (key) {
      case 'show':
        // light.visible = lightConfig.show;
        this.lightUtils.toggleByCid(lightConfig.index, lightConfig.show);
        break;
      case 'target':
        this.lightUtils.setTargetPosition(light, lightConfig.target);
        this.updateLightTargetPosition(lightConfig, light);
        break;
      case 'rotateX':
      case 'rotateY':
      case 'distance':
        this.updateLightTargetPosition(lightConfig, light);
        break;
      case 'intensity':
        light[key] = val;
        break;
      case 'isCastShadow':
        light.castShadow = val;
        break;
      case 'color':
        light[key] = new THREE.Color(val);
        break;
      case 'bias':
      case 'focus':
      case 'radius':
      case 'mapSize':
      case 'shadowArea':
        this.lightUtils.setLightShadow(light, lightConfig);
        break;
      case 'isHelper':
        this.lightUtils.switchLightHelper(lightConfig);
        break;
      default:
        break;
    }
  }

  updateLightTargetPosition(lightConfig, light) {
    const { pos } = this.lightUtils.getLightPositionAndDisitance(lightConfig);
    light.position.copy(pos);

    light.shadow.camera.far = lightConfig.distance * 2;
    light.shadow.camera.updateProjectionMatrix();

    if (lightConfig.isHelper) {
      this.lightUtils.lightGroup.children.find((v) => v.cid === `${light.cid}-helper`)?.update();
    }
  }

  static updateAmbientLight(key, lightConfig, alight) {
    const light = alight;
    const val = lightConfig[key];
    switch (key) {
      case 'show':
        light.visible = lightConfig.show;
        break;
      case 'intensity':
        light[key] = val;
        break;
      case 'color':
        light[key] = new THREE.Color(val);
        break;
      default:
        break;
    }
  }

  initLights(data) {
    this.lightUtils = new LightsGroup(this.viewer.threeLayer, data);
    this.lights = this.lightUtils.lightGroup;
    this.viewer.threeLayer.getScene().add(this.lights);
  }

  resetLights(data) {
    if (!this.viewer.threeLayer.getScene()) return;
    if (this.lights) {
      this.viewer.threeLayer.getScene()?.remove(this.lights);
    }
    this.initLights(data);
  }
}

export default LightHandler;
