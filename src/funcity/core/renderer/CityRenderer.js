/* eslint-disable import/no-extraneous-dependencies */
/* eslint-disable default-case */
/* eslint-disable no-param-reassign */
import {
  EffectComposer,
  EffectPass,
  RenderPass,
  ToneMappingEffect,
  ToneMappingMode,
  BlendFunction,
  NormalPass,
  FXAAEffect,
  SelectiveBloomEffect
} from 'postprocessing';
import {
  Clock,
  Group,
  HalfFloatType,
  Mesh,
  MeshPhysicalMaterial,
  NoToneMapping,
  PCFSoftShadowMap,
  PlaneGeometry,
  TorusKnotGeometry,
  Vector3,
  Matrix4,
  AmbientLight,
  TextureLoader,
  RedFormat,
  LinearFilter,
  RepeatWrapping,
  NoColorSpace,
  LinearMipMapLinearFilter,
  EquirectangularReflectionMapping,
  PerspectiveCamera,
  AxesHelper
} from 'three';
import {
  CLOUD_SHAPE_DETAIL_TEXTURE_SIZE,
  CLOUD_SHAPE_TEXTURE_SIZE,
  CloudsEffect
} from '@takram/three-clouds';
import {
  AerialPerspectiveEffect,
  PrecomputedTexturesLoader,
  SkyLightProbe,
  SkyMaterial,
  SunDirectionalLight,
  getECIToECEFRotationMatrix,
  getSunDirectionECI,
  getMoonDirectionECI
} from '@takram/three-atmosphere';
import {
  createData3DTextureLoaderClass,
  Ellipsoid,
  Geodetic,
  parseUint8Array,
  radians,
  STBNLoader
} from '@takram/three-geospatial';
import { DitheringEffect, LensFlareEffect } from '@takram/three-geospatial-effects';

import { GUI } from 'three/examples/jsm/libs/lil-gui.module.min';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader';
import { initCloudsGui } from './gui';
import { Globe } from '../../effects/globe';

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
    height: 0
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
    samples: 2,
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
  }
};

class CityRenderer {
  constructor(viewer) {
    this.viewer = viewer;
    this.threeLayer = viewer.threeLayer;
    this.map = viewer.map;
    this.threeLayer = viewer.threeLayer;

    this.params = params;
    this.params.Location.longitude = this.map._center.x;
    this.params.Location.latitude = this.map._center.y;

    this.atmosphereLocation = {
      ellipsoidCenter: new Vector3(),
      ellipsoidMatrix: new Matrix4()
    };
    // this.atmosphereCenterOffset = new Vector3(17618, -88452, 161900);
    this.atmosphereCenterOffset = new Vector3(-164500, -122000, 88500);
    this.init();
  }

  setAtmosphereOffset(x = 0, y = 0, z = 0) {
    this.atmosphereCenterOffset.set(x, y, z);
    this.updateAtmosphereMatrix();
  }

  nudgeAtmosphereOffset(dx = 0, dy = 0, dz = 0) {
    this.atmosphereCenterOffset.add(new Vector3(dx, dy, dz));
    this.updateAtmosphereMatrix();
  }

  init() {
    this.map.options.cameraFarUndergroundInMeter = 1000000;
    const gl = this.threeLayer.getThreeRenderer();
    const scene = this.threeLayer.getScene();
    const camera = this.threeLayer.getCamera();
    const cameraPerspect = new PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      1,
      10000
    );
    cameraPerspect.position.set(400, 400, 400);
    gl.shadowMap.enabled = true;
    gl.shadowMap.autoUpdate = true;
    gl.shadowMap.needsUpdate = true;

    this.renderer = gl;
    this.camera = camera;
    this.scene = scene;
    this.cameraPerspect = cameraPerspect;
    this._init();
    window.camera = camera;
  }

  async _init() {
    const { scene } = this;
    const { camera } = this;
    const { renderer } = this;

    this.sunDirection = new Vector3();
    this.moonDirection = new Vector3();
    this.rotationMatrix = new Matrix4();

    const [epoch, offset] =
      this.map._center.x != null
        ? [Date.UTC(2025, 0, 1, 0, 0, 0, 0), this.map._center.x / 15]
        : [+new Date(2025, 0, 1, 0, 0, 0, 0), 0];

    this.epoch = epoch;
    this.offset = offset;

    // A midnight sun in summer.
    this.referenceDate = new Date('2000-06-01T10:00:00Z');
    // this.referenceDate = new Date("2025-01-01T03:00:00Z");
    const height = -0;
    geodetic = new Geodetic(radians(this.map._center.x), radians(this.map._center.y), height);
    position = geodetic.toECEF();

    this.clock = new Clock();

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
    // skyLight.position.copy(position);
    scene.add(skyLight);

    // SunDirectionalLight computes sunlight transmittance to its target position.
    const sunLight = new SunDirectionalLight({ distance: 3000 });
    this.sunLight = sunLight;
    const lightTargetPosition = {
      x: 166196.84327879112,
      y: 33675.57984871868,
      z: 0
    };
    sunLight.target.position.copy(lightTargetPosition);
    this.sunLight.intensity = this.params.Light.sunLightIntensity;
    const d = 400;
    sunLight.castShadow = true;
    sunLight.shadow.intensity = 1.0;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.near = 1;
    sunLight.shadow.camera.far = 4000;
    sunLight.shadow.mapSize.width = 8192 * 2;
    sunLight.shadow.mapSize.height = 8192 * 2;
    // sunLight.shadow.bias = -0.000001;
    sunLight.shadow.bias = 0.00001;
    scene.add(sunLight);
    scene.add(sunLight.target);

    this.ambientLight = new AmbientLight(0xffffff, 0.1); // 创建环境光
    scene.add(this.ambientLight);

    const group = new Group();
    this.group = group;
    Ellipsoid.WGS84.getEastNorthUpFrame(position).decompose(
      group.position,
      group.quaternion,
      group.scale
    );
    scene.add(group);

    const torusKnot = new Mesh(
      new TorusKnotGeometry(200, 60, 256, 64),
      new MeshPhysicalMaterial({
        color: 'white',
        emissive: 0xffffaa, // ✨ 泛光颜色（越亮越明显）
        emissiveIntensity: 10,
        roughness: 0.5,
        ior: 1.45,
        clearcoat: 1,
        clearcoatRoughness: 0.1
      })
    );
    torusKnot.castShadow = true;
    torusKnot.receiveShadow = true;

    this.torusKnot = torusKnot;
    // scene.add(torusKnot);
    const lng1 = 112.945465;
    const lat1 = 28.548535;
    const altitude1 = 4; // 高 100 米
    // maptalk的经纬度坐标
    const vec31 = this.viewer.threeLayer.coordinateToVector3([lng1, lat1], altitude1);
    const lng2 = 0;
    const lat2 = 67;
    const altitude2 = 4; // 高 100 米
    const vec32 = this.viewer.threeLayer.coordinateToVector3([lng2, lat2], altitude2);
    // 已经有 vec31, vec32
    const diff = new Vector3().subVectors(vec31, vec32);

    console.log('差值向量:', diff);
    console.log('X 差:', diff.x, 'Y 差:', diff.y, 'Z 差:', diff.z);

    // 如果你想要它们之间的距离（标量）
    const distance = vec31.distanceTo(vec32);
    console.log('欧式直线距离:', distance);
    // camera.position.copy(vec31);
    // camera.position.set(400, 400, 400);
    this.globe = new Globe(scene, camera, renderer, /* disableControls= */ true, vec31);
    window.golb = this.globe;
    scene.add(this.globe.tiles.group);

    renderer.toneMapping = NoToneMapping;
    renderer.toneMappingExposure = this.params.ToneMapping.toneMappingExposure;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = PCFSoftShadowMap;

    // Use floating-point render buffer, as radiance/luminance is stored here.
    const composer = new EffectComposer(renderer, {
      frameBufferType: HalfFloatType,
      multisampling: 8
    });
    this.composer = composer;
    composer.addPass(new RenderPass(scene, camera));
    const aerialPerspective = new AerialPerspectiveEffect(camera);
    aerialPerspective.sky = true;

    aerialPerspective.sunIrradiance = true;
    aerialPerspective.skyIrradiance = true;
    this.aerialPerspective = aerialPerspective;

    // cloud
    // For the lighting in AerialPerspectiveEffect to work, we must provide a
    // normal buffer. Alternatively, this can be sourced from the MRT output.
    const normalPass = new NormalPass(scene, camera);
    aerialPerspective.normalBuffer = normalPass.texture;
    const clouds = new CloudsEffect(camera);
    this.clouds = clouds;
    clouds.coverage = 0.3;
    clouds.localWeatherVelocity.set(0.001, 0);
    clouds.shadow.farScale = 0.25;
    clouds.shadow.maxFar = 1e5;
    clouds.shadow.cascadeCount = 2;
    clouds.shadow.mapSize.set(512, 512);
    clouds.shadow.splitMode = 'practical';
    clouds.shadow.splitLambda = 0.71;
    clouds.events.addEventListener('change', this.onCloudsChange.bind(this));
    // clouds.cloudLayers[0].altitude = 5750
    // clouds.cloudLayers[1].altitude = 8000
    window.clouds = clouds;
    composer.addPass(normalPass);
    this.atmospherePass = new EffectPass(camera, clouds, aerialPerspective);
    composer.addPass(this.atmospherePass);
    window.atmospherePass = this.atmospherePass;
    this.bloomEffect = new SelectiveBloomEffect(scene, camera, {
      luminanceThreshold: 0.3,
      luminanceSmoothing: 0.2,
      mipmapBlur: true,
      intensity: 4.0
    });
    this.bloomEffect.ignoreBackground = true;
    this.toneMappingEffect = new ToneMappingEffect({
      mode: ToneMappingMode[this.params.ToneMapping.toneMappingMode]
    });
    this.lensFlareEffect = new LensFlareEffect();
    this.ditheringEffect = new DitheringEffect();
    this.bloomEffect.selection.add(torusKnot);
    this.lensFlareEffectPass = new EffectPass(camera, this.lensFlareEffect, this.toneMappingEffect);
    this.composer.addPass(this.lensFlareEffectPass);

    // bloom添加到渲染管线中
    this.bloomEffectPass = new EffectPass(camera, this.bloomEffect);
    this.composer.addPass(this.bloomEffectPass);

    // fxaa
    this.fxaaEffect = new FXAAEffect({ blendFunction: BlendFunction.NORMAL });
    this.fxaaEffectPass = new EffectPass(camera, this.fxaaEffect, this.ditheringEffect);
    this.composer.addPass(this.fxaaEffectPass);
    new PrecomputedTexturesLoader()
      .setTypeFromRenderer(renderer)
      .load('/atmosphere', (textures) => this.onPrecomputedTexturesLoad(textures));
    new TextureLoader().load('/clouds/local_weather.png', this.onLocalWeatherLoad.bind(this));
    new (createData3DTextureLoaderClass(parseUint8Array, {
      width: CLOUD_SHAPE_TEXTURE_SIZE,
      height: CLOUD_SHAPE_TEXTURE_SIZE,
      depth: CLOUD_SHAPE_TEXTURE_SIZE
    }))().load('/clouds/shape.bin', this.onShapeLoad.bind(this));
    new (createData3DTextureLoaderClass(parseUint8Array, {
      width: CLOUD_SHAPE_DETAIL_TEXTURE_SIZE,
      height: CLOUD_SHAPE_DETAIL_TEXTURE_SIZE,
      depth: CLOUD_SHAPE_DETAIL_TEXTURE_SIZE
    }))().load('/clouds/shape_detail.bin', this.onShapeDetailLoad.bind(this));
    new TextureLoader().load('/clouds/turbulence.png', this.onTurbulenceLoad.bind(this));
    new STBNLoader().load('/clouds/stbn.bin', this.onSTBNLoad.bind(this));
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.composer.setSize(window.innerWidth, window.innerHeight);
    });

    // this.initEnvironment();
    this.initGui();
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

  initGui() {
    const gui = new GUI();
    const atmCenterFolder = gui.addFolder('Atmosphere Center Offset');
    const updateOffset = () =>
      this.setAtmosphereOffset(
        this.atmosphereCenterOffset.x,
        this.atmosphereCenterOffset.y,
        this.atmosphereCenterOffset.z
      );

    atmCenterFolder
      .add(this.atmosphereCenterOffset, 'x', -5000000, 5000000)
      .step(1)
      .onChange(updateOffset);
    atmCenterFolder
      .add(this.atmosphereCenterOffset, 'y', -5000000, 5000000)
      .step(1)
      .onChange(updateOffset);
    atmCenterFolder
      .add(this.atmosphereCenterOffset, 'z', -5000000, 5000000)
      .step(100)
      .onChange(updateOffset);
    // Location Controls
    const locationFolder = gui.addFolder('location');
    locationFolder.add(this.params.Location, 'longitude', -180, 180).onChange(() => {
      // geodetic.longitude = value;
      this.updateAtmosphereMatrix();
    });
    locationFolder.add(this.params.Location, 'latitude', -90, 90).onChange(() => {
      // geodetic.latitude = value;
      this.updateAtmosphereMatrix();
    });
    locationFolder.add(this.params.Location, 'height', -30000, 30000).onChange(() => {
      // geodetic.height = value;
      this.updateAtmosphereMatrix();
    });
    locationFolder.close();

    const baseMap = gui.addFolder(`Base Map`);
    baseMap
      .add(this.params.BaseMap, 'intensity', 0, 1)
      .step(0.01)
      .onChange((value) => {
        if (this.defaultMaterial) {
          this.defaultMaterial.color.setScalar(value);
          setTimeout(() => {
            this.baseLayer.group.traverse((el) => {
              if (el.material) el.material.color.setScalar(value);
            });
          }, 500);
        }
      });

    const toneMappingFolder = gui.addFolder(`Tone Mapping`);
    const toneMappingMode = Object.keys(ToneMappingMode);

    // Tone Mapping
    toneMappingFolder
      .add(this.params.ToneMapping, 'toneMappingMode')
      .options(toneMappingMode)
      .onChange((value) => {
        console.log(value);
        this.toneMappingEffect.mode = ToneMappingMode[value];
      });

    toneMappingFolder
      .add(this.params.ToneMapping, 'toneMappingExposure', 1, 100)
      .onChange((value) => {
        console.log(value);
        this.renderer.toneMappingExposure = value;
      });

    // const locationFolder = gui.addFolder(`tone mapping`);
    // const locationChange = (value) => {
    //   console.log(this.params.Location);
    // }
    // locationFolder.add(this.params.Location, 'longitude', -180, 180).onChange(locationChange);
    // locationFolder.add(this.params.Location, 'latitude', -90, 90).onChange(locationChange);
    // locationFolder.add(this.params.Location, 'altitude', 0, 30000).onChange(locationChange);

    // const effectsFolder = gui.addFolder(`Effects`);
    // // 镜头光晕
    // effectsFolder.add(this.params.Effects, "lensflare").onChange((value) => {
    //   this.lensFlareEffectPass.enabled = value;
    // });

    const dateFolder = gui.addFolder(`Local Date`);
    const dateChange = this.dateChange.bind(this);
    // 1~365天
    dateFolder.add(this.params.LocalDate, 'dayOfYear', 1, 365).onChange(dateChange);
    // 0~24时
    dateFolder
      .add(this.params.LocalDate, 'timeOfDay')
      .min(0)
      .max(24)
      .step(0.00001)
      .onChange(dateChange);
    dateFolder.add(this.params.LocalDate, 'speed', -0.5, 0.5);

    dateFolder.add(this.params.LocalDate, 'enabledAnimation').name('动画');

    const atmsphereChange = (attr) => {
      this.skyMaterial[attr] = this.params.Atmsphere[attr];
      this.sunLight[attr] = this.params.Atmsphere[attr];
      this.aerialPerspective[attr] = this.params.Atmsphere[attr];
      this.skyLight[attr] = this.params.Atmsphere[attr];
    };
    const atmosphereFolder = gui.addFolder(`Atmsphere`);
    atmosphereFolder.add(this.params.Atmsphere, 'correctAltitude').onChange(() => {
      atmsphereChange('correctAltitude');
    });
    atmosphereFolder.add(this.params.Atmsphere, 'photometric').onChange(() => {
      atmsphereChange('photometric');
    });

    // 空气透视
    const aerialPerspective = gui.addFolder(`Aerial Perspective`);
    aerialPerspective.add(this.params.AerialPerspective, `enabled`).onChange((value) => {
      this.atmospherePass.enabled = value;
    });
    // 透射率
    aerialPerspective.add(this.params.AerialPerspective, `transmittance`).onChange((value) => {
      this.aerialPerspective.transmittance = value;
    });
    // 散射率
    aerialPerspective.add(this.params.AerialPerspective, `inscatter`).onChange((value) => {
      this.aerialPerspective.inscatter = value;
    });
    aerialPerspective
      .add(this.params.AerialPerspective, `cameraNear`, 1, 100000)
      .onChange((value) => {
        this.atmospherePass.fullscreenMaterial.uniforms.cameraNear.value = value;
      });
    aerialPerspective
      .add(this.params.AerialPerspective, `cameraFar`, 1, 100000)
      .onChange((value) => {
        this.atmospherePass.fullscreenMaterial.uniforms.cameraFar.value = value;
      });

    this.dateChange();

    // 灯光
    const light = gui.addFolder(`Light`);
    light
      .add(this.params.Light, 'skyLightIntensity', 0, 10)
      .step(0.01)
      // .name("天空光强度")
      .onChange((value) => {
        this.skyLight.intensity = value;
      });

    light
      .add(this.params.Light, 'sunLightIntensity', 0, 10)
      .step(0.01)
      // .name("太阳光强度")
      .onChange((value) => {
        this.sunLight.intensity = value;
      });

    light
      .add(this.params.Light, 'ambientLightIntensity', 0, 10)
      .step(0.01)
      // .name("环境光强度")
      .onChange((value) => {
        this.ambientLight.intensity = value;
      });

    // 灯光
    const lensFlareEffect = gui.addFolder(`LensFlare Effect`);
    lensFlareEffect.add(this.params.LensFlareEffect, 'enabled').onChange((value) => {
      this.lensFlareEffectPass.enabled = value;
    });

    lensFlareEffect
      .add(this.params.LensFlareEffect, 'intensity')
      .min(0)
      .max(10)
      .onChange((value) => {
        this.lensFlareEffect.intensity = value;
      });

    lensFlareEffect
      .add(this.params.LensFlareEffect, 'thresholdLevel')
      .min(0)
      .max(10)
      .onChange((value) => {
        this.lensFlareEffect.thresholdLevel = value;
      });

    lensFlareEffect
      .add(this.params.LensFlareEffect, 'thresholdRange')
      .min(0)
      .max(10)
      .onChange((value) => {
        this.lensFlareEffect.thresholdRange = value;
      });

    if (this.smaaEffect) {
      const smaaFolder = gui.addFolder(`SMAA`);
      smaaFolder.add(this.params.SMAA, 'enabled').onChange((value) => {
        this.smaaEffectPass.enabled = value;
      });
      smaaFolder
        .add(this.params.SMAA, 'edgeDetectionThreshold')
        .min(0)
        .max(1)
        .step(0.001)
        .onChange((value) => {
          this.smaaEffect.edgeDetectionMaterial.edgeDetectionThreshold = value;
        });
      smaaFolder
        .add(this.params.SMAA, 'predicationThreshold')
        .min(0)
        .max(1)
        .step(0.01)
        .onChange((value) => {
          this.smaaEffect.edgeDetectionMaterial.edgeDetectionSensitivity = value;
        });
      smaaFolder
        .add(this.params.SMAA, 'predicationScale')
        .min(0)
        .max(5)
        .step(1)
        .onChange((value) => {
          this.smaaEffect.edgeDetectionMaterial.predicationScale = value;
        });
    }

    if (this.fxaaEffect) {
      const fxaaFolder = gui.addFolder(`FXAA`);
      fxaaFolder.add(this.params.FXAA, 'enabled').onChange((value) => {
        this.fxaaEffectPass.enabled = value;
      });
      fxaaFolder
        .add(this.params.FXAA, 'samples')
        .min(0)
        .max(24)
        .step(1)
        .onChange((value) => {
          this.fxaaEffect.samples = value;
        });
      fxaaFolder
        .add(this.params.FXAA, 'minEdgeThreshold')
        .min(0)
        .max(0.5)
        .step(0.001)
        .onChange((value) => {
          this.fxaaEffect.minEdgeThreshold = value;
        });
      fxaaFolder
        .add(this.params.FXAA, 'maxEdgeThreshold')
        .min(0)
        .max(0.5)
        .step(0.001)
        .onChange((value) => {
          this.fxaaEffect.maxEdgeThreshold = value;
        });
      fxaaFolder
        .add(this.params.FXAA, 'subpixelQuality')
        .min(0)
        .max(1)
        .step(0.001)
        .onChange((value) => {
          this.fxaaEffect.subpixelQuality = value;
        });
    }

    if (this.bloomEffect) {
      const bloomFolder = gui.addFolder(`Bloom`);
      bloomFolder.add(this.params.Bloom, 'enabled').onChange((value) => {
        this.bloomEffectPass.enabled = value;
      });
      bloomFolder
        .add(this.params.Bloom, 'intensity')
        .min(0)
        .max(50)
        .step(0.1)
        .onChange((value) => {
          this.bloomEffect.intensity = value;
        });
      bloomFolder
        .add(this.params.Bloom, 'levels')
        .min(0)
        .max(16)
        .step(1)
        .onChange((value) => {
          this.bloomEffect.levels = value;
        });
      bloomFolder
        .add(this.params.Bloom, 'radius')
        .min(0)
        .max(1)
        .step(0.001)
        .onChange((value) => {
          this.bloomEffect.radius = value;
        });
      bloomFolder.add(this.params.Bloom, 'luminanceEnabled').onChange((value) => {
        this.bloomEffect.luminanceMaterial.enabled = value;
      });
      bloomFolder
        .add(this.params.Bloom, 'luminanceThreshold')
        .min(0)
        .max(1)
        .step(0.001)
        .onChange((value) => {
          this.bloomEffect.luminanceMaterial.threshold = value;
        });
      bloomFolder
        .add(this.params.Bloom, 'luminanceSmoothing')
        .min(0)
        .max(1)
        .step(0.001)
        .onChange((value) => {
          this.bloomEffect.luminanceMaterial.smoothing = value;
        });
      bloomFolder.add(this.params.Bloom, 'ignoreBackground').onChange((value) => {
        this.bloomEffect.ignoreBackground = value;
      });
    }

    setTimeout(() => {
      initCloudsGui(this.clouds);
    }, 3000);
  }

  dateChange() {
    this.referenceDate = this.convertYearDayHour(
      2025,
      this.params.LocalDate.dayOfYear,
      this.params.LocalDate.timeOfDay
    );
  }

  autoUpdateTimeOfDay() {
    if (this.params.LocalDate.enabledAnimation) {
      this.params.LocalDate.timeOfDay =
        (this.params.LocalDate.timeOfDay + this.params.LocalDate.speed * 0.08) % 24;
      this.dateChange();
    }
  }

  updateByDate(date) {
    getECIToECEFRotationMatrix(date, this.rotationMatrix);
    getSunDirectionECI(date, this.sunDirection).applyMatrix4(this.rotationMatrix);
    getMoonDirectionECI(date, this.moonDirection).applyMatrix4(this.rotationMatrix);
  }

  updateAtmosphereMatrix() {
    geodetic.set(
      radians(this.params.Location.longitude),
      radians(this.params.Location.latitude),
      this.params.Location.height
    );
    geodetic.toECEF(position);
    // console.log('geodetic', geodetic);
    this.atmosphereLocation.ellipsoidCenter
      .copy(position)
      .multiplyScalar(-1)
      .add(this.atmosphereCenterOffset);

    // Rotate the ellipsoid around the world space origin so that the camera's
    // orientation aligns with X: north, Y: up, Z: east, for example.

    // 先拿到 ENU 三个正交基
    Ellipsoid.WGS84.getEastNorthUpVectors(position, east, north, up);

    // 构造：X=east, Y=north, Z=up  —— 符合 maptalks
    this.atmosphereLocation.ellipsoidMatrix.makeBasis(east, north, up).invert(); // 需要从世界->局部 或反过来时再按你的管线使用 .invert()

    // 需要从世界->局部再 （按你的管线决定是否取逆）

    // this.atmosphereLocation.ellipsoidMatrix.makeBasis(north, up, east).invert();

    if (!this._enuHelper) {
      this._enuHelper = new AxesHelper(100000); // 红 X, 绿 Y, 蓝 Z
      this.scene.add(this._enuHelper);
    }

    // 让 helper 跟随 ENU 基
    const enuBasis = new Matrix4().makeBasis(east, north, up);
    enuBasis.decompose(this._enuHelper.position, this._enuHelper.quaternion, this._enuHelper.scale);
    this._enuHelper.position.copy(position); // 放在该地表点
    this.skyMaterial.sunDirection.copy(this.sunDirection);
    this.skyMaterial.moonDirection.copy(this.moonDirection);
    this.skyMaterial.ellipsoidCenter.copy(this.atmosphereLocation.ellipsoidCenter);
    this.skyMaterial.ellipsoidMatrix.copy(this.atmosphereLocation.ellipsoidMatrix);

    this.skyLight.ellipsoidMatrix.copy(this.atmosphereLocation.ellipsoidMatrix); // 更新大气透视效果的太阳方向
    this.skyLight.ellipsoidCenter.copy(this.atmosphereLocation.ellipsoidCenter);
    this.skyLight.sunDirection.copy(this.sunDirection);
    this.skyLight.update();

    this.sunLight.sunDirection.copy(this.sunDirection);
    this.sunLight.ellipsoidCenter.copy(this.atmosphereLocation.ellipsoidCenter);
    this.sunLight.ellipsoidMatrix.copy(this.atmosphereLocation.ellipsoidMatrix);
    this.sunLight.update();

    if (this.clouds) {
      this.clouds.sunDirection.copy(this.sunDirection);
      this.clouds.ellipsoidCenter.copy(this.atmosphereLocation.ellipsoidCenter);
      this.clouds.ellipsoidMatrix.copy(this.atmosphereLocation.ellipsoidMatrix);
    }

    if (this.aerialPerspective) {
      this.aerialPerspective.sunDirection.copy(this.sunDirection);
      this.aerialPerspective.moonDirection.copy(this.moonDirection);
      this.aerialPerspective.ellipsoidCenter.copy(this.atmosphereLocation.ellipsoidCenter);
      this.aerialPerspective.ellipsoidMatrix.copy(this.atmosphereLocation.ellipsoidMatrix);
    }
  }

  onPrecomputedTexturesLoad(textures) {
    Object.assign(this.skyMaterial, textures);
    this.sunLight.transmittanceTexture = textures.transmittanceTexture;
    this.skyLight.irradianceTexture = textures.irradianceTexture;
    Object.assign(this.aerialPerspective, textures);

    Object.assign(this.clouds, textures);

    this.updateAtmosphereMatrix();
    this.threeLayer.getRenderer().renderScene = () => {
      this.camera.near = this.map.cameraNear;
      this.camera.far = this.map.cameraFar;
      this.atmospherePass.fullscreenMaterial.uniforms.cameraFar.value = this.map.cameraFar;
      this.atmospherePass.fullscreenMaterial.uniforms.cameraNear.value = this.map.cameraNear;
      this.threeLayer.getRenderer()._syncCamera();

      this.autoUpdateTimeOfDay();
      this.render();
    };
  }

  render() {
    // const date = +this.referenceDate + ((this.clock.getElapsedTime() * (window.s || 1) * 5e6) % 864e5)
    // getSunDirectionECEF(date, this.sunDirection)
    // getMoonDirectionECEF(date, this.moonDirection)

    if (this.atmosphereDisabled) {
      this.renderer.render(this.scene, this.camera);
    } else {
      this.updateByDate(this.referenceDate);
      this.updateAtmosphereMatrix();
      this.composer.render();
    }
    this.globe.update();
    // this.globe.tiles.update();
  }
}

export default CityRenderer;
