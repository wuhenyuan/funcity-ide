/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2025-11-20 10:49:43
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2025-11-20 14:17:48
 * @FilePath: \funcity-ide\src\v3\common\service\atmosphere\system\TextureLoaderService.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import cloudPng from '@/assets/clouds/local_weather.png';
import shapeBin from '@/assets/clouds/shape.bin';
import shapeDetailBin from '@/assets/clouds/shape_detail.bin';
import stbnBin from '@/assets/clouds/stbn.bin';
import turbulencePng from '@/assets/clouds/turbulence.png';

import {
    Data3DTexture,
    LinearFilter,
    LinearMipMapLinearFilter,
    NoColorSpace,
    RedFormat,
    RepeatWrapping,
    Texture,
    TextureLoader
} from 'three';
import {
    DataTextureLoader,
    parseUint8Array,
    STBNLoader
} from '@takram/three-geospatial';
import {
    CLOUD_SHAPE_DETAIL_TEXTURE_SIZE,
    CLOUD_SHAPE_TEXTURE_SIZE
} from '@takram/three-clouds';

export class TextureLoaderService {
    private textureLoader = new TextureLoader();
    private stbnLoader = new STBNLoader();

    async loadLocalWeatherTexture(url: string): Promise<Texture> {
        return new Promise((resolve) => {
            this.textureLoader.load(url, (texture) => {
                texture.minFilter = LinearMipMapLinearFilter;
                texture.magFilter = LinearFilter;
                texture.wrapS = RepeatWrapping;
                texture.wrapT = RepeatWrapping;
                texture.colorSpace = NoColorSpace;
                texture.needsUpdate = true;
                resolve(texture);
            });
        });
    }

    async loadShapeTexture(url: string): Promise<Data3DTexture> {
        return new Promise((resolve) => {
            new DataTextureLoader(Data3DTexture, parseUint8Array, {
                width: CLOUD_SHAPE_TEXTURE_SIZE,
                height: CLOUD_SHAPE_TEXTURE_SIZE,
                depth: CLOUD_SHAPE_TEXTURE_SIZE
            }).load(url, (texture) => {
                texture.format = RedFormat;
                texture.minFilter = LinearFilter;
                texture.magFilter = LinearFilter;
                texture.wrapS = RepeatWrapping;
                texture.wrapT = RepeatWrapping;
                texture.wrapR = RepeatWrapping;
                texture.colorSpace = NoColorSpace;
                texture.needsUpdate = true;
                resolve(texture);
            });
        });
    }

    async loadShapeDetailTexture(url: string): Promise<Data3DTexture> {
        return new Promise((resolve) => {
            new DataTextureLoader(Data3DTexture, parseUint8Array, {
                width: CLOUD_SHAPE_DETAIL_TEXTURE_SIZE,
                height: CLOUD_SHAPE_DETAIL_TEXTURE_SIZE,
                depth: CLOUD_SHAPE_DETAIL_TEXTURE_SIZE
            }).load(url, (texture) => {
                texture.format = RedFormat;
                texture.minFilter = LinearFilter;
                texture.magFilter = LinearFilter;
                texture.wrapS = RepeatWrapping;
                texture.wrapT = RepeatWrapping;
                texture.wrapR = RepeatWrapping;
                texture.colorSpace = NoColorSpace;
                texture.needsUpdate = true;
                resolve(texture);
            });
        });
    }

    async loadTurbulenceTexture(url: string): Promise<Texture> {
        return new Promise((resolve) => {
            this.textureLoader.load(url, (texture) => {
                texture.minFilter = LinearMipMapLinearFilter;
                texture.magFilter = LinearFilter;
                texture.wrapS = RepeatWrapping;
                texture.wrapT = RepeatWrapping;
                texture.colorSpace = NoColorSpace;
                texture.needsUpdate = true;
                resolve(texture);
            });
        });
    }

    async loadSTBNTexture(url: string): Promise<Data3DTexture> {
        return new Promise((resolve) => {
            this.stbnLoader.load(url, (texture) => {
                resolve(texture);
            });
        });
    }

    async loadCloudTextures(): Promise<[Texture, Data3DTexture, Data3DTexture, Texture, Data3DTexture]> {
        const [localWeather, shape, shapeDetail, turbulence, stbn] = await Promise.all([
            this.loadLocalWeatherTexture(cloudPng),
            this.loadShapeTexture(shapeBin),
            this.loadShapeDetailTexture(shapeDetailBin),
            this.loadTurbulenceTexture(turbulencePng),
            this.loadSTBNTexture(stbnBin)
        ]);
        return [localWeather, shape, shapeDetail, turbulence, stbn];
    }
}