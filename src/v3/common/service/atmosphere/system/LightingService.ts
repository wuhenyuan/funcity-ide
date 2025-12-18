/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2025-11-20 11:03:47
 * @LastEditors: hebaodan 2936408361@qq.com
 * @LastEditTime: 2025-12-16 11:04:45
 * @FilePath: \funcity-ide\src\v3\common\service\atmosphere\system\LightingService.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { Mesh, PlaneGeometry, Scene, Vector3, WebGLCubeRenderTarget } from 'three';
import {
    PrecomputedTextures,
    SkyLightProbe,
    SkyMaterial,
    SunDirectionalLight
} from '@takram/three-atmosphere';
import { HdrService } from '../../hdrService';
import { Engine } from '../../../../core/engine';
import { useMaptalks,
useRenderer,useScene,useThreeLayer } from '../../../../core/plugins';
import { CloudShadowReceiver } from '../cloudShadowReceiver';
import { AtmosphereTransientStates } from './AtmosphereContext';

export class LightingService {
    public skyMaterial: SkyMaterial;
    public sky: Mesh;
    public skyLight: SkyLightProbe;
    public sunLight: SunDirectionalLight;
    private lastSunLightColorLuminance: number = -1; // 用于跟踪上次的亮度值
    public autoSyncHdrIntensity: boolean = false; // 是否自动根据太阳光颜色同步 HDR 强度
    
    constructor(
        private scene: Scene,
        private transientStates: AtmosphereTransientStates
    ) {
        this.initSky();
        this.initSkyLight();
        this.initSunLight();
        this.allocateTexture();
    }

    private initSky(): void {
        this.skyMaterial = new SkyMaterial();
        this.sky = new Mesh(new PlaneGeometry(2, 2), this.skyMaterial);
        this.sky.frustumCulled = false;
        this.sky.name = 'sky';
        this.scene.add(this.sky);
    }

    private initSkyLight(): void {
        this.skyLight = new SkyLightProbe();
        this.skyLight.intensity = 5;
        this.scene.add(this.skyLight);
    }

    private initSunLight(): void {
        this.sunLight = new SunDirectionalLight({ distance: 3000 });

        const d = 1600;
        this.sunLight.castShadow = true;
        this.sunLight.shadow.intensity = 1.0;
        this.sunLight.shadow.camera.top = d;
        this.sunLight.shadow.camera.bottom = -d;
        this.sunLight.shadow.camera.left = -d;
        this.sunLight.shadow.camera.right = d;
        this.sunLight.shadow.camera.near = 1;
        this.sunLight.shadow.camera.far = 4000;
        this.sunLight.shadow.mapSize.width = 2048;
        this.sunLight.shadow.mapSize.height = 2048;
        this.sunLight.shadow.bias = -0.002;
        this.sunLight.shadow.normalBias = 0.002;
        this.sunLight.shadow.radius = 4;

        
        // 设置光照目标位置  
        const lightTargetPosition = useThreeLayer().coordinateToVector3(
            useMaptalks()._center
        );
        this.sunLight.target.position.copy(lightTargetPosition);
        // this.sunLight.intensity = 1;
        
        this.scene.add(this.sunLight);
        this.scene.add(this.sunLight.target);

    }

    allocateTexture() {
        // 分配纹理到各个服务
        if (this.transientStates?.textures) {
            const textures = this.transientStates.textures;  

            Object.assign(this.skyMaterial, textures);
            CloudShadowReceiver.instance.skyHdr.allocateTexture(textures);

            this.sunLight.transmittanceTexture = textures.transmittanceTexture;
            this.skyLight.irradianceTexture = textures.irradianceTexture;
        }
    }

    update(): void {
        const renderer = useRenderer()
        const scene = useScene()
        this.skyMaterial.sunDirection.copy(this.transientStates.sunDirection);
        this.skyMaterial.moonDirection.copy(this.transientStates.moonDirection);
        this.skyMaterial.worldToECEFMatrix.copy(this.transientStates.worldToECEFMatrix);
        CloudShadowReceiver.instance.skyHdr.update(renderer,scene, this.transientStates); // 更新环境贴图

        this.skyLight.worldToECEFMatrix.copy(this.transientStates.worldToECEFMatrix);
        this.skyLight.sunDirection.copy(this.transientStates.sunDirection);
        this.skyLight.update();

        this.sunLight.sunDirection.copy(this.transientStates.sunDirection);
        this.sunLight.worldToECEFMatrix.copy(this.transientStates.worldToECEFMatrix);
        this.sunLight.update();

        // 根据太阳光颜色亮度自动同步环境贴图强度（可选）
        // 只有当 autoSyncHdrIntensity 为 true 时才自动同步
        if (this.autoSyncHdrIntensity) {
            // 使用标准的亮度公式：luminance = r * 0.2126 + g * 0.7152 + b * 0.0722
            const color = this.sunLight.color;
            const luminance = color.r * 0.2126 + color.g * 0.7152 + color.b * 0.0722;

            // 只有当亮度值发生变化时才更新（避免频繁更新）
            if (Math.abs(luminance - this.lastSunLightColorLuminance) > 0.001) {
                this.lastSunLightColorLuminance = luminance;
                // 尝试通过 Engine.current 获取 HdrService，如果失败则使用静态实例
                let hdrService: HdrService | null = null;
                if (Engine.current) {
                    hdrService = Engine.current.getService<HdrService>('hdr');
                }
                if (!hdrService) {
                    hdrService = HdrService.instance;
                }
                if (hdrService) {
                    hdrService.setBuildingHdrIntensity(luminance);
                }
            }
        }
    }

    updateShadow(center: Vector3, factor: number): void {
        const shadowCamera = this.sunLight.shadow.camera;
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
}


