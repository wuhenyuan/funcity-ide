import starsBin from '@/assets/atmosphere/stars.bin';
import cloudPng from '@/assets/clouds/local_weather.png';
import shapeBin from '@/assets/clouds/shape.bin';
import shapeDetailBin from '@/assets/clouds/shape_detail.bin';
import stbnBin from '@/assets/clouds/stbn.bin';
import turbulencePng from '@/assets/clouds/turbulence.png';

import { Service } from '../../../core/service';
import { Signal } from '../../../core/signal';
import {
  useMaptalks,
  useThreeLayer,
  useCamera,
  useScene,
  useRenderer
} from '../../../core/plugins';
import { patchMeshStandardMaterial } from '../../../utils/material';
// 临时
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
  Vector3,
  Texture
} from 'three';

import {
  AerialPerspectiveEffect,
  getECIToECEFRotationMatrix,
  getMoonDirectionECI,
  getSunDirectionECI,
  LightingMaskPass,
  PrecomputedTexturesGenerator,
  PrecomputedTextures,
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
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader';
import BackgroundImg from '../../assets/texture/background.jpg';
import Stars from './stars';
import * as THREE from 'three';
let geodetic: Geodetic;
let position: Vector3;

const east = new Vector3();
const north = new Vector3();
const up = new Vector3();

export class AtmosphereService extends Service {
  options: any;

  isAutoUpdateShadow!: boolean;
  offsetPosition!: Vector3;
  atmosphereLocation!: any;
  testOffset!: Vector3;
  sunDirection!: Vector3;
  moonDirection!: Vector3;
  epoch!: number;
  offset!: number;
  referenceDate!: Date;
  clock!: Clock;
  skyMaterial!: SkyMaterial;
  sky!: Mesh;
  skyLight!: SkyLightProbe;
  sunLight!: SunDirectionalLight;
  group!: Group;
  composer!: EffectComposer;
  aerialPerspective!: AerialPerspectiveEffect;
  lightMaskLayers!: Layers;
  lightingMaskPass!: LightingMaskPass;
  normalPass!: NormalPass;
  clouds!: CloudsEffect;
  atmospherePass!: EffectPass;
  toneMappingEffect!: ToneMappingEffect;
  lensFlareEffect!: LensFlareEffect;
  ditheringEffect!: DitheringEffect;
  lensFlareEffectPass!: EffectPass;
  fxaaEffect!: FXAAEffect;
  fxaaEffectPass!: EffectPass;
  stars!: Stars;
  hdrEquirect!: RGBELoader;
  atmosphereDisabled!: boolean;

  constructor(options?: any) {
    super();

    this.options = options;
  }

  static _instance: AtmosphereService;
  static get instance() {
    if (!this._instance) {
      this._instance = new AtmosphereService();
    }
    return this._instance;
  }

  // static name = 'layerHandleService';
  static onLayerAddedSignal = new Signal();
  static onLayerRemovedSignal = new Signal();

  public params = {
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

  static LIGHTING_MASK_LAYER = 10;
  static DefaultCenter = [112.113049, 23.498568, 0];

  onInit(engine) {
    patchMeshStandardMaterial();
    // this.options = params;
    this.isAutoUpdateShadow = true;
    const [longitude, latitude, height] = AtmosphereService.DefaultCenter;
    this.params.Location.longitude = longitude;
    this.params.Location.latitude = latitude;
    this.params.Location.height = height;

    this.offsetPosition = new Vector3(-164500, -110000, 88500);
    this.atmosphereLocation = {
      worldToECEFMatrix: new Matrix4(),
      inertialToECEFMatrix: new Matrix4()
    };
    this.testOffset = new Vector3(0, 0, 0);
    this._init();
  }

  setCloudVisible(visible: boolean) {
    const cloudsIndex = this.atmospherePass.effects.findIndex((v) => v === this.clouds);
    if (visible) {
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
    this.atmospherePass.enabled = visible;
  }

  async _init() {
    useMaptalks().options.cameraFarUndergroundInMeter = 1000000;
    const scene = useScene();
    const camera = useCamera();
    const renderer = useRenderer();
    // scene.background = new THREE.Color(0xe94560)
    const loader = new THREE.TextureLoader();
    loader.load(
      BackgroundImg,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        scene.background = tex
        console.log('背景贴图加载成功');
      },
      undefined,
      (err) => {
        console.error('背景贴图加载失败', err);
      }
    );
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.autoUpdate = true;
    renderer.shadowMap.needsUpdate = true;

    this.sunDirection = new Vector3();
    this.moonDirection = new Vector3();

    const [epoch, offset] =
      AtmosphereService.DefaultCenter[0] != null
        ? (() => {
          const [longitude] = AtmosphereService.DefaultCenter;
          return [Date.UTC(2025, 0, 1, 0, 0, 0, 0), longitude / 15];
        })()
        : [+new Date(2025, 0, 1, 0, 0, 0, 0), 0];

    this.epoch = epoch;
    this.offset = offset;

    // A midnight sun in summer.
    this.referenceDate = new Date('2000-06-01T10:00:00Z');
    // this.referenceDate = new Date("2025-01-01T03:00:00Z");
    const [longitude, latitude, height] = AtmosphereService.DefaultCenter;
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
    this.sky.layers.enable(0); // 只在默认层渲染
    // this.sky.layers.disable(this.lightMaskLayer); // 明确不进 10 层
    // console.log('this.lightMaskLayer',this.lightMaskLayer)
    // SkyLightProbe computes sky irradiance of its position.
    const skyLight = new SkyLightProbe();
    this.skyLight = skyLight;
    scene.add(skyLight);
    // skyLight.visible = false;

    // SunDirectionalLight computes sunlight transmittance to its target position.
    const sunLight = new SunDirectionalLight({ distance: 3000 });
    this.sunLight = sunLight;
    const lightTargetPosition = useThreeLayer().coordinateToVector3(useMaptalks()._center);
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

    aerialPerspective.atmosphereScale = 10; // 大气坐标缩放比例
    aerialPerspective.atmosphereDecayDistance = 10; // 缩放比例衰减系数, 值越大衰减越慢

    this.aerialPerspective = aerialPerspective;

    // light mask
    this.lightMaskLayers = new Layers();
    this.lightMaskLayers.enable(AtmosphereService.LIGHTING_MASK_LAYER);
    this.lightingMaskPass = new LightingMaskPass(scene, camera);
    this.lightingMaskPass.selectionLayer = AtmosphereService.LIGHTING_MASK_LAYER;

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
    if (this.options && this.options.atmosphere.skyCloud) {
      this.updateCloudOptions(this.options.atmosphere.skyCloud);
    }
    // 如果viewer.sky.skyCloud存在，则使用其参数更新云层
    // if (this.viewer && this.viewer.sky && this.viewer.sky.skyCloud) {
    //   this.updateCloudOptions(this.viewer.sky.skyCloud);
    // }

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
    useThreeLayer().getRenderer().renderScene = () => {
      useCamera().near = useMaptalks().cameraNear;
      useCamera().far = useMaptalks().cameraFar;
      this.atmospherePass.fullscreenMaterial.uniforms.cameraFar.value =
        useMaptalks().cameraFar - this.testOffset.y;
      this.atmospherePass.fullscreenMaterial.uniforms.cameraNear.value =
        useMaptalks().cameraNear - this.testOffset.x;
      // if (this.lightingMaskPass) {
      //   this.lightingMaskPass.depthMaskMaterial.copyCameraSettings(camera)
      // }
      useThreeLayer().getRenderer()._syncCamera();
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
      const w = useMaptalks().width; //  window.innerWidth;
      const h = useMaptalks().height; // window.innerHeight;
      useCamera().aspect = w / h;
      useCamera().updateProjectionMatrix();
      useRenderer().setSize(w, h);
      this.composer.setSize(w, h);
    });

    // this.initEnvironment();
    // this.initGui();
  }

  addStars(textures: PrecomputedTextures) {
    const texturesDict = textures as unknown as Record<string, Texture>;
    this.stars = new Stars({
      data: starsBin,
      pointSize: 1,
      intensity: 10,
      background: true,
      atmosphereContext: {
        texturesDict,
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
    this.stars.layers.enable(0);
    this.stars.layers.disable(this.lightMaskLayer);
    useScene().add(this.stars);
  }

  onLocalWeatherLoad(texture: Texture) {
    texture.minFilter = LinearMipMapLinearFilter;
    texture.magFilter = LinearFilter;
    texture.wrapS = RepeatWrapping;
    texture.wrapT = RepeatWrapping;
    texture.colorSpace = NoColorSpace;
    texture.needsUpdate = true;
    this.clouds.localWeatherTexture = texture;
  }

  onShapeLoad(texture: Data3DTexture) {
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

  onShapeDetailLoad(texture: Data3DTexture) {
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

  onTurbulenceLoad(texture: Texture) {
    texture.minFilter = LinearMipMapLinearFilter;
    texture.magFilter = LinearFilter;
    texture.wrapS = RepeatWrapping;
    texture.wrapT = RepeatWrapping;
    texture.colorSpace = NoColorSpace;
    texture.needsUpdate = true;
    this.clouds.turbulenceTexture = texture;
  }

  onSTBNLoad(texture: Data3DTexture | null) {
    this.aerialPerspective.stbnTexture = texture;
    this.clouds.stbnTexture = texture;
  }

  onCloudsChange(event: { property: any }) {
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
      useScene().environment = this.hdrEquirect;
    });
  }

  convertYearDayHour(year: number, dayOfYear: number, timeOfDay: number) {
    return new Date(this.epoch + (Math.floor(dayOfYear) * 24 + timeOfDay - this.offset) * 3600000);
  }

  dateChange() {
    this.referenceDate = this.convertYearDayHour(
      2025,
      this.options.atmosphere.dayOfYear,
      this.options.atmosphere.timeOfDay
    );
  }

  // eslint-disable-next-line sonarjs/cognitive-complexity
  updateCloudOptions(options: any) {
    if (!this.clouds || !options) return;

    this.updateCloudBasicProperties(options);
    this.updateCloudVelocity(options);
    this.updateCloudLayers(options);
  }

  updateCloudBasicProperties(options: { coverage: number | undefined; quality: undefined }) {
    // 更新云层覆盖率
    if (options.coverage !== undefined) {
      this.clouds.coverage = options.coverage;
    }

    // 更新云层质量
    if (options.quality !== undefined) {
      this.clouds.quality = options.quality;
    }
  }

  updateCloudVelocity(options: { speed: number | undefined; angle: number | undefined }) {
    // 更新云层速度和方向
    if (options.speed !== undefined && options.angle !== undefined) {
      const angleInRadians = (options.angle * Math.PI) / 180;
      const velocityX = Math.cos(angleInRadians) * options.speed * 0.0001;
      const velocityY = Math.sin(angleInRadians) * options.speed * 0.0001;
      this.clouds.localWeatherVelocity.set(velocityX, velocityY);
    }
  }

  updateCloudLayers(options: { cloudLayer: string | any[] }) {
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

  updateSingleCloudLayer(index: number, layerOptions: any) {
    if (!this.clouds.cloudLayers[index] || !layerOptions) {
      return;
    }

    this.updateCloudLayerDimensions(index, layerOptions);
    this.updateCloudLayerDensity(index, layerOptions);
    this.updateCloudLayerShape(index, layerOptions);
  }

  updateCloudLayerDimensions(
    index: number,
    layerOptions: { altitude: number | undefined; height: number | undefined }
  ) {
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

  updateCloudLayerDensity(
    index: number,
    layerOptions: { enabled: undefined; densityScale: number | undefined }
  ) {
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

  updateCloudLayerShape(
    index: number,
    layerOptions: {
      shapeAmount: number | undefined;
      shapeDetailAmount: number | undefined;
      shadow: boolean | undefined;
    }
  ) {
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

  updateByDate(date: number | Date) {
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
      this.stars.update(useCamera());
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
    const center = useThreeLayer().coordinateToVector3(useMaptalks().getCenter());
    const height = useMaptalks().cameraWorldMatrix[14];
    const cameraDistance = useMaptalks().cameraCenterDistance;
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

  render() {
    // const date = +this.referenceDate + ((this.clock.getElapsedTime() * (window.s || 1) * 5e6) % 864e5)
    // getSunDirectionECEF(date, this.sunDirection)
    // getMoonDirectionECEF(date, this.moonDirection)
    if (this.isAutoUpdateShadow) {
      this._updateShdow();
    }

    if (this.atmosphereDisabled) {
      useRenderer().render(useScene(), useCamera());
    } else {
      this.updateByDate(this.referenceDate);
      this.updateAtmosphereMatrix();
      useThreeLayer()._callbackBaseObjectAnimation();
      this.composer.render();
    }
  }
}
