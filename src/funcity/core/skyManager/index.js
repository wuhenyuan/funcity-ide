import { Vector2, Vector3, Group, Object3D } from 'three';
import Sky from './sky';
import { BaseObject } from 'maptalks.three';
import { MathTool } from '../../utils';

/**
 * 天空管理器
 */
const Config = {
  type: 'sky',
  // skyType: 'dynamic', // 动态云
  skyType: 'dynamic', // 动态云
  cloudType: 2, // 0: 高层云 1: 双层云 2：积云 3：积雨云
  cloudy: 0.5, // 云层密度 范围[0, 1]
  speed: 0.04, // 速度 风速 范围[0, 1]
  angle: 0, // 风向角度 范围[0, 360]
  enableSunLight: true, // 是否启用太阳光
  enableCloud: true, // 是否启用云效果
  time: 15, // 时间（单位时） 范围[0, 24] 日出6， 日落18
  exposure: 1, // 曝光等级
  height: 1100, // 云层高度
  thickness: 0.9 // 云厚度 范围[0, 10]
};

export default class SkyManager extends BaseObject {
  constructor(threeLayer, params = {}, publicPath) {
    super();
    this.layer = threeLayer;
    this.renderer = threeLayer.getThreeRenderer();
    this.scene = threeLayer.getScene();
    this.camera = threeLayer.getCamera();
    this._createGroup();

    this.getObject3d().isSkyGroup = true;
    this.getObject3d().ignoreRaycast = true;
    this.sky = new Sky(
      this.renderer,
      this.scene,
      this.camera,
      publicPath
        ? `${publicPath}version-test/assets/scene/skyTextures/`
        : `http://10.0.3.243:60034/version-test/assets/scene/skyTextures/`
    );
    this.skyMesh.bloom = false;
    this.skyMesh.renderOrder = -1;
    this.getObject3d().add(this.skyMesh);
    this.cloudMesh.bloom = false;
    this.cloudMesh.renderOrder = -1;
    this.getObject3d().add(this.cloudMesh);
    this.sky.sunLight.bloom = false;
    this.getObject3d().add(this.sky.sunLight);
    this._initOptions({ layer: threeLayer, bloom: false, ...params });
    this.update({ enabled: true, ...params });
    this.resize(threeLayer.map.width, threeLayer.map.height);
  }

  set enabled(value) {
    this._enabled = !!value;
    this.getObject3d().visible = !!value;
  }

  get enabled() {
    return this._enabled;
  }

  render() {
    if (!this.sky || !this.enabled) {
      this.getObject3d().visible = false;
      return;
    }
    // this.layer.getMeshes().forEach((mesh) => {
    //   mesh.getObject3d().visible = false;
    // });
    // // this.scene.traverse((child) => {
    // //   if (child.isMesh) {
    // //     child.visible = false;
    // //   }
    // // });
    const z = this.options.layer.distanceToVector3(0, 0).x;
    const center = this.options.layer.map.getCenter();
    const centetpoint = this.options.layer.coordinateToVector3([center.x, center.y], z);
    // console.log(centetpoint);
    this.sky.cameraTarget.copy(centetpoint);
    const formerposition = new Vector3().setFromMatrixPosition(this.sky.camera.matrix);
    this.sky.camera.position.set(formerposition.x, formerposition.y, formerposition.z);
    this.sky.render();
    // this.scene.traverse((child) => {
    //   if (child.isMesh) {
    //     child.visible = true;
    //   }
    // });
    // this.layer.getMeshes().forEach((mesh) => {
    //   mesh.getObject3d().visible = true;
    //   mesh.getObject3d().visible = mesh.isVisible();
    // });
  }

  _animation() {
    this.render();
  }

  update(config) {
    const _config = {
      ...Config,
      ...config
    };

    this.enabled = _config.enabled && _config.isOpen;

    const scaleFactor = 10000.0; // 缩放因子

    this.sky.cloud.cloudType = _config.cloudType;
    this.sky.cloud.useAdvancedProperties = false;
    this.sky.cloud.cloudy = _config.cloudy;
    this.sky.cloud.globalWindSpeed = _config.speed * scaleFactor;
    this.sky.cloud.verticalShapeWindSpeed = 400.0; // 垂直形状速度
    this.sky.cloud.verticalErosionWindSpeed = 100.0; // 垂直侵蚀速度
    this.sky.cloud.windDirection = new Vector2(
      Math.cos((_config.angle / 180) * Math.PI),
      -Math.sin((_config.angle / 180) * Math.PI)
    );

    this.sky.cloud.lowestCloudAltitude = Number(_config.height);
    this.sky.cloud.cloudThickness = _config.thickness * scaleFactor;

    this.sky.sunLight.visible = !!_config.enableSunLight;

    this.sky.sunLight.lookAt(new Vector3());

    if (_config.enableCloud) {
      if (_config.skyType === 'dynamic') {
        this.sky.type = Sky.SKY_DYNAMIC;
        this.sky.cloud.setEnabled(true);
      }
    } else {
      this.sky.cloud.setEnabled(false);
    }

    this.sky.dayTime = _config.time;
    this.sky.autoSun = false;
    this.sky.numLightSteps = 12;

    this.sky.exposure = _config.exposure;
  }

  resize(w, h) {
    if (this.sky) this.sky.resize(w, h);
  }

  dispose() {}

  get skyMesh() {
    return this.sky._skyMesh;
  }

  get cloudMesh() {
    return this.sky.cloud._cloudMesh;
  }
}
