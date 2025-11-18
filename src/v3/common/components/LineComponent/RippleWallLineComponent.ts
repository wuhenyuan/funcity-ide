/*
 * @Author: hebaodan 2936408361@qq.com
 * @Date: 2025-11-11 16:15:14
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2025-11-18 14:51:45
 * @FilePath: \funcity-ide\src\v3\common\components\LineComponent\RippleWallLineComponent.ts
 * @Description: RippleWallLineComponent - 光墙线条组件，用于在地图中创建和管理光墙的渲染
 */
import * as maptalks from 'maptalks-gl';
import * as THREE from 'three';
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils';
import { EntityComponent } from '../../../core/component';
import { useThreeLayer } from '../../../core/plugins/maptalksPlugin';
import { GeoJSONCollection } from 'maptalks.three/dist/type';
import { computeLinesCenter, convertGeoJSONToLineStrings } from './lineUtils/LineUtils';
import { setMinioUrl } from '../../../core/resource/utils/setMinioUrl';
import { resourceLoader } from '../../../core/resource/resourceLoader';
import { TextureRes } from '../../../core/resource/definitions';
import { ThreeLayer } from 'maptalks.three';

// 材质创建工具类
class RippleWallMaterialFactory {

    static createRippleBasicMaterial(options: any): THREE.MeshBasicMaterial {
        const { opacity, num, hiz, color } = options;

        const material = new THREE.MeshBasicMaterial({
            transparent: true,
            opacity: opacity,
            depthWrite: false,
            depthTest: true,
            side: THREE.DoubleSide
        });

        // 自定义 uniforms（额外扩展）
        material.userData.uniforms = {
            time: { value: 0 },
            color: { value: new THREE.Color(color) },
            // opacity: { value: opacity },
            num: { value: num },
            hiz: { value: hiz }
        };

        material.onBeforeCompile = (shader) => {
            // 将自定义 uniform 注入 shader
            shader.uniforms.time = material.userData.uniforms.time;
            shader.uniforms.color = material.userData.uniforms.color;
            shader.uniforms.num = material.userData.uniforms.num;
            shader.uniforms.hiz = material.userData.uniforms.hiz;

            // 注入 varying
            shader.vertexShader = shader.vertexShader.replace(
                '#include <common>',
                `
                #include <common>
                varying vec2 vUv;
                `
            );

            shader.vertexShader = shader.vertexShader.replace(
                '#include <uv_vertex>',
                `
                #include <uv_vertex>
                vUv = uv;
                `
            );

            // 注入片元逻辑
            shader.fragmentShader = shader.fragmentShader.replace(
                '#include <common>',
                `
                #include <common>
    
                uniform float time;
                uniform vec3 color;
                uniform float num;
                uniform float hiz;
                varying vec2 vUv;
                `
            );

            // 替换最终 color 输出
            shader.fragmentShader = shader.fragmentShader.replace(
                '#include <clipping_planes_fragment>',
                `
                // ==== Ripple effect begin ====
                #include <clipping_planes_fragment>
                
                vec4 fragColor = vec4(0.);
                float sinv = sin((vUv.y - time * hiz) * 10. * num);
                float high = 0.92;
                float medium = 0.4;
    
                if (sinv > high) {
                    fragColor = vec4(mix(vec3(.8, 1., 1.), color, (1. - sinv) / (1. - high)), 1.);
                } else if(sinv > medium) {
                    fragColor = vec4(color, mix(1., 0., 1.-(sinv - medium) / (high - medium)));
                } else {
                    fragColor = vec4(color, 0.);
                }
    
                vec3 fade = mix(color, vec3(0.,0.,0.), vUv.y);
                fragColor = mix(fragColor, vec4(fade, 1.), 0.45);
    
                // 覆盖 MeshBasic 的输出
                gl_FragColor = vec4(fragColor.rgb * 10.0, fragColor.a * opacity * (1. - vUv.y));
                return;
                // ==== Ripple effect end ====
                `
            );

            // 保存 shader 方便外部调试
            material.userData.shader = shader;
        };

        return material;
    }

    static async getTexture(url) {
        const texture = await resourceLoader.load(url, TextureRes).instance();
        texture.anisotropy = 16;
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        texture.flipY = false;
        texture.colorSpace = THREE.SRGBColorSpace;
        return texture;
    }

    static async createImgBasicMaterial(options: any): Promise<THREE.MeshBasicMaterial> {
        const { color, opacity, fill, repeatX, direction } = options;
        let texture: THREE.Texture | null = null;
        if (fill) {
            texture = await this.getTexture(fill);
        }
        const material = new THREE.MeshBasicMaterial({
            transparent: true,
            opacity: opacity,
            depthWrite: false,
            depthTest: true,
            side: THREE.DoubleSide
        });

        // 自定义 uniforms（额外扩展）
        material.userData.uniforms = {
            time: { value: 0 },
            color: {
                value: new THREE.Color(color)
            },
            baseMap: { value: texture },
            repeatX: { value: repeatX },
            direction: { value: direction }
        };

        material.onBeforeCompile = (shader) => {
            // 将自定义 uniform 注入 shader
            shader.uniforms.time = material.userData.uniforms.time;
            shader.uniforms.color = material.userData.uniforms.color;
            shader.uniforms.baseMap = material.userData.uniforms.baseMap;
            shader.uniforms.repeatX = material.userData.uniforms.repeatX;
            shader.uniforms.direction = material.userData.uniforms.direction;

            // 注入 varying
            shader.vertexShader = shader.vertexShader.replace(
                '#include <common>',
                `
                    #include <common>
                    varying vec2 vUv;
                `
            );

            shader.vertexShader = shader.vertexShader.replace(
                '#include <uv_vertex>',
                `
                    #include <uv_vertex>
                    vUv = uv;
                `
            );

            // 注入片元逻辑
            shader.fragmentShader = shader.fragmentShader.replace(
                '#include <common>',
                `
                #include <common>
    
                uniform float time;
                uniform sampler2D baseMap;
                uniform float repeatX;
                uniform float direction;
                uniform vec3 color;
                varying vec2 vUv;
                `
            );

            // 替换最终 color 输出
            shader.fragmentShader = shader.fragmentShader.replace(
                '#include <clipping_planes_fragment>',
                `
                    vec2 uv = vUv;
                    uv.x *= repeatX;
                    if(direction == 0.){gl_FragColor=texture2D(baseMap, vec2(uv.x, (uv.y - time)));}
                    else if(direction==1.){gl_FragColor = texture2D(baseMap, vec2((uv.x + time), uv.y));}
                    else if(direction==2.){gl_FragColor = texture2D(baseMap, vec2((uv.x - time), uv.y));}
                    else if(direction==3.){gl_FragColor = texture2D(baseMap, vec2(uv.x, (uv.y + time)));}
                    gl_FragColor.rgb *= color;
                    gl_FragColor.a *= opacity;
                    return;
                `
            );

            // 保存 shader 方便外部调试
            material.userData.shader = shader;
        };

        return material;
    }
}

// 接口定义
interface RippleWallStyle {
    ftMaterialType: 'ripple' | 'img';
    altitude: number;
    img?: {
        color: string;
        repeatX: number;
        bloom: boolean;
        fill: string;
        speed: number;
        direction: number;
    };
    ripple?: {
        color: string;
        bloom: boolean;
        num: number;
        hiz: number;
        speed: number;
    };
    opacity: number;
    height: number;
}

export interface RippleWallLineConfig {
    rightSideOptions: {
        maxZoom: number;
        minZoom: number;
        altitude: number;
        style_rippleWall: RippleWallStyle;
        ftMaterialType: 'ripple' | 'img';
        enable: boolean;
    };
    name?: string;
    enable?: boolean;
    id?: string | number;
}

export class RippleWallLineComponent extends EntityComponent {
    threeLayer: ThreeLayer;
    mesh: THREE.Mesh | null = null;
    trailLength: number = 0;
    material: THREE.Material | null = null;
    options: RippleWallLineConfig;
    center: maptalks.Coordinate | null = null;
    animationTime: number = 0;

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
            console.warn('RippleWallLineComponent: 没有提供配置选项');
            return;
        }

        // 处理不同的输入数据
        let lineStrings: maptalks.LineString[];
        if (geojson) {
            lineStrings = convertGeoJSONToLineStrings(geojson);
        } else {
            console.warn('RippleWallLineComponent: 没有提供 lineStrings 或 geojson 数据');
            return;
        }

        if (geojson.length === 0) {
            console.warn('RippleWallLineComponent: geojson 数据为空');
            return;
        }

        this.center = center;
        if (!center) {
            this.center = computeLinesCenter(lineStrings);
        }

        await this.create(lineStrings);

        if (this.options.enable) {
            this.toggle(this.options.enable);
        }
    }

    mergeGeometry(LineStrings, layer, options) {
        const getPolygon = (polygon) => {
            const coords = polygon.getCoordinates().map((v) => [v.x, v.y]);
            let newPolygon = coords;
            if (Array.isArray(coords)) {
                const len = newPolygon.length;
                if (newPolygon[0].toString() !== newPolygon[len - 1].toString()) {
                    newPolygon.push(newPolygon[0]);
                }
                newPolygon = new maptalks.Polygon([newPolygon]);
            }
            return newPolygon;
        };

        const { height } = options;
        const center = this.center;
        let geometryList = [];
        for (const multiLineString of LineStrings) {
            let lines: any | null = null;
            if (multiLineString instanceof maptalks.MultiLineString) {
                lines = multiLineString.getGeometries().map((lineString) => {
                    const p = getPolygon(lineString);
                    return RippleWallLineComponent.createGeometry(p, layer, height, center);
                });
            } else {
                const p = getPolygon(multiLineString);
                lines = RippleWallLineComponent.createGeometry(p, layer, height, center);
            }
            geometryList = geometryList.concat(lines);
        }
        const geometry = BufferGeometryUtils.mergeGeometries(geometryList);
        const normals: number[] = [];
        for (let i = 0; i < geometry.attributes.position.count; i++) {
            normals.push(0, 0, 1);
        }
        geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
        let tlen = 0;
        geometryList.forEach((g: any) => {
            if (g.trailLength) {
                tlen += g.trailLength;
            }
            g.dispose();
        });
        // geometry.trailLength = tlen;
        return geometry;
    }

    static createGeometry(polygon, layer, height, center) {
        const newHeight = layer.distanceToVector3(height, height).x;
        const centerPt = layer.coordinateToVector3(center);
        const wall = polygon.getShell();
        const positionsV: maptalks.Coordinate[] = [];
        const joinLonLat: number[] = [];
        wall.forEach((lnglat) => {
            const polyPice = layer.coordinateToVector3(lnglat).sub(centerPt) as maptalks.Coordinate;
            positionsV.push(polyPice);
            joinLonLat.push(polyPice.x);
            joinLonLat.push(polyPice.y);
        });
        const polySub: number[] = [];
        for (let a = joinLonLat, o = 0, s = 0; o < a.length - 2; o += 2, s += 1)
            o === 0
                ? (polySub[0] = Math.sqrt((a[2] - a[0]) * (a[2] - a[0]) + (a[3] - a[1]) * (a[3] - a[1])))
                : (polySub[s] =
                    polySub[s - 1] +
                    Math.sqrt(
                        (a[o + 2] - a[o]) * (a[o + 2] - a[o]) + (a[o + 3] - a[o + 1]) * (a[o + 3] - a[o + 1])
                    ));
        // 计算长度
        const distances: number[] = [];
        for (let n = joinLonLat, d = 0, c = 0; d < n.length - 2; d += 2, c++) {
            if (d === 0) {
                distances[0] = Math.sqrt((n[2] - n[0]) * (n[2] - n[0]) + (n[3] - n[1]) * (n[3] - n[1]));
            } else {
                distances[c] =
                    distances[c - 1] +
                    Math.sqrt(
                        (n[d + 2] - n[d]) * (n[d + 2] - n[d]) + (n[d + 3] - n[d + 1]) * (n[d + 3] - n[d + 1])
                    );
            }
        }
        const trailLength = distances[distances.length - 1];

        const pos: number[] = [];
        const uvs: number[] = [];
        const polylenth = polySub[polySub.length - 1];
        for (let d = 0, u = pos.length, p = uvs.length; d < positionsV.length - 1; d += 1) {
            const pv1 = positionsV[d];
            const pv2 = positionsV[d + 1];
            const polyPice = polySub[d];
            (pos[u++] = pv1.x),
                (pos[u++] = pv1.y),
                (pos[u++] = 0),
                (uvs[p++] = d === 0 ? 0 : polySub[d - 1] / polylenth),
                (uvs[p++] = 0),
                (pos[u++] = pv2.x),
                (pos[u++] = pv2.y),
                (pos[u++] = 0),
                (uvs[p++] = polyPice / polylenth),
                (uvs[p++] = 0),
                (pos[u++] = pv1.x),
                (pos[u++] = pv1.y),
                (pos[u++] = newHeight),
                (uvs[p++] = d === 0 ? 0 : polySub[d - 1] / polylenth),
                (uvs[p++] = 1),
                (pos[u++] = pv1.x),
                (pos[u++] = pv1.y),
                (pos[u++] = newHeight),
                (uvs[p++] = d === 0 ? 0 : polySub[d - 1] / polylenth),
                (uvs[p++] = 1),
                (pos[u++] = pv2.x),
                (pos[u++] = pv2.y),
                (pos[u++] = 0),
                (uvs[p++] = polyPice / polylenth),
                (uvs[p++] = 0),
                (pos[u++] = pv2.x),
                (pos[u++] = pv2.y),
                (pos[u++] = newHeight),
                (uvs[p++] = polyPice / polylenth),
                (uvs[p++] = 1);
        }
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
        geometry.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uvs), 2));
        // geometry.trailLength = trailLength;
        return geometry;
    }

    setHeight(geometry, newHeight) {
        if(newHeight === 0) {
            newHeight = 0.001
        }
        if (!geometry || !geometry.attributes || !geometry.attributes.position) return;

        const posAttr = geometry.attributes.position;
        const array = posAttr.array; // Float32Array

        // 遍历所有顶点，每 3 个一组 (x, y, z)
        for (let i = 0; i < array.length; i += 3) {
            const z = array[i + 2];

            // 原来的创建规则：z 要么是 0，要么是旧的 height
            // 只需要把非 0 的 z 改成新的高度
            if (z !== 0) {
                array[i + 2] = newHeight;
            }
        }

        posAttr.needsUpdate = true;
    }

    onTick(deltaTime: number): void {
        if (this.material && this.material.userData.uniforms && this.material.userData.uniforms.time) {
            const speed = this.options.rightSideOptions.style_rippleWall[
                this.options.rightSideOptions.style_rippleWall.ftMaterialType
            ]?.speed || 0;
            this.animationTime += (speed / 1000) * deltaTime;
            this.material.userData.uniforms.time.value = this.animationTime;
        }
    }

    onDispose() {
        this.destroy();
    }

    /**
     * 创建光墙线条
     */
    private async create(LineStrings: maptalks.LineString[]) {
        const config = this.options.rightSideOptions.style_rippleWall;
        const type = config.ftMaterialType;

        // 创建材质对象
        const materialOptions = this.createMaterialObj(config, type);

        // 创建材质
        this.material = type === 'ripple'
            ? RippleWallMaterialFactory.createRippleBasicMaterial(materialOptions)
            : await RippleWallMaterialFactory.createImgBasicMaterial(materialOptions);

        const geometry = this.mergeGeometry(LineStrings, this.threeLayer, config);
        // this.trailLength = geometry.trailLength;

        const mesh = new THREE.Mesh(geometry, this.material);
        this.mesh = mesh;
        mesh.renderOrder = 1;
        this.entity?.add(mesh);

        // 设置位置
        if (this.center) {
            const position = this.threeLayer.coordinateToVector3(this.center);
            this.mesh.position.copy(position);
        }
        const z = this.threeLayer.distanceToVector3(config.altitude || 0, config.altitude || 0).x;
        this.mesh.position.z = z;

    }

    /**
     * 创建材质对象
     */
    private createMaterialObj(config: RippleWallStyle, type: string): any {
        const obj = {
            altitude: config.altitude || 0,
            opacity: config.opacity || 1.5,
            height: config.height || 0.01,
            type
        };
        Object.assign(obj, config[type]);
        return obj;
    }

    /**
     * Todo:
     * 设置线条的缩放级别。
     * @param {String} type - 缩放类型（'maxZoom' 或 'minZoom'）
     * @param {Number} value - 缩放值
     */
    setZoom(type: string, value: number) {

    }

    /**
     * Todo:
     * 设置线条的发光
     */
    bloom(isBloom: boolean) {

    }

    /**
     * 更新光墙线条的样式
     */
    public async update(key, val) {
        if (!this.material) return;
        if (['minZoom', 'maxZoom'].includes(key)) {
            this.setZoom(key, val);
            return;
        }

        if (key === 'ftMaterialType') {
            await this.createMaterialByType(val);
            return;
        }

        switch (key) {
            case 'altitude':
                this.setAltitude(Number(val));
                break;
            case 'color':
                this.material.userData.uniforms.color.value = new THREE.Color(val);
                break;
            case 'height':
                this.setHeight(this.mesh?.geometry, val);
                break;
            case 'fill':
                const texture = await RippleWallMaterialFactory.getTexture(val);
                this.material.userData.uniforms.baseMap.value = texture;
                break;
            case 'bloom':
                // this.setOptions({ key: 'bloom', value: val });
                break;
            case 'repeatX':
            case 'num':
            case 'hiz':
            case 'direction':
                this.material.userData.uniforms[key].value = val;
                break;
            case 'speed':
                const type = this.options.rightSideOptions.style_rippleWall.ftMaterialType;
                if (this.options.rightSideOptions.style_rippleWall[type]) {
                    this.options.rightSideOptions.style_rippleWall[type].speed = val;
                }
                break;
            default:
                break;
        }
    }

    /**
     * 根据类型创建材质
     */
    private async createMaterialByType(type: 'ripple' | 'img') {
        const wallStyle = this.options.rightSideOptions.style_rippleWall;
        const obj = {
            altitude: wallStyle.altitude || 0,
            opacity: wallStyle.opacity || 1,
            height: wallStyle.height || 0.01,
            minZoom: this.options.rightSideOptions.minZoom,
            maxZoom: this.options.rightSideOptions.maxZoom,
            type
        };
        Object.assign(obj, wallStyle[type]);

        // 销毁旧材质
        if (this.material) {
            this.material.dispose();
        }

        // 创建新材质
        this.material = type === 'ripple'
            ? RippleWallMaterialFactory.createRippleBasicMaterial(obj)
            : await RippleWallMaterialFactory.createImgBasicMaterial(obj);
        if (this.mesh) {
            this.mesh.material = this.material;
        }
    }

    /**
     * 设置线条的高度（海拔）
     */
    public setAltitude(alt: number) {
        if (this.mesh) {
            this.mesh.position.z = (this.threeLayer as ThreeLayer).altitudeToVector3(alt, alt).x;
        }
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
     * 销毁 RippleWallLine 实例，移除线条和事件监听
     */
    public destroy() {
        if (this.mesh) {
            this.entity?.remove(this.mesh);
            this.mesh.geometry.dispose();
        }

        if (this.material) {
            if (this.material.userData.uniforms.baseMap) {
                this.material.userData.uniforms.baseMap.value.dispose();
            }
            this.material.dispose();
            this.material = null;
        }

        this.mesh = null;
    }

}
