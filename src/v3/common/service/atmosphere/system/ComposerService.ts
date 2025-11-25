import { Camera, HalfFloatType, Layers, Scene, WebGLRenderer } from 'three';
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
    AerialPerspectiveEffect,
    LightingMaskPass
} from '@takram/three-atmosphere';
import { DitheringEffect, LensFlareEffect } from '@takram/three-geospatial-effects';
import type { CloudsEffect } from '@takram/three-clouds';
import type { AtmosphereTransientStates } from './AtmosphereContext';

export class ComposerService {
    public composer: EffectComposer;
    public aerialPerspective: AerialPerspectiveEffect;
    public normalPass: NormalPass;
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
        toneMappingMode: string = 'ACES_FILMIC'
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

        this.aerialPerspective.sky = false;
        this.aerialPerspective.sunLight = true;
        this.aerialPerspective.skyLight = true;
        this.aerialPerspective.albedoScale = 1 / Math.PI;
        
        this.aerialPerspective.atmosphereScale = 10;  // 大气坐标缩放比例
        this.aerialPerspective.atmosphereDecayDistance = 10;  // 缩放比例衰减系数, 值越大衰减越慢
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
        this.normalPass = new NormalPass(this.scene, this.camera);
        this.normalPass.renderTarget.samples = 4;
        this.aerialPerspective.normalBuffer = this.normalPass.texture;

        // Lighting Mask Pass 
        this.lightMaskLayer = new Layers();
        this.lightMaskLayer.enable(ComposerService.LIGHTING_MASK_LAYER);
        this.lightingMaskPass = new LightingMaskPass(this.scene, this.camera);
        this.lightingMaskPass.selectionLayer = ComposerService.LIGHTING_MASK_LAYER; // LIGHTING_MASK_LAYER  
    }

    private initEffects(toneMappingMode: string): void {
        // Atmosphere Pass (clouds + aerial perspective)  
        this.atmospherePass = new EffectPass(
            this.camera,
            this.clouds,
            this.aerialPerspective
        );

        // Tone Mapping  
        this.toneMappingEffect = new ToneMappingEffect({
            mode: ToneMappingMode[toneMappingMode]
        });

        // Lens Flare  
        this.lensFlareEffect = new LensFlareEffect();
        this.lensFlareEffectPass = new EffectPass(
            this.camera,
            this.lensFlareEffect,
            this.toneMappingEffect
        );

        // FXAA + Dithering  
        this.fxaaEffect = new FXAAEffect({ blendFunction: BlendFunction.NORMAL });
        this.ditheringEffect = new DitheringEffect();
        this.fxaaEffectPass = new EffectPass(
            this.camera,
            this.fxaaEffect,
            this.ditheringEffect
        );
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