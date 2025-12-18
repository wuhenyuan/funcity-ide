import { Camera, HalfFloatType, Layers, Scene, WebGLRenderer } from 'three';
import {
  BlendFunction,
  BloomEffect,
  EffectComposer,
  EffectPass,
  FXAAEffect,
  NormalPass,
  RenderPass,
  ToneMappingEffect,
  ToneMappingMode
} from 'postprocessing';
import { FeaNormalPass } from './FTNormalPass';
import { AerialPerspectiveEffect, LightingMaskPass } from '@takram/three-atmosphere';
import { DitheringEffect, LensFlareEffect } from '@takram/three-geospatial-effects';
import type { CloudsEffect } from '@takram/three-clouds';
import type { AtmosphereTransientStates } from './AtmosphereContext';
import { CloudShadowReceiver } from '../cloudShadowReceiver';
import { PerspectiveCamera } from 'three';
import { useMaptalks } from '../../../../core/plugins';

export class ComposerService {
  public composer: EffectComposer;
  public aerialPerspective: AerialPerspectiveEffect;
  public normalPass: FeaNormalPass;
  public lightingMaskPass: LightingMaskPass;
  public atmospherePass: EffectPass;
  public toneMappingEffect: ToneMappingEffect;
  public lensFlareEffect: LensFlareEffect;
  public ditheringEffect: DitheringEffect;
  public lensFlareEffectPass: EffectPass;
  public fxaaEffect: FXAAEffect;
  public fxaaEffectPass: EffectPass;

  static LIGHTING_MASK_LAYER = 10;
  lightMaskLayer: Layers;

  constructor(
    private renderer: WebGLRenderer,
    private scene: Scene,
    private camera: Camera,
    private clouds: CloudsEffect,
    private transientStates: AtmosphereTransientStates,
    toneMappingMode: string = 'AGX'
  ) {
    this.initComposer();
    this.initAerialPerspective();
    this.initPasses();
    this.initEffects(toneMappingMode);
    this.assemblePipeline();
  }

  private initComposer(): void {
    this.composer = new EffectComposer(this.renderer, {
      frameBufferType: HalfFloatType,
      multisampling: 4
    });
  }

  private initAerialPerspective(): void {
    this.aerialPerspective = new AerialPerspectiveEffect(this.camera);
    Object.assign(this.aerialPerspective, this.transientStates.textures);

    this.clouds.events.addEventListener('change', this.onCloudsChange.bind(this));

    this.aerialPerspective.sky = true;
    this.aerialPerspective.sunLight = false;
    this.aerialPerspective.skyLight = false;
    this.aerialPerspective.albedoScale = 1;

    // 根据地图 zoom 动态设置 atmosphereScale
    this.updateAtmosphereScaleByZoom();
    // this.aerialPerspective.atmosphereDecayDistance = 2; // 缩放比例衰减系数, 值越大衰减越慢
  }

  /**
   * 根据地图 zoom 值计算并更新 atmosphereScale
   * 数据点映射关系：
   * - zoom 14.2 → atmosphereScale 187.7
   * - zoom 14.7 → atmosphereScale 47.6
   * - zoom 15.6 → atmosphereScale 62.3
   */
  updateAtmosphereScaleByZoom(): void {
    // 使用线性插值计算 atmosphereScale
    // 数据点按 zoom 排序
    const dataPoints = [
      { zoom: 14.2, scale: 187.7 },
      { zoom: 14.7, scale: 47.6 },
      { zoom: 15.6, scale: 62.3 }
    ];

    try {
      const map = useMaptalks();
      if (!map) {
        // 如果无法获取地图，使用默认值
        (this.aerialPerspective as any).atmosphereScale = 20;
        return;
      }

      const currentZoom = map.getZoom();

      // 如果 zoom 小于最小值，使用第一个数据点的 scale
      if (currentZoom <= dataPoints[0].zoom) {
        (this.aerialPerspective as any).atmosphereScale = dataPoints[0].scale;
        return;
      }

      // 如果 zoom 大于最大值，使用最后一个数据点的 scale
      if (currentZoom >= dataPoints[dataPoints.length - 1].zoom) {
        (this.aerialPerspective as any).atmosphereScale = dataPoints[dataPoints.length - 1].scale;
        return;
      }

      // 在数据点之间进行线性插值
      for (let i = 0; i < dataPoints.length - 1; i++) {
        const point1 = dataPoints[i];
        const point2 = dataPoints[i + 1];

        if (currentZoom >= point1.zoom && currentZoom <= point2.zoom) {
          // 线性插值公式
          const t = (currentZoom - point1.zoom) / (point2.zoom - point1.zoom);
          const interpolatedScale = point1.scale + (point2.scale - point1.scale) * t;
          (this.aerialPerspective as any).atmosphereScale = interpolatedScale;
          return;
        }
      }
    } catch (error) {
      console.warn('ComposerService: 无法获取地图 zoom，使用默认 atmosphereScale', error);
      (this.aerialPerspective as any).atmosphereScale = 20;
    }
  }

  private onCloudsChange(event: { property: string }): void {
    switch (event.property) {
      case 'atmosphereOverlay':
        this.transientStates.overlay = this.clouds.atmosphereOverlay;
        this.aerialPerspective.overlay = this.clouds.atmosphereOverlay;
        break;
      case 'atmosphereShadow':
        this.transientStates.shadow = this.clouds.atmosphereShadow;
        this.aerialPerspective.shadow = this.clouds.atmosphereShadow;
        break;
      case 'atmosphereShadowLength':
        this.transientStates.shadowLength = this.clouds.atmosphereShadowLength;
        this.aerialPerspective.shadowLength = this.clouds.atmosphereShadowLength;
        break;
    }
  }

  private initPasses(): void {
    // Normal Pass
    this.normalPass = new FeaNormalPass(this.scene, this.camera);
    this.normalPass.renderTarget.samples = 4;
    this.aerialPerspective.normalBuffer = this.normalPass.texture;

    // Lighting Mask Pass
    this.lightMaskLayer = new Layers();
    this.lightMaskLayer.enable(ComposerService.LIGHTING_MASK_LAYER);
    this.lightingMaskPass = new LightingMaskPass(this.scene, this.camera);
    this.lightingMaskPass.selectionLayer = ComposerService.LIGHTING_MASK_LAYER; // LIGHTING_MASK_LAYER
  }

  private initEffects(toneMappingMode: ToneMappingMode | string): void {
    // Atmosphere Pass (clouds + aerial perspective)
    this.atmospherePass = new EffectPass(this.camera, this.clouds, this.aerialPerspective);

    // Tone Mapping
    this.toneMappingEffect = new ToneMappingEffect({
      mode: ToneMappingMode[toneMappingMode] || toneMappingMode
    });

    // Lens Flare
    this.lensFlareEffect = new LensFlareEffect({
    });
    this.lensFlareEffectPass = new EffectPass(
      this.camera,
      this.lensFlareEffect,
      this.toneMappingEffect
    );

    // FXAA + Dithering
    this.fxaaEffect = new FXAAEffect({ blendFunction: BlendFunction.NORMAL });
    this.ditheringEffect = new DitheringEffect();
    this.fxaaEffectPass = new EffectPass(this.camera, this.fxaaEffect, this.ditheringEffect);
  }

  private assemblePipeline(): void {
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.composer.addPass(this.normalPass);
    this.composer.addPass(this.lightingMaskPass);
    this.composer.addPass(this.atmospherePass);
    this.composer.addPass(this.lensFlareEffectPass);
    this.composer.addPass(this.fxaaEffectPass);
  }

  setCloudVisible(visible: boolean): void {
    const cloudsIndex = this.atmospherePass.effects.findIndex((v) => v === this.clouds);
    if (visible) {
      if (cloudsIndex < 0) {
        this.atmospherePass.effects.unshift(this.clouds);
      }
      this.aerialPerspective.overlay = this.clouds.atmosphereOverlay;
      this.aerialPerspective.shadowLength = this.clouds.atmosphereShadowLength;
      this.aerialPerspective.shadow = this.clouds.atmosphereShadow;
    } else {
      if (cloudsIndex >= 0) {
        this.atmospherePass.effects.splice(cloudsIndex, 1);
      }
      this.aerialPerspective.overlay = null;
      this.aerialPerspective.shadowLength = null;
      this.aerialPerspective.shadow = null;
    }
    this.atmospherePass.enabled = visible;
  }

  update(): void {
    this.updateAerialPerspective();
    this.updateLightingMask();
  }

  updateAerialPerspective(): void {
    if (this.aerialPerspective) {
      this.aerialPerspective.sunDirection.copy(this.transientStates.sunDirection);
      this.aerialPerspective.moonDirection.copy(this.transientStates.moonDirection);
      this.aerialPerspective.worldToECEFMatrix.copy(this.transientStates.worldToECEFMatrix);
      CloudShadowReceiver.instance.updateUniforms({
        aerialPerspective: this.aerialPerspective,
        renderer: this.renderer,
        camera: this.camera as PerspectiveCamera
      });
    }
  }

  updateLightingMask(): void {
    if (
      this.lightingMaskPass &&
      this.lightingMaskPass.texture &&
      !this.transientStates.lightingMask
    ) {
      this.transientStates.lightingMask = {
        map: this.lightingMaskPass.texture,
        channel: 'r'
      };
      this.aerialPerspective.lightingMask = this.transientStates.lightingMask;
    }
  }

  render(): void {
    this.composer.render();
  }

  setSize(width: number, height: number): void {
    this.composer.setSize(width, height);
  }

  dispose(): void {
    this.composer.dispose();
  }
}
