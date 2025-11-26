import { Camera } from 'three';
import { CloudsEffect, CloudLayer } from '@takram/three-clouds';
import type { AtmosphereTransientStates } from './AtmosphereContext';

declare module '@takram/three-clouds' {
    interface CloudLayer {
        originDensityScale?: number;
    }
}

export class CloudsService {
    public clouds: CloudsEffect;
    options: any;

    constructor(
        camera: Camera,
        private transientStates: AtmosphereTransientStates,
    ) {
        this.clouds = new CloudsEffect(camera);
        Object.assign(this.clouds, transientStates.textures);
        this.options = transientStates.cityOptions.atmosphere.skyCloud;
        this.initDefaults();
    }

    private initDefaults(): void {
        this.clouds.coverage = 0.3;
        this.clouds.localWeatherVelocity.set(0.01, 0);
        this.clouds.shadow.farScale = 0.25;
        this.clouds.shadow.maxFar = 1e5;
        this.clouds.shadow.cascadeCount = 2;
        this.clouds.shadow.mapSize.set(512, 512);
        this.clouds.shadow.splitMode = 'practical';
        this.clouds.shadow.splitLambda = 0.71;
        this.clouds.cloudLayers[0].altitude = 2000;
        this.clouds.cloudLayers[1].altitude = 3000;
        this.clouds.cloudLayers[2].altitude = 5000;

        // 记录初始云层密度
        this.clouds.cloudLayers.forEach((layer) => {
            layer.originDensityScale = layer.densityScale;
        });

        // 初始化云层参数
        if (this.options) {
            this.updateOptions(this.options);
        }
    }

    updateOptions(options: any): void {
        if (!options) return;

        if (options.coverage !== undefined) {
            this.clouds.coverage = options.coverage;
        }

        if (options.quality !== undefined) {
            this.clouds.qualityPreset = options.quality;
        }

        if (options.speed !== undefined && options.angle !== undefined) {
            this.setLocalWeatherVelocity(options.angle, options.speed);
        }

        if (options.cloudLayer && Array.isArray(options.cloudLayer)) {
            this.updateCloudLayers(options.cloudLayer);
        }
    }

    setLocalWeatherVelocity(angle, speed) {
        const angleInRadians = (angle * Math.PI) / 180;
        const velocityX = Math.cos(angleInRadians) * speed * 0.0001;
        const velocityY = Math.sin(angleInRadians) * speed * 0.0001;
        this.clouds.localWeatherVelocity.set(velocityX, velocityY);
    }

    private updateCloudLayers(layers: any[]): void {
        const layerCount = Math.min(layers.length, this.clouds.cloudLayers.length);
        for (let i = 0; i < layerCount; i++) {
            this.updateCloudLayer(i, layers[i]);
        }
    }

    updateCloudLayer(index: number, config: any): void {
        const layer = this.clouds.cloudLayers[index];

        if (config.altitude !== undefined) layer.altitude = config.altitude;
        if (config.height !== undefined) layer.height = config.height;
        if (config.shapeAmount !== undefined) layer.shapeAmount = config.shapeAmount;
        if (config.shapeDetailAmount !== undefined) {
            layer.shapeDetailAmount = config.shapeDetailAmount;
        }
        if (config.shadow !== undefined) layer.shadow = config.shadow;
        if (config.channel !== undefined) layer.channel = config.channel;
        if (config.enabled !== undefined) {
            layer.densityScale = config.enabled
                ? (config.densityScale ?? layer.densityScale)
                : 0;
        } else if (config.densityScale !== undefined) {
            layer.densityScale = config.densityScale;
        }
    }

    updateCloudLayerProp(index: number, key: string, value: any): void {
        const layer = this.clouds.cloudLayers[index];
        if (!layer) return;
        switch (key) {
            case 'altitude':
                layer.altitude = value;
                break;
            case 'height':
                layer.height = value;
                break;
            case 'shapeAmount':
                layer.shapeAmount = value;
                break;
            case 'shapeDetailAmount':
                layer.shapeDetailAmount = value;
                break;
            case 'shadow':
                layer.shadow = value;
                break;
            case 'channel':
                layer.channel = value;
                break;
            case 'enabled':
                layer.densityScale = value
                    ? (layer.originDensityScale ?? 0.2)
                    : 0;
                break;
            case 'densityScale':
                layer.densityScale = value;
                break;
        }
    }

    update(): void {
        if (!this.clouds) return;
        this.clouds.sunDirection.copy(this.transientStates.sunDirection);
        this.clouds.worldToECEFMatrix.copy(this.transientStates.worldToECEFMatrix);
    }

    setOptions(key: string, value: any, index: number): void {
        if (!this.clouds) return;
        if (['speed', 'angle'].includes(key)) {
            this.options[key] = value;
            this.setLocalWeatherVelocity(this.options.angle, this.options.speed);
        }
        if (key === 'coverage') {
            this.options.coverage = value;
            this.clouds.coverage = value;
        }
        if (key === 'quality') {
            this.options.quality = value;
            this.clouds.qualityPreset = value;
        }

        if (this.options.cloudLayer[index] && this.options.cloudLayer[index][key] !== undefined) {
            this.options.cloudLayer[index][key] = value;
            this.updateCloudLayerProp(index, key, value);
        }
        // if (key === 'cloudLayer') {
        //     if (index !== undefined) {
        //         this.options.cloudLayer[index] = value;
        //         this.updateCloudLayer(index, value);
        //     }
        //     // this.options.cloudLayer = value;
        //     // this.updateCloudLayers(value);
        // }
    }

    dispose(): void {
        this.clouds.dispose();
    }
}