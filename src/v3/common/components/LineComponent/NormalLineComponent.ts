/*
 * @Author: hebaodan 2936408361@qq.com
 * @Date: 2025-11-11 16:15:14
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2025-11-18 14:40:28
 * @FilePath: \funcity-ide\src\v3\common\components\LineComponent\NormalLineComponent.ts
 * @Description: NormalLineComponent - 普通线条组件，用于在地图中创建和管理普通线的渲染
 */
import * as maptalks from 'maptalks-gl';
import * as THREE from 'three';
import { EntityComponent } from '../../../core/component';
import { useThreeLayer } from '../../../core/plugins/maptalksPlugin';
import { computeLinesCenter, convertGeoJSONToLineStrings, mergeLine } from './lineUtils/LineUtils';
import * as meshline from './meshline/main';
import { ThreeLayer } from 'maptalks.three';
import { resourceLoader } from '../../../core/resource/resourceLoader';
import { TextureRes } from '../../../core/resource/definitions';


interface NormalLineStyle {
    altitude: number;
    color: string;
    repeatX: number;
    bloom: boolean;
    repeatY: number;
    opacity: number;
    fill: string | null;
    lineWidth: number;
    speed: number;
    maxZoom: number;
    minZoom: number;
    enable: boolean;
}

export interface NormalLineConfig {
    rightSideOptions: {
        maxZoom: number;
        minZoom: number;
        altitude: number;
        style: NormalLineStyle;
    };
    name?: string;
    enable?: boolean;
    id?: string | number;
}

export class NormalLineComponent extends EntityComponent {
    threeLayer: ThreeLayer;
    mesh: THREE.Mesh | null = null;
    material: meshline.MeshLineMaterial | null = null;
    highlightmaterial: meshline.MeshLineMaterial | null = null;
    options: NormalLineConfig;
    center: maptalks.Coordinate | null = null;

    async onStart() {
        const { _geojson, options, center } = this.entity as any;
        this.options = options;
        const geojson = _geojson;
        if (!geojson) {
            throw new Error('no json data!');
        }
        // 获取 threeLayer
        this.threeLayer = useThreeLayer(this.entity);

        if (!this.options) {
            console.warn('NormalLineComponent: 没有提供配置选项');
            return;
        }

        // 处理不同的输入数据
        let lineStrings: maptalks.LineString[];
        if (geojson) {
            lineStrings = convertGeoJSONToLineStrings(geojson);
        } else {
            console.warn('NormalLineComponent: 没有提供 lineStrings 或 geojson 数据');
            return;
        }
        if (geojson.length === 0) {
            console.warn('NormalLineComponent: geojson 数据为空');
            return;
        }
        
        this.center = center;
        if (!center) {
            this.center = computeLinesCenter(lineStrings);
        }

        this.create(lineStrings);

        if (this.options.enable) {
            this.toggle(this.options.enable);
        }
    }

    onTick(deltaTime: number): void {
        if (this.material && this.material.uniforms) {
            this.material.uniforms.offset.value.x += (this.options.rightSideOptions.style.speed / 1000) * deltaTime;
        }
    }

    onDispose() {
        this.destroy();
    }

    createGeometry(lineStrings: maptalks.LineString[]) {
        const lineGeometry = mergeLine(lineStrings, this.threeLayer, this.center);
        return lineGeometry;
    }

    /**
     * 创建普通线条
     */
    private async create(LineStrings: maptalks.LineString[]) {
        const config = this.options.rightSideOptions.style;
        this.highlightmaterial = new meshline.MeshLineMaterial({
            useMap: false,
            color: '#00ffff',
            lineWidth: 5 * 2,
            sizeAttenuation: false,
            transparent: true
        });
        await this.createNormalMaterial(config);

        const geometry = this.createGeometry(LineStrings);
        this.mesh = new THREE.Mesh(geometry, this.material as THREE.Material);
        if (this.center) {
            this.mesh.position.copy(this.threeLayer.coordinateToVector3(this.center));
        } else {
            console.warn('NormalLineComponent: center is null, cannot set mesh position');
        }

        this.setAltitude(this.options.rightSideOptions.altitude);
        this.entity?.add(this.mesh);

    }

    /**
     * TODO: 设置线条的缩放级别
     */
    private setZoom(type: string, value: number) {

    }

    async getTexture(url) {
        const texture = await resourceLoader.load(url, TextureRes).instance();
        texture.anisotropy = 16;
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        texture.repeat.setX(this.options.rightSideOptions.style.repeatX || 1);
        texture.repeat.setY(this.options.rightSideOptions.style.repeatX || 1);
        return texture;
    }

    /**
     * 创建普通线纹理
     */
    private async createNormalMaterial(config: NormalLineStyle) {
        if (this.material) return this.material;
        // this.material = new THREE.MeshBasicMaterial({wireframe: true});
        // return this.material;
        // 创建纹理
        let texture: THREE.Texture | null = null;
        if (config.fill) {
            texture = await this.getTexture(config.fill);
        }
        const size = this.threeLayer.getMap().getSize();
        this.material = new meshline.MeshLineMaterial({
            color: config.color || '#fff',
            map: texture || undefined,
            useMap: !!texture,
            lineWidth: config.lineWidth || 5,
            resolution: new THREE.Vector2(size.width || window.innerWidth, size.height || window.innerHeight),
            sizeAttenuation: false,
            transparent: true
        });
        return this.material;
    }

    /**
     * Todo: 发光
     */
    bloom(isBloom) {

    }

    /**
     * 更新 NormalLine 的样式
     */
    public async update(key: string, val: any) {
        if (!this.material) return;
        if (['minZoom', 'maxZoom'].includes(key)) {
            this.setZoom(key, val);
            return;
        }
        const curMaterial = this.material as meshline.MeshLineMaterial;

        switch(key) {
            case 'enable':
                this.toggle(val);
                break;
            case 'altitude':
                this.setAltitude(Number(val));
                break;
            case 'color':
                curMaterial.uniforms.color.value.set(val);
                break;
            case 'fill':
                const texture = await this.getTexture(val);
                curMaterial.uniforms.map.value = texture;
                curMaterial.uniforms.useMap.value = true;
                break;
            case 'repeatX':
                curMaterial.uniforms.repeat.value.x = val;
                break;
            case 'repeatY':
                curMaterial.uniforms.repeat.value.y = val;
                break;
            case 'bloom':
                
                break;
            case 'speed':
                this.options.rightSideOptions.style.speed = val;
                break;
            case 'lineWidth':
                this.material.lineWidth = val;
                break;
            case 'opacity':
                this.material.opacity = val;
            default:
                break;
        }
    }

    /**
     * 设置线条的高度
     */
    public setAltitude(alt: number) {
        if (!this.mesh) return;
        const altittude = (this.threeLayer as ThreeLayer).altitudeToVector3(alt, alt).x;
        this.mesh.position.z = altittude || 0.1;
    }

    /**
     * 切换线条的可见性
     */
    public toggle(isBool: boolean) {
        if (this.mesh) {
            this.mesh.visible = !!isBool;
        }
    }

    /**
     * 销毁 NormalLine 实例，移除线条和事件监听
     */
    public destroy() {
        if (this.mesh) {
            this.entity?.remove(this.mesh);
            this.mesh?.geometry.dispose();
        }
        this.material?.dispose();
        this.highlightmaterial?.dispose();
        this.material = null;
        this.mesh = null;
        this.highlightmaterial = null;
    }

    
}
