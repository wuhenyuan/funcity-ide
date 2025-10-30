/* eslint-disable import/no-extraneous-dependencies */
/* eslint-disable default-case */
/* eslint-disable no-param-reassign */
/*
 * LightSource的物体无法接收云阴影
 * aerialPerspectiveEffect.sky = true下无法看到star
 */
import starsBin from '@/assets/atmosphere/stars.bin';
import cloudPng from '@/assets/clouds/local_weather.png';
import shapeBin from '@/assets/clouds/shape.bin';
import shapeDetailBin from '@/assets/clouds/shape_detail.bin';
import stbnBin from '@/assets/clouds/stbn.bin';
import turbulencePng from '@/assets/clouds/turbulence.png';
import {
  AerialPerspectiveEffect,
  getECIToECEFRotationMatrix,
  getMoonDirectionECI,
  getSunDirectionECI,
  LightingMaskPass,
  PrecomputedTexturesGenerator,
  SkyLightProbe,
  SkyMaterial,
  SunDirectionalLight
} from '@takram/three-atmosphere';
import {
  CLOUD_SHAPE_DETAIL_TEXTURE_SIZE,
  CLOUD_SHAPE_TEXTURE_SIZE,
  CloudsEffect
} from '@takram/three-clouds';
import {
  DataTextureLoader,
  Ellipsoid,
  Geodetic,
  parseUint8Array,
  radians,
  STBNLoader
} from '@takram/three-geospatial';
import { DitheringEffect, LensFlareEffect } from '@takram/three-geospatial-effects';
import {
  BlendFunction,
  EffectComposer,
  EffectPass,
  FXAAEffect,
  NormalPass,
  RenderPass,
  ToneMappingEffect,
  ToneMappingMode
} from 'postprocessing';
import {
  Clock,
  Data3DTexture,
  EquirectangularReflectionMapping,
  Group,
  HalfFloatType,
  Layers,
  LinearFilter,
  LinearMipMapLinearFilter,
  Matrix4,
  Mesh,
  NoColorSpace,
  NoToneMapping,
  PCFSoftShadowMap,
  PlaneGeometry,
  RedFormat,
  RepeatWrapping,
  TextureLoader,
  Vector3
} from 'three';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader';
// import { GUI } from 'three/examples/jsm/libs/lil-gui.module.min';
import { patchMeshStandardMaterial } from '@/utils/material';
// import { initCloudsGui } from './gui';
import Stars from './Stars';

const east = new Vector3();
const north = new Vector3();
const up = new Vector3();

let geodetic;
let position;

const params = {
  ToneMapping: {
    toneMappingMode: `ACES_FILMIC`,
    toneMappingExposure: 5
  },
  Location: {
    longitude: 0,
    latitude: 67,
    height: 0,
    offsetX: 0,
    offsetY: 0,
    offsetZ: 0
  },
  Effects: {
    lensflare: true
  },
  LocalDate: {
    dayOfYear: 190,
    timeOfDay: 8.5,
    speed: -0.1,
    enabledAnimation: false
  },
  Atmsphere: {
    correctAltitude: true,
    photometric: true
  },
  AerialPerspective: {
    enabled: true,
    transmittance: true,
    inscatter: true,
    cameraNear: 200,
    cameraFar: 20000
  },
  Light: {
    skyLightIntensity: 1,
    sunLightIntensity: 0.6,
    ambientLightIntensity: 0.1
  },
  BaseMap: {
    intensity: 0.6
  },
  LensFlareEffect: {
    enabled: true,
    intensity: 0.1,
    thresholdLevel: 1,
    thresholdRange: 1
  },
  SMAA: {
    enabled: true,
    edgeDetectionThreshold: 0.02,
    predicationThreshold: 0.002,
    predicationScale: 1
  },
  FXAA: {
    enabled: true,
    samples: 12,
    minEdgeThreshold: 0.001,
    maxEdgeThreshold: 0.5,
    subpixelQuality: 0.1
  },
  Bloom: {
    enabled: true,
    intensity: 4,
    radius: 1,
    levels: 5,
    luminanceEnabled: false,
    luminanceThreshold: 0.5,
    luminanceSmoothing: 0.5,
    ignoreBackground: true
  },
  LightingMask: {
    showMask: true,
    invertMask: false,
    disableMask: false
  }
};

const LIGHTING_MASK_LAYER = 10;
const DefaultCenter = [112.113049, 23.498568, 0];

class CityRenderer {
  constructor(viewer, options) {
    this.viewer = viewer;
    patchMeshStandardMaterial();
    // this.options = params;
    this.options = options || {};
    this.threeLayer = viewer.threeLayer;
    this.map = viewer.map;
    this.threeLayer = viewer.threeLayer;
    this.lightMaskLayer = LIGHTING_MASK_LAYER;
    this.isAutoUpdateShadow = true;
    this.params = params;
    const [longitude, latitude, height] = DefaultCenter;
    this.params.Location.longitude = longitude;
    this.params.Location.latitude = latitude;
    this.params.Location.height = height;

    this.offsetPosition = new Vector3(-164500, -110000, 88500);
    this.atmosphereLocation = {
      worldToECEFMatrix: new Matrix4(),
      inertialToECEFMatrix: new Matrix4()
    };
    this.testOffset = new Vector3(0, 0, 0);
    this.init();
  }

  addStars(textures) {
    this.stars = new Stars({
      data: starsBin,
      pointSize: 1,
      intensity: 10,
      background: true,
      atmosphereContext: {
        textures,
        ellipsoid: this.aerialPerspective.ellipsoid,
        correctAltitude: this.params.Atmsphere.correctAltitude,
        transientStates: {
          sunDirection: this.sunDirection,
          moonDirection: this.moonDirection,
          ...this.atmosphereLocation
        }
      }
    });
    this.stars.frustumCulled = false;
    this.scene.add(this.stars);
  }

  init() {
    this.map.options.cameraFarUndergroundInMeter = 1000000;
    const gl = this.threeLayer.getThreeRenderer();
    const scene = this.threeLayer.getScene();
    const camera = this.threeLayer.getCamera();
    gl.shadowMap.enabled = true;
    gl.shadowMap.autoUpdate = true;
    gl.shadowMap.needsUpdate = true;

    this.renderer = gl;
    this.camera = camera;
    this.scene = scene;
    this._init();
  }

  async _init() {
    const { scene } = this;
    const { camera } = this;
    const { renderer } = this;

    this.sunDirection = new Vector3();
    this.moonDirection = new Vector3();

    const [epoch, offset] =
      DefaultCenter[0] != null
        ? (() => {
            const [longitude] = DefaultCenter;
            return [Date.UTC(2025, 0, 1, 0, 0, 0, 0), longitude / 15];
          })()
        : [+new Date(2025, 0, 1, 0, 0, 0, 0), 0];

    this.epoch = epoch;
    this.offset = offset;

    // A midnight sun in summer.
    this.referenceDate = new Date('2000-06-01T10:00:00Z');
    // this.referenceDate = new Date("2025-01-01T03:00:00Z");
    const [longitude, latitude, height] = DefaultCenter;
    geodetic = new Geodetic(radians(longitude), radians(latitude), height);
    position = geodetic.toECEF();

    this.clock = new Clock();

    // ==========================================================
    // MARK: 天光和太阳光
    // =============================

    // SkyMaterial disables projection. Provide a plane that covers clip space.
    this.skyMaterial = new SkyMaterial({
      // groundAlbedo: new Color(0xff0000)
    });
    const sky = new Mesh(new PlaneGeometry(2, 2), this.skyMaterial);
    sky.frustumCulled = false;
    sky.name = 'sky';
    scene.add(sky);
    this.sky = sky;

    // SkyLightProbe computes sky irradiance of its position.
    const skyLight = new SkyLightProbe();
    this.skyLight = skyLight;
    scene.add(skyLight);
    // skyLight.visible = false;

    // SunDirectionalLight computes sunlight transmittance to its target position.
    const sunLight = new SunDirectionalLight({ distance: 3000 });
    this.sunLight = sunLight;
    const lightTargetPosition = this.threeLayer.coordinateToVector3(this.map._center);
    sunLight.target.position.copy(lightTargetPosition);
    this.sunLight.intensity = this.params.Light.sunLightIntensity;
    const d = 1600;
    sunLight.castShadow = true;
    sunLight.shadow.intensity = 1.0;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.near = 1;
    sunLight.shadow.camera.far = 4000;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.bias = -0.002;
    sunLight.shadow.normalBias = 0.002;
    sunLight.shadow.radius = 4;
    scene.add(sunLight);
    scene.add(sunLight.target);

    // this.ambientLight = new AmbientLight(0xffffff, 0.1); // 创建环境光
    // scene.add(this.ambientLight);

    const group = new Group();
    this.group = group;
    Ellipsoid.WGS84.getEastNorthUpFrame(position).decompose(
      group.position,
      group.quaternion,
      group.scale
    );
    scene.add(group);
    renderer.toneMapping = NoToneMapping;
    renderer.toneMappingExposure = this.options.atmosphere.toneMappingExposure;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = PCFSoftShadowMap;

    // ==========================================================
    // MARK: composer
    // =============================

    // Use floating-point render buffer, as radiance/luminance is stored here.
    const composer = new EffectComposer(renderer, {
      frameBufferType: HalfFloatType,
      multisampling: 4
    });
    this.composer = composer;

    const aerialPerspective = new AerialPerspectiveEffect(camera);
    aerialPerspective.sky = false;
    aerialPerspective.sunLight = true;
    aerialPerspective.skyLight = true;
    aerialPerspective.albedoScale = 1 / Math.PI;
    this.aerialPerspective = aerialPerspective;

    // light mask
    this.lightMaskLayers = new Layers();
    this.lightMaskLayers.enable(this.lightMaskLayer);
    this.lightingMaskPass = new LightingMaskPass(scene, camera);
    this.lightingMaskPass.selectionLayer = this.lightMaskLayer;

    // cloud
    // For the lighting in AerialPerspectiveEffect to work, we must provide a
    // normal buffer. Alternatively, this can be sourced from the MRT output.
    const normalPass = new NormalPass(scene, camera);
    this.normalPass = normalPass;
    normalPass.renderTarget.samples = 4;
    aerialPerspective.normalBuffer = normalPass.texture;
    const clouds = new CloudsEffect(camera);
    this.clouds = clouds;

    // 设置云层默认值
    clouds.coverage = 0.3;
    clouds.localWeatherVelocity.set(0.01, 0);
    clouds.shadow.farScale = 0.25;
    clouds.shadow.maxFar = 1e5;
    clouds.shadow.cascadeCount = 2;
    clouds.shadow.mapSize.set(512, 512);
    clouds.shadow.splitMode = 'practical';
    clouds.shadow.splitLambda = 0.71;
    clouds.cloudLayers[0].altitude = 2000; // r层
    clouds.cloudLayers[1].altitude = 3000; // g层
    clouds.cloudLayers[2].altitude = 5000; // b层
    // 初始化云层参数
    if (this.options && this.options.skyCloud) {
      this.updateCloudOptions(this.options.skyCloud);
    }
    // 如果viewer.sky.skyCloud存在，则使用其参数更新云层
    if (this.viewer && this.viewer.sky && this.viewer.sky.skyCloud) {
      this.updateCloudOptions(this.viewer.sky.skyCloud);
    }

    clouds.events.addEventListener('change', this.onCloudsChange.bind(this));
    // clouds.cloudLayers[0].altitude = 5750
    // clouds.cloudLayers[1].altitude = 8000
    // window.clouds = clouds;

    this.atmospherePass = new EffectPass(camera, clouds, aerialPerspective);

    // this.bloomEffect = new SelectiveBloomEffect(scene, camera, {
    //   luminanceThreshold: 0.3,
    //   luminanceSmoothing: 0.2,
    //   mipmapBlur: true,
    //   intensity: 4.0
    // });
    // this.bloomEffect.ignoreBackground = true;
    this.toneMappingEffect = new ToneMappingEffect({
      mode: ToneMappingMode[this.options.atmosphere.toneMappingMode]
    });
    this.lensFlareEffect = new LensFlareEffect();
    this.ditheringEffect = new DitheringEffect();
    this.lensFlareEffectPass = new EffectPass(camera, this.lensFlareEffect, this.toneMappingEffect);

    // bloom添加到渲染管线中
    // this.bloomEffectPass = new EffectPass(camera, this.bloomEffect);

    // // SMAA Effect
    // this.smaaEffect = new SMAAEffect({
    //   blendFunction: BlendFunction.NORMAL,
    //   preset: SMAAPreset.HIGH,
    //   edgeDetectionMode: EdgeDetectionMode.COLOR,
    //   predicationMode: PredicationMode.DEPTH
    // });
    // const { edgeDetectionMaterial } = this.smaaEffect;
    // edgeDetectionMaterial.edgeDetectionThreshold = 0.02;
    // edgeDetectionMaterial.predicationThreshold = 0.002;
    // edgeDetectionMaterial.predicationScale = 1;
    // this.smaaEffectPass = new EffectPass(camera, this.smaaEffect);
    // this.composer.addPass(this.smaaEffectPass);

    // fxaa
    this.fxaaEffect = new FXAAEffect({ blendFunction: BlendFunction.NORMAL });
    this.fxaaEffectPass = new EffectPass(camera, this.fxaaEffect, this.ditheringEffect);

    // ==========================================================
    // MARK: 渲染管线
    // =============================
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(normalPass);
    composer.addPass(this.lightingMaskPass);
    composer.addPass(this.atmospherePass); //  clouds, aerialPerspective
    this.composer.addPass(this.lensFlareEffectPass); // lensFlare, toneMapping
    // this.composer.addPass(this.bloomEffectPass);
    this.composer.addPass(this.fxaaEffectPass); // fxaa, dithering

    // // Load precomputed textures.
    // Generate precomputed textures.
    const generator = new PrecomputedTexturesGenerator(renderer);
    generator.update().catch((error) => {
      console.error(error);
    });
    const { textures } = generator;

    Object.assign(this.skyMaterial, textures);
    this.sunLight.transmittanceTexture = textures.transmittanceTexture;
    this.skyLight.irradianceTexture = textures.irradianceTexture;
    Object.assign(this.aerialPerspective, textures);
    Object.assign(this.clouds, textures);
    this.addStars(textures);
    this.dateChange();
    this.updateAtmosphereMatrix();
    this.threeLayer.getRenderer().renderScene = () => {
      this.camera.near = this.map.cameraNear;
      this.camera.far = this.map.cameraFar;
      this.atmospherePass.fullscreenMaterial.uniforms.cameraFar.value =
        this.map.cameraFar - this.testOffset.y;
      this.atmospherePass.fullscreenMaterial.uniforms.cameraNear.value =
        this.map.cameraNear - this.testOffset.x;
      // if (this.lightingMaskPass) {
      //   this.lightingMaskPass.depthMaskMaterial.copyCameraSettings(camera)
      // }
      this.threeLayer.getRenderer()._syncCamera();
      this.autoUpdateTimeOfDay();
      this.render();
    };

    new TextureLoader().load(cloudPng, this.onLocalWeatherLoad.bind(this));
    new DataTextureLoader(Data3DTexture, parseUint8Array, {
      width: CLOUD_SHAPE_TEXTURE_SIZE,
      height: CLOUD_SHAPE_TEXTURE_SIZE,
      depth: CLOUD_SHAPE_TEXTURE_SIZE
    }).load(shapeBin, this.onShapeLoad.bind(this));
    new DataTextureLoader(Data3DTexture, parseUint8Array, {
      width: CLOUD_SHAPE_DETAIL_TEXTURE_SIZE,
      height: CLOUD_SHAPE_DETAIL_TEXTURE_SIZE,
      depth: CLOUD_SHAPE_DETAIL_TEXTURE_SIZE
    }).load(shapeDetailBin, this.onShapeDetailLoad.bind(this));
    new TextureLoader().load(turbulencePng, this.onTurbulenceLoad.bind(this));
    new STBNLoader().load(stbnBin, this.onSTBNLoad.bind(this));
    window.addEventListener('resize', () => {
      const w = this.map.width; //  window.innerWidth;
      const h = this.map.height; // window.innerHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
      this.composer.setSize(w, h);
    });

    // this.initEnvironment();
    // this.initGui();
  }

  onLocalWeatherLoad(texture) {
    texture.minFilter = LinearMipMapLinearFilter;
    texture.magFilter = LinearFilter;
    texture.wrapS = RepeatWrapping;
    texture.wrapT = RepeatWrapping;
    texture.colorSpace = NoColorSpace;
    texture.needsUpdate = true;
    this.clouds.localWeatherTexture = texture;
  }

  onShapeLoad(texture) {
    texture.format = RedFormat;
    texture.minFilter = LinearFilter;
    texture.magFilter = LinearFilter;
    texture.wrapS = RepeatWrapping;
    texture.wrapT = RepeatWrapping;
    texture.wrapR = RepeatWrapping;
    texture.colorSpace = NoColorSpace;
    texture.needsUpdate = true;
    this.clouds.shapeTexture = texture;
  }

  onShapeDetailLoad(texture) {
    texture.format = RedFormat;
    texture.minFilter = LinearFilter;
    texture.magFilter = LinearFilter;
    texture.wrapS = RepeatWrapping;
    texture.wrapT = RepeatWrapping;
    texture.wrapR = RepeatWrapping;
    texture.colorSpace = NoColorSpace;
    texture.needsUpdate = true;
    this.clouds.shapeDetailTexture = texture;
  }

  onTurbulenceLoad(texture) {
    texture.minFilter = LinearMipMapLinearFilter;
    texture.magFilter = LinearFilter;
    texture.wrapS = RepeatWrapping;
    texture.wrapT = RepeatWrapping;
    texture.colorSpace = NoColorSpace;
    texture.needsUpdate = true;
    this.clouds.turbulenceTexture = texture;
  }

  onSTBNLoad(texture) {
    this.aerialPerspective.stbnTexture = texture;
    this.clouds.stbnTexture = texture;
  }

  onCloudsChange(event) {
    switch (event.property) {
      case 'atmosphereOverlay':
        this.aerialPerspective.overlay = this.clouds.atmosphereOverlay;
        break;
      case 'atmosphereShadow':
        this.aerialPerspective.shadow = this.clouds.atmosphereShadow;
        break;
      case 'atmosphereShadowLength':
        this.aerialPerspective.shadowLength = this.clouds.atmosphereShadowLength;
        break;
    }
  }

  initEnvironment() {
    this.hdrEquirect = new RGBELoader().setPath('hdr/').load('portland_landing_pad_4k.hdr', () => {
      this.hdrEquirect.mapping = EquirectangularReflectionMapping;
      this.scene.environment = this.hdrEquirect;
    });
  }

  convertYearDayHour(year, dayOfYear, timeOfDay) {
    return new Date(this.epoch + (Math.floor(dayOfYear) * 24 + timeOfDay - this.offset) * 3600000);
  }

  // initGui() {
  //   const gui = new GUI();

  //   // Location Controls
  //   const locationFolder = gui.addFolder('location');
  //   locationFolder.add(this.params.Location, 'longitude', -180, 180).onChange(() => {
  //     // geodetic.longitude = value;
  //     this.updateAtmosphereMatrix();
  //   });
  //   locationFolder.add(this.params.Location, 'latitude', -90, 90).onChange(() => {
  //     // geodetic.latitude = value;
  //     this.updateAtmosphereMatrix();
  //   });
  //   locationFolder.add(this.params.Location, 'height', -30000, 30000).onChange(() => {
  //     // geodetic.height = value;
  //     this.updateAtmosphereMatrix();
  //   });
  //   locationFolder.add(this.params.Location, 'offsetX', -80000, 80000).onChange(() => {
  //     this.offsetPosition.x = this.params.Location.offsetX;
  //   });
  //   locationFolder.add(this.params.Location, 'offsetY', -80000, 80000).onChange(() => {
  //     this.offsetPosition.y = this.params.Location.offsetY;
  //   });
  //   locationFolder.add(this.params.Location, 'offsetZ', -80000, 80000).onChange(() => {
  //     this.offsetPosition.z = this.params.Location.offsetZ;
  //   });
  //   locationFolder.close();

  //   const baseMap = gui.addFolder(`Base Map`);
  //   baseMap
  //     .add(this.params.BaseMap, 'intensity', 0, 1)
  //     .step(0.01)
  //     .onChange((value) => {
  //       if (this.defaultMaterial) {
  //         this.defaultMaterial.color.setScalar(value);
  //         setTimeout(() => {
  //           this.baseLayer.group.traverse((el) => {
  //             if (el.material) el.material.color.setScalar(value);
  //           });
  //         }, 500);
  //       }
  //     });

  //   const toneMappingFolder = gui.addFolder(`Tone Mapping`);
  //   const toneMappingMode = Object.keys(ToneMappingMode);

  //   // Tone Mapping
  //   toneMappingFolder
  //     .add(this.params.ToneMapping, 'toneMappingMode')
  //     .options(toneMappingMode)
  //     .onChange((value) => {
  //       console.log(value);
  //       this.toneMappingEffect.mode = ToneMappingMode[value];
  //     });

  //   toneMappingFolder
  //     .add(this.params.ToneMapping, 'toneMappingExposure', 1, 100)
  //     .onChange((value) => {
  //       console.log(value);
  //       this.renderer.toneMappingExposure = value;
  //     });

  //   // const locationFolder = gui.addFolder(`tone mapping`);
  //   // const locationChange = (value) => {
  //   //   console.log(this.params.Location);
  //   // }
  //   // locationFolder.add(this.params.Location, 'longitude', -180, 180).onChange(locationChange);
  //   // locationFolder.add(this.params.Location, 'latitude', -90, 90).onChange(locationChange);
  //   // locationFolder.add(this.params.Location, 'altitude', 0, 30000).onChange(locationChange);

  //   // const effectsFolder = gui.addFolder(`Effects`);
  //   // // 镜头光晕
  //   // effectsFolder.add(this.params.Effects, "lensflare").onChange((value) => {
  //   //   this.lensFlareEffectPass.enabled = value;
  //   // });

  //   const dateFolder = gui.addFolder(`Local Date`);
  //   const dateChange = this.dateChange.bind(this);
  //   // 1~365天
  //   dateFolder.add(this.params.LocalDate, 'dayOfYear', 1, 365).onChange(dateChange);
  //   // 0~24时
  //   dateFolder
  //     .add(this.params.LocalDate, 'timeOfDay')
  //     .min(0)
  //     .max(24)
  //     .step(0.00001)
  //     .onChange(dateChange);
  //   dateFolder.add(this.params.LocalDate, 'speed', -0.5, 0.5);

  //   dateFolder.add(this.params.LocalDate, 'enabledAnimation').name('动画');

  //   const atmsphereChange = (attr) => {
  //     this.skyMaterial[attr] = this.params.Atmsphere[attr];
  //     this.sunLight[attr] = this.params.Atmsphere[attr];
  //     this.aerialPerspective[attr] = this.params.Atmsphere[attr];
  //     this.skyLight[attr] = this.params.Atmsphere[attr];
  //   };
  //   const atmosphereFolder = gui.addFolder(`Atmsphere`);
  //   atmosphereFolder.add(this.params.Atmsphere, 'correctAltitude').onChange(() => {
  //     atmsphereChange('correctAltitude');
  //   });
  //   atmosphereFolder.add(this.params.Atmsphere, 'photometric').onChange(() => {
  //     atmsphereChange('photometric');
  //   });

  //   // 空气透视
  //   const aerialPerspective = gui.addFolder(`Aerial Perspective`);
  //   aerialPerspective.add(this.params.AerialPerspective, `enabled`).onChange((value) => {
  //     this.atmospherePass.enabled = value;
  //   });
  //   // 透射率
  //   aerialPerspective.add(this.params.AerialPerspective, `transmittance`).onChange((value) => {
  //     this.aerialPerspective.transmittance = value;
  //   });
  //   // 散射率
  //   aerialPerspective.add(this.params.AerialPerspective, `inscatter`).onChange((value) => {
  //     this.aerialPerspective.inscatter = value;
  //   });
  //   aerialPerspective
  //     .add(this.params.AerialPerspective, `cameraNear`, 1, 100000)
  //     .onChange((value) => {
  //       this.atmospherePass.fullscreenMaterial.uniforms.cameraNear.value = value;
  //     });
  //   aerialPerspective
  //     .add(this.params.AerialPerspective, `cameraFar`, 1, 100000)
  //     .onChange((value) => {
  //       this.atmospherePass.fullscreenMaterial.uniforms.cameraFar.value = value;
  //     });

  //   this.dateChange();

  //   // 灯光
  //   const light = gui.addFolder(`Light`);
  //   light
  //     .add(this.params.Light, 'skyLightIntensity', 0, 10)
  //     .step(0.01)
  //     // .name("天空光强度")
  //     .onChange((value) => {
  //       this.skyLight.intensity = value;
  //     });

  //   light
  //     .add(this.params.Light, 'sunLightIntensity', 0, 10)
  //     .step(0.01)
  //     // .name("太阳光强度")
  //     .onChange((value) => {
  //       this.sunLight.intensity = value;
  //     });

  //   light
  //     .add(this.params.Light, 'ambientLightIntensity', 0, 10)
  //     .step(0.01)
  //     // .name("环境光强度")
  //     .onChange((value) => {
  //       this.ambientLight.intensity = value;
  //     });

  //   if (this.lensFlareEffect) {
  //     // 灯光
  //     const lensFlareEffect = gui.addFolder(`LensFlare Effect`);
  //     lensFlareEffect.add(this.params.LensFlareEffect, 'enabled').onChange((value) => {
  //       this.lensFlareEffectPass.enabled = value;
  //     });
  //     lensFlareEffect
  //       .add(this.params.LensFlareEffect, 'intensity')
  //       .min(0)
  //       .max(10)
  //       .onChange((value) => {
  //         this.lensFlareEffect.intensity = value;
  //       });
  //     lensFlareEffect
  //       .add(this.params.LensFlareEffect, 'thresholdLevel')
  //       .min(0)
  //       .max(10)
  //       .onChange((value) => {
  //         this.lensFlareEffect.thresholdLevel = value;
  //       });
  //     lensFlareEffect
  //       .add(this.params.LensFlareEffect, 'thresholdRange')
  //       .min(0)
  //       .max(10)
  //       .onChange((value) => {
  //         this.lensFlareEffect.thresholdRange = value;
  //       });
  //   }

  //   if (this.smaaEffect) {
  //     const smaaFolder = gui.addFolder(`SMAA`);
  //     smaaFolder.add(this.params.SMAA, 'enabled').onChange((value) => {
  //       this.smaaEffectPass.enabled = value;
  //     });
  //     smaaFolder
  //       .add(this.params.SMAA, 'edgeDetectionThreshold')
  //       .min(0)
  //       .max(1)
  //       .step(0.001)
  //       .onChange((value) => {
  //         this.smaaEffect.edgeDetectionMaterial.edgeDetectionThreshold = value;
  //       });
  //     smaaFolder
  //       .add(this.params.SMAA, 'predicationThreshold')
  //       .min(0)
  //       .max(1)
  //       .step(0.01)
  //       .onChange((value) => {
  //         this.smaaEffect.edgeDetectionMaterial.edgeDetectionSensitivity = value;
  //       });
  //     smaaFolder
  //       .add(this.params.SMAA, 'predicationScale')
  //       .min(0)
  //       .max(5)
  //       .step(1)
  //       .onChange((value) => {
  //         this.smaaEffect.edgeDetectionMaterial.predicationScale = value;
  //       });
  //   }

  //   if (this.fxaaEffect) {
  //     const fxaaFolder = gui.addFolder(`FXAA`);
  //     fxaaFolder.add(this.params.FXAA, 'enabled').onChange((value) => {
  //       this.fxaaEffectPass.enabled = value;
  //     });
  //     fxaaFolder
  //       .add(this.params.FXAA, 'samples')
  //       .min(0)
  //       .max(24)
  //       .step(1)
  //       .onChange((value) => {
  //         this.fxaaEffect.samples = value;
  //       });
  //     fxaaFolder
  //       .add(this.params.FXAA, 'minEdgeThreshold')
  //       .min(0)
  //       .max(0.5)
  //       .step(0.001)
  //       .onChange((value) => {
  //         this.fxaaEffect.minEdgeThreshold = value;
  //       });
  //     fxaaFolder
  //       .add(this.params.FXAA, 'maxEdgeThreshold')
  //       .min(0)
  //       .max(0.5)
  //       .step(0.001)
  //       .onChange((value) => {
  //         this.fxaaEffect.maxEdgeThreshold = value;
  //       });
  //     fxaaFolder
  //       .add(this.params.FXAA, 'subpixelQuality')
  //       .min(0)
  //       .max(1)
  //       .step(0.001)
  //       .onChange((value) => {
  //         this.fxaaEffect.subpixelQuality = value;
  //       });
  //   }

  //   if (this.bloomEffect) {
  //     const bloomFolder = gui.addFolder(`Bloom`);
  //     bloomFolder.add(this.params.Bloom, 'enabled').onChange((value) => {
  //       this.bloomEffectPass.enabled = value;
  //     });
  //     bloomFolder
  //       .add(this.params.Bloom, 'intensity')
  //       .min(0)
  //       .max(50)
  //       .step(0.1)
  //       .onChange((value) => {
  //         this.bloomEffect.intensity = value;
  //       });
  //     bloomFolder
  //       .add(this.params.Bloom, 'levels')
  //       .min(0)
  //       .max(16)
  //       .step(1)
  //       .onChange((value) => {
  //         this.bloomEffect.levels = value;
  //       });
  //     bloomFolder
  //       .add(this.params.Bloom, 'radius')
  //       .min(0)
  //       .max(1)
  //       .step(0.001)
  //       .onChange((value) => {
  //         this.bloomEffect.radius = value;
  //       });
  //     bloomFolder.add(this.params.Bloom, 'luminanceEnabled').onChange((value) => {
  //       this.bloomEffect.luminanceMaterial.enabled = value;
  //     });
  //     bloomFolder
  //       .add(this.params.Bloom, 'luminanceThreshold')
  //       .min(0)
  //       .max(1)
  //       .step(0.001)
  //       .onChange((value) => {
  //         this.bloomEffect.luminanceMaterial.threshold = value;
  //       });
  //     bloomFolder
  //       .add(this.params.Bloom, 'luminanceSmoothing')
  //       .min(0)
  //       .max(1)
  //       .step(0.001)
  //       .onChange((value) => {
  //         this.bloomEffect.luminanceMaterial.smoothing = value;
  //       });
  //     bloomFolder.add(this.params.Bloom, 'ignoreBackground').onChange((value) => {
  //       this.bloomEffect.ignoreBackground = value;
  //     });
  //   }

  //   if (this.lightingMaskPass) {
  //     const lightingMaskFolder = gui.addFolder(`Lighting Mask`);
  //     lightingMaskFolder.add(this.params.LightingMask, 'showMask').onChange((value) => {
  //       if (value) {
  //         this.aerialPerspective.defines.set('DEBUG_SHOW_LIGHTING_MASK', '1');
  //       } else {
  //         this.aerialPerspective.defines.delete('DEBUG_SHOW_LIGHTING_MASK');
  //       }
  //       this.aerialPerspective.setChanged();
  //     });
  //     lightingMaskFolder.add(this.params.LightingMask, 'invertMask').onChange((value) => {
  //       this.lightingMaskPass.inverted = value;
  //     });
  //     lightingMaskFolder.add(this.params.LightingMask, 'disableMask').onChange((value) => {
  //       this.lightingMaskPass.enabled = value;
  //     });
  //   }

  //   // setTimeout(() => {
  //   //   initCloudsGui(this.clouds);
  //   // }, 3000);

  //   const offsetFolder = gui.addFolder(`cameraOffset`);
  //   offsetFolder.add(this.testOffset, 'x', -80000, 80000).onChange(() => {});
  //   offsetFolder.add(this.testOffset, 'y', -80000, 80000).onChange(() => {});
  // }

  dateChange() {
    this.referenceDate = this.convertYearDayHour(
      2025,
      this.options.atmosphere.dayOfYear,
      this.options.atmosphere.timeOfDay
    );
  }

  // eslint-disable-next-line sonarjs/cognitive-complexity
  updateCloudOptions(options) {
    if (!this.clouds || !options) return;

    this.updateCloudBasicProperties(options);
    this.updateCloudVelocity(options);
    this.updateCloudLayers(options);
  }

  updateCloudBasicProperties(options) {
    // 更新云层覆盖率
    if (options.coverage !== undefined) {
      this.clouds.coverage = options.coverage;
    }

    // 更新云层质量
    if (options.quality !== undefined) {
      this.clouds.quality = options.quality;
    }
  }

  updateCloudVelocity(options) {
    // 更新云层速度和方向
    if (options.speed !== undefined && options.angle !== undefined) {
      const angleInRadians = (options.angle * Math.PI) / 180;
      const velocityX = Math.cos(angleInRadians) * options.speed * 0.0001;
      const velocityY = Math.sin(angleInRadians) * options.speed * 0.0001;
      this.clouds.localWeatherVelocity.set(velocityX, velocityY);
    }
  }

  updateCloudLayers(options) {
    // 更新云层配置
    if (
      !options.cloudLayer ||
      !Array.isArray(options.cloudLayer) ||
      options.cloudLayer.length === 0
    ) {
      return;
    }

    const layerCount = Math.min(options.cloudLayer.length, this.clouds.cloudLayers.length);
    for (let i = 0; i < layerCount; i += 1) {
      this.updateSingleCloudLayer(i, options.cloudLayer[i]);
    }
  }

  updateSingleCloudLayer(index, layerOptions) {
    if (!this.clouds.cloudLayers[index] || !layerOptions) {
      return;
    }

    this.updateCloudLayerDimensions(index, layerOptions);
    this.updateCloudLayerDensity(index, layerOptions);
    this.updateCloudLayerShape(index, layerOptions);
  }

  updateCloudLayerDimensions(index, layerOptions) {
    const cloudLayer = this.clouds.cloudLayers[index];
    // 更新高度
    if (layerOptions.altitude !== undefined) {
      cloudLayer.altitude = layerOptions.altitude;
    }
    // 更新厚度
    if (layerOptions.height !== undefined) {
      cloudLayer.height = layerOptions.height;
    }
  }

  updateCloudLayerDensity(index, layerOptions) {
    const cloudLayer = this.clouds.cloudLayers[index];
    // 根据启用状态更新密度
    if (layerOptions.enabled !== undefined) {
      if (layerOptions.enabled) {
        // 如果启用，使用配置的密度值
        if (layerOptions.densityScale !== undefined) {
          cloudLayer.densityScale = layerOptions.densityScale;
        }
      } else {
        // 如果禁用，将密度设为0，使云层不可见
        cloudLayer.densityScale = 0;
      }
    } else if (layerOptions.densityScale !== undefined) {
      // 如果没有设置enabled但设置了densityScale，直接更新
      cloudLayer.densityScale = layerOptions.densityScale;
    }
  }

  updateCloudLayerShape(index, layerOptions) {
    const cloudLayer = this.clouds.cloudLayers[index];
    // 更新形状量
    if (layerOptions.shapeAmount !== undefined) {
      cloudLayer.shapeAmount = layerOptions.shapeAmount;
    }
    // 更新细节形状量
    if (layerOptions.shapeDetailAmount !== undefined) {
      cloudLayer.shapeDetailAmount = layerOptions.shapeDetailAmount;
    }
    // 更新阴影
    if (layerOptions.shadow !== undefined) {
      cloudLayer.shadow = layerOptions.shadow;
    }
  }

  autoUpdateTimeOfDay() {
    if (this.options.atmosphere.enabledAnimation) {
      this.options.atmosphere.timeOfDay =
        (this.options.atmosphere.timeOfDay + this.options.atmosphere.speed * 0.08) % 24;
      this.dateChange();
    }
  }

  updateByDate(date) {
    getECIToECEFRotationMatrix(date, this.atmosphereLocation.inertialToECEFMatrix);
    getSunDirectionECI(date, this.sunDirection).applyMatrix4(
      this.atmosphereLocation.inertialToECEFMatrix
    );
    getMoonDirectionECI(date, this.moonDirection).applyMatrix4(
      this.atmosphereLocation.inertialToECEFMatrix
    );
  }

  updateAtmosphereMatrix() {
    geodetic.set(
      radians(this.params.Location.longitude),
      radians(this.params.Location.latitude),
      this.params.Location.height
    );
    geodetic.toECEF(position);
    // position.add(this.offsetPosition);

    // Rotate the ellipsoid around the world space origin so that the camera's
    // orientation aligns with X: north, Y: up, Z: east, for example.
    Ellipsoid.WGS84.getEastNorthUpVectors(position, east, north, up);

    // Ellipsoid.WGS84.getNorthUpEastFrame(position, this.atmosphereLocation.worldToECEFMatrix);
    this.atmosphereLocation.worldToECEFMatrix
      .makeBasis(east, north, up)
      .setPosition(position.sub(this.offsetPosition));
    // .makeBasis(north, east.multiplyScalar(-1), up).setPosition(position)
    // .invert();
    // this.atmosphereLocation.worldToECEFMatrix.setPosition(position.add(this.offsetPosition))

    this.skyMaterial.sunDirection.copy(this.sunDirection);
    this.skyMaterial.moonDirection.copy(this.moonDirection);
    this.skyMaterial.worldToECEFMatrix.copy(this.atmosphereLocation.worldToECEFMatrix);

    this.skyLight.worldToECEFMatrix.copy(this.atmosphereLocation.worldToECEFMatrix); // 更新大气透视效果的太阳方向
    this.skyLight.sunDirection.copy(this.sunDirection);
    this.skyLight.intensity = 5;
    this.skyLight.update();

    this.sunLight.sunDirection.copy(this.sunDirection);
    this.sunLight.worldToECEFMatrix.copy(this.atmosphereLocation.worldToECEFMatrix);
    this.sunLight.update();

    if (
      this.lightingMaskPass &&
      this.lightingMaskPass.texture &&
      !this.atmosphereLocation.lightingMask
    ) {
      this.atmosphereLocation.lightingMask = {
        map: this.lightingMaskPass.texture,
        channel: 'r'
      };
      this.aerialPerspective.lightingMask = this.atmosphereLocation.lightingMask;
      // this.lightingMaskPass.sunDirection.copy(this.sunDirection);
    }

    if (this.clouds) {
      this.clouds.sunDirection.copy(this.sunDirection);
      this.clouds.worldToECEFMatrix.copy(this.atmosphereLocation.worldToECEFMatrix);
    }

    if (this.stars && this.stars.geometry) {
      this.stars.update(this.camera);
    }

    if (this.aerialPerspective) {
      this.aerialPerspective.sunDirection.copy(this.sunDirection);
      this.aerialPerspective.moonDirection.copy(this.moonDirection);
      this.aerialPerspective.worldToECEFMatrix.copy(this.atmosphereLocation.worldToECEFMatrix);
      // this.aerialPerspective.lightingMask = this.atmosphereLocation.lightingMask;
    }
  }

  _updateShdow() {
    const shadowCamera = this.sunLight.shadow.camera;
    const center = this.threeLayer.coordinateToVector3(this.map.getCenter());
    const height = this.map.cameraWorldMatrix[14];
    const cameraDistance = this.map.cameraCenterDistance;
    const factor = Math.max(height, cameraDistance);

    const far = factor * 6;
    const radius = factor;

    this.sunLight.distance = factor * 2;
    this.sunLight.target.position.copy(center);
    this.sunLight.update();

    shadowCamera.left = -radius;
    shadowCamera.right = radius;
    shadowCamera.top = radius;
    shadowCamera.bottom = -radius;
    shadowCamera.far = far;
    shadowCamera.near = far * 0.001;
    shadowCamera.updateProjectionMatrix();
  }

  set cloudsEnabled(value) {
    if (!this.atmospherePass) return;
    const _cloudsEnabled = !!value;
    this._cloudsEnabled = _cloudsEnabled;
    const cloudsIndex = this.atmospherePass.effects.findIndex((v) => v === this.clouds);
    if (_cloudsEnabled) {
      // eslint-disable-next-line no-unused-expressions
      cloudsIndex < 0 && this.atmospherePass.effects.unshift(this.clouds);
      this.aerialPerspective.overlay = this.clouds.atmosphereOverlay;
      this.aerialPerspective.shadowLength = this.clouds.atmosphereShadowLength;
      this.aerialPerspective.shadow = this.clouds.atmosphereShadow;
    } else {
      // eslint-disable-next-line no-unused-expressions
      cloudsIndex >= 0 && this.atmospherePass.effects.splice(cloudsIndex, 1);
      this.aerialPerspective.overlay = null;
      this.aerialPerspective.shadowLength = null;
      this.aerialPerspective.shadow = null;
    }
  }

  get cloudsEnabled() {
    return this._cloudsEnabled;
  }

  set aerialPerspectiveEnabled(value) {
    if (!this.atmospherePass) return;
    const _aerialPerspectiveEnabled = !!value;
    this._aerialPerspectiveEnabled = _aerialPerspectiveEnabled;
    this.atmospherePass.enabled = _aerialPerspectiveEnabled;
  }

  get aerialPerspectiveEnabled() {
    return this._aerialPerspectiveEnabled;
  }

  set atmosphereEnabled(value) {
    if (!this.stars) return;
    const _atmosphereEnabled = !!value;
    this._atmosphereEnabled = _atmosphereEnabled;
    this.aerialPerspectiveEnabled = _atmosphereEnabled;
    this.skyMaterial.visible = _atmosphereEnabled;
    this.stars.visible = _atmosphereEnabled;
  }

  get atmosphereEnabled() {
    return this._atmosphereEnabled;
  }

  render() {
    // const date = +this.referenceDate + ((this.clock.getElapsedTime() * (window.s || 1) * 5e6) % 864e5)
    // getSunDirectionECEF(date, this.sunDirection)
    // getMoonDirectionECEF(date, this.moonDirection)
    if (this.isAutoUpdateShadow) {
      this._updateShdow();
    }

    if (this.atmosphereDisabled) {
      this.renderer.render(this.scene, this.camera);
    } else {
      this.updateByDate(this.referenceDate);
      this.updateAtmosphereMatrix();
      this.viewer.threeLayer._callbackBaseObjectAnimation();
      this.composer.render();
    }
  }
}

export default CityRenderer;
