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

import { AtmosphereContextService } from './system/AtmosphereContext';
import { TextureLoaderService } from './system/TextureLoaderService';
import { LightingService } from './system/LightingService';
import { CloudsService } from './system/CloudsService';
import { ComposerService } from './system/ComposerService';
import { StarsService } from './system/StarsService';
import BackgroundImg from '../../assets/texture/background.jpg';
import { PerspectiveCamera, Scene, WebGLRenderer, Camera, NoToneMapping, PCFSoftShadowMap, TextureLoader, SRGBColorSpace } from 'three';
import { GUI } from 'three/examples/jsm/libs/lil-gui.module.min';

export class AtmosphereService extends Service {
    options: any;

    // 子服务
    private contextService!: AtmosphereContextService;
    private textureService!: TextureLoaderService;
    public lightingService!: LightingService;
    private cloudsService!: CloudsService;
    private composerService!: ComposerService;
    private starsService!: StarsService;

    isAutoUpdateShadow: boolean = true;
    atmospherePipelineDisabled: boolean = false;

    _aerialPerspectiveEnabled: boolean;
    private gui!: GUI;


    public params = {
        ToneMapping: {
            toneMappingMode: 'ACES_FILMIC',
            toneMappingExposure: 5
        },
        Location: {
            longitude: 0,
            latitude: 67,
            height: 0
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
        }
    };

    static LIGHTING_MASK_LAYER = 10;
    static DefaultCenter = [112.113049, 23.498568, 0];
    static _instance: AtmosphereService;
    static onLayerAddedSignal = new Signal();
    static onLayerRemovedSignal = new Signal();
    scene: Scene;
    camera: PerspectiveCamera | Camera;
    renderer: WebGLRenderer;
    _atmosphereEnabled: boolean;

    constructor(options?: any) {
        super();
        this.options = options;
    }

    static get instance() {
        if (!this._instance) {
            this._instance = new AtmosphereService();
        }
        return this._instance;
    }

    onInit(engine: any): void {
        // patchMeshStandardMaterial();
        this.isAutoUpdateShadow = true;

        const [longitude, latitude, height] = AtmosphereService.DefaultCenter;
        this.params.Location.longitude = longitude;
        this.params.Location.latitude = latitude;
        this.params.Location.height = height;

        this._init();
    }

    async _init(): Promise<void> {
        useMaptalks().options.cameraFarUndergroundInMeter = 1000000;
        const scene = useScene();
        const camera = useCamera();
        const renderer = useRenderer();
        this.scene = scene;
        this.camera = camera;
        this.renderer = renderer;

        // scene.background = new THREE.Color(0xe94560)
        const loader = new TextureLoader();
        loader.load(
            BackgroundImg,
            (tex) => {
                tex.colorSpace = SRGBColorSpace;
                scene.background = tex
                console.log('背景贴图加载成功');
            },
            undefined,
            (err) => {
                console.error('背景贴图加载失败', err);
            }
        );

        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = PCFSoftShadowMap;
        renderer.shadowMap.autoUpdate = true;
        renderer.shadowMap.needsUpdate = true;
        renderer.toneMapping = NoToneMapping;
        renderer.toneMappingExposure = this.options.atmosphere.toneMappingExposure;

        // 初始化上下文服务
        this.contextService = new AtmosphereContextService(
            this.params.Location.longitude,
            this.params.Location.latitude,
            this.params.Location.height,
            this.options
        );
        // 生成预计算纹理 - 现在由 context 管理
        this.contextService.initTextures(renderer);

        // 初始化纹理加载服务
        this.textureService = new TextureLoaderService();

        // 初始化光照服务
        this.lightingService = new LightingService(
            scene,
            this.contextService.transientStates
        );

        // 从配置中初始化光照强度
        if (this.options.atmosphere.skyLightIntensity !== undefined) {
            this.lightingService.skyLight.intensity = this.options.atmosphere.skyLightIntensity;
        }
        if (this.options.atmosphere.sunLightIntensity !== undefined) {
            this.lightingService.sunLight.intensity = this.options.atmosphere.sunLightIntensity;
        }

        // 初始化云层服务
        this.cloudsService = new CloudsService(
            camera,
            this.contextService.transientStates
        );

        // 初始化渲染管线服务
        this.composerService = new ComposerService(
            renderer,
            scene,
            camera,
            this.cloudsService.clouds,
            this.contextService.transientStates,
            this.options.atmosphere.toneMappingMode
        );

        // 初始化星空服务
        this.starsService = new StarsService(
            scene,
            camera,
            this.contextService.transientStates,
            this.composerService.aerialPerspective.ellipsoid,
            this.params.Atmsphere.correctAltitude
        );

        // 加载云层纹理
        this.loadCloudTextures();

        // 设置渲染循环
        this.setupRenderLoop();

        // 设置窗口大小调整监听
        this.setupResizeListener();

        // 设置地图 zoom 监听
        this.setupZoomListener();

        // 初始化日期和矩阵
        this.contextService.dateChange(this.options.atmosphere.dayOfYear, this.options.atmosphere.timeOfDay);
        this.updateAtmosphereMatrix();

        // 初始化 GUI
        this.initGUI();
    }

    private initGUI(): void {
        this.gui = new GUI();
        this.gui.title('大气参数调节');

        const atmosphereFolder = this.gui.addFolder('大气缩放');
        const aerialPerspective = this.composerService.aerialPerspective as any;
        atmosphereFolder.add(
            { atmosphereScale: aerialPerspective.atmosphereScale || 20 },
            'atmosphereScale',
            0,
            200,
            0.1
        ).onChange((value: number) => {
            aerialPerspective.atmosphereScale = value;
        });

        atmosphereFolder.open();
    }

    private async loadCloudTextures(): Promise<void> {
        const [localWeather, shape, shapeDetail, turbulence, stbn] = await this.textureService.loadCloudTextures();

        this.cloudsService.clouds.localWeatherTexture = localWeather;
        this.cloudsService.clouds.shapeTexture = shape;
        this.cloudsService.clouds.shapeDetailTexture = shapeDetail;
        this.cloudsService.clouds.turbulenceTexture = turbulence;
        this.composerService.aerialPerspective.stbnTexture = stbn;
        this.cloudsService.clouds.stbnTexture = stbn;
    }

    private setupRenderLoop(): void {
        useThreeLayer().getRenderer().renderScene = () => {
            useCamera().near = useMaptalks().cameraNear;
            useCamera().far = useMaptalks().cameraFar;

            this.composerService.atmospherePass.fullscreenMaterial.uniforms.cameraFar.value =
                useMaptalks().cameraFar;
            this.composerService.atmospherePass.fullscreenMaterial.uniforms.cameraNear.value =
                useMaptalks().cameraNear;

            useThreeLayer().getRenderer()._syncCamera();
            this.render();
        };
    }

    private setupResizeListener(): void {
        window.addEventListener('resize', () => {
            const w = useMaptalks().getSize().width;
            const h = useMaptalks().getSize().height;
            useCamera().aspect = w / h;
            useCamera().updateProjectionMatrix();
            useRenderer().setSize(w, h);
            this.composerService.setSize(w, h);
        });
    }

    private setupZoomListener(): void {
        const map = useMaptalks();
        if (!map) {
            console.warn('AtmosphereService: 无法获取地图实例，无法监听 zoom 事件');
            return;
        }

        // 监听 zoom 变化事件
        map.on('zoomend', () => {
            this.composerService.updateAtmosphereScaleByZoom();
        });

        // 监听 zooming 事件（缩放过程中也更新，实现平滑过渡）
        map.on('zooming', () => {
            this.composerService.updateAtmosphereScaleByZoom();
        });
    }

    autoUpdateTimeOfDay(): void {
        if (this.options.atmosphere.enabledAnimation) {
            this.options.atmosphere.timeOfDay =
                (this.options.atmosphere.timeOfDay + this.options.atmosphere.speed * 0.08) % 24;
            this.contextService.dateChange(this.options.atmosphere.dayOfYear,
                this.options.atmosphere.timeOfDay);
        }
    }

    updateAtmosphereMatrix(): void {
        this.contextService.updateWorldMatrix();
        this.lightingService.update();
        this.composerService.update();
        this.cloudsService.update();
        this.starsService.update();
    }

    render(): void {
        if (this.isAutoUpdateShadow) {
            const center = useThreeLayer().coordinateToVector3(useMaptalks().getCenter());
            const height = useMaptalks().cameraWorldMatrix[14];
            const cameraDistance = useMaptalks().cameraCenterDistance;
            const factor = Math.max(height, cameraDistance);
            this.lightingService.updateShadow(center, factor);
        }


        if (this.atmospherePipelineDisabled) {
            useRenderer().render(useScene(), useCamera());
        } else {
            this.autoUpdateTimeOfDay();
            this.contextService.updateByDate(this.contextService.referenceDate);

            this.updateAtmosphereMatrix();
            useThreeLayer()._callbackBaseObjectAnimation();
            this.composerService.render();
        }
    }

    set aerialPerspectiveEnabled(value) {
        if (!this.composerService.atmospherePass) return;
        const _aerialPerspectiveEnabled = !!value;
        this._aerialPerspectiveEnabled = _aerialPerspectiveEnabled;
        this.composerService.atmospherePass.enabled = _aerialPerspectiveEnabled;
    }

    get aerialPerspectiveEnabled() {
        return this._aerialPerspectiveEnabled;
    }

    set atmosphereEnabled(value) {
        const _atmosphereEnabled = !!value;
        this._atmosphereEnabled = _atmosphereEnabled;
        this.aerialPerspectiveEnabled = _atmosphereEnabled;
        this.lightingService.skyMaterial.visible = _atmosphereEnabled;
        if (this.starsService.stars) {
            this.starsService.stars.visible = _atmosphereEnabled;
        }
    }

    get atmosphereEnabled() {
        return this._atmosphereEnabled;
    }

    set toneMappingMode(value) {
        this.options.atmosphere.toneMappingMode = value;
        if (!this.composerService.toneMappingEffect) return;
        this.composerService.toneMappingEffect.mode = value;
    }

    get toneMappingMode() {
        return this.options.atmosphere.toneMappingMode;
    }

    set toneMappingExposure(value) {
        this.options.toneMappingExposure = value;
        if (!this.composerService.toneMappingEffect) return;
        useRenderer().toneMappingExposure = value;
    }

    get toneMappingExposure() {
        return useRenderer().toneMappingExposure;
    }

    set timeOfDay(value) {
        this.options.atmosphere.timeOfDay = value;
        this.contextService.dateChange(this.options.atmosphere.dayOfYear, this.options.atmosphere.timeOfDay);
    }

    get timeOfDay() {
        return this.options.atmosphere.timeOfDay;
    }

    set dayOfYear(value) {
        this.options.atmosphere.dayOfYear = value;
        this.contextService.dateChange(this.options.atmosphere.dayOfYear, this.options.atmosphere.timeOfDay);
    }

    get dayOfYear() {
        return this.options.atmosphere.dayOfYear;
    }

    get speed() {
        return this.options.atmosphere.speed;
    }

    set speed(value) {
        this.options.atmosphere.speed = value;
    }

    get skyLightIntensity() {
        return this.options.atmosphere.skyLightIntensity;
    }

    set skyLightIntensity(value) {
        this.options.atmosphere.skyLightIntensity = value;
        // 同步更新到 lightingService
        if (this.lightingService) {
            this.lightingService.skyLight.intensity = value;
        }
    }

    get sunLightIntensity() {
        return this.options.atmosphere.sunLightIntensity;
    }

    set sunLightIntensity(value) {
        this.options.atmosphere.sunLightIntensity = value;
        // 同步更新到 lightingService
        if (this.lightingService) {
            this.lightingService.sunLight.intensity = value;
        }
    }

    dispose(): void {
        this.gui?.destroy();
        this.cloudsService?.dispose();
        this.composerService?.dispose();
        this.starsService?.dispose();
    }
}
