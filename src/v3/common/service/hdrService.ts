import { defineService, Service } from '../../core/service';
import type { Engine } from '../../core/engine.ts';
import { Scene, WebGLCubeRenderTarget, EquirectangularReflectionMapping, CubeCamera } from 'three';
import { useRenderer, useScene } from '../../core/plugins/maptalksPlugin.ts';
import { resourceLoader } from '../../core/resource/resourceLoader';
import * as THREE from 'three';
import { TextureRes, ColorTextureRes as RGBETextureRes } from '../../core/resource/definitions/textureRes';
import { CloudShadowReceiver } from './atmosphere/cloudShadowReceiver.ts';
export class HdrService extends Service {
  cubeRenderTarget?: any;
  config: any = {};
  constructor(config?: any) {
    super();
    this.config = config;
  }

  static _instance: HdrService;
  static get instance() {
    if (!this._instance) {
      this._instance = new HdrService();
    }
    return this._instance;
  }

  onInit(engine: Engine) {
    // 在 onInit 中保存配置，但不立即执行
    // 因为此时场景可能还没有准备好
  }

  onStart(engine: Engine) {
    // 在 onStart 中执行，此时场景已经准备好
    this.setThreeHdr(this.config);
  }

  /**
   * 加载环境贴图
   * @param path 环境贴图文件路径
   * @returns 加载后的环境贴图纹理
   */
  async _loadEnvMap(path: string): Promise<THREE.Texture> { 
    console.log('HdrService: 开始加载 环境贴图 文件:', path);
    if (!path) {
      return CloudShadowReceiver.instance.skyHdr.texture
    }

    const isHdr = path.slice(path.length - 3, path.length) === 'hdr';
    let envTextureRes = isHdr ? RGBETextureRes : TextureRes
    const texture = await resourceLoader.load(path, envTextureRes).instance().catch((error) => {
      console.error('HdrService: 加载环境贴图失败:', error);
    });

    const rotatedTexture = this.rotateHdr(useRenderer(), texture, {
      x: -Math.PI / 2,
      y: 0,
      z: 0
    });
    console.log('HdrService: HDR 文件加载成功:', texture);
    return rotatedTexture.texture
  }


  /**
   * 
   */
  setThreeHdr(config: any) {
    const scene = useScene();
    if (!scene) {
      console.warn('HdrService: 场景未准备好，无法设置 HDR');
      return;
    }

    const { HDR, intensity } = config;
    console.log('HdrService.setThreeHdr 被调用，配置:', config, 'HDR:', HDR, 'intensity:', intensity);
    
    
    this.config.HDR = HDR;
    this._loadEnvMap(HDR).then((texture) => {
      scene.environment = texture;
    });
    
    // HdrService.TestHdrScene(envMap, scene);
    // HDR 加载完成后，如果配置中有 intensity，应用到所有材质
    this.config.intensity = intensity 
    if (intensity !== undefined) {
      this.setBuildingHdrIntensity(intensity);
    }
  }

  static TestHdrScene(envMap: any, scene: any) {
    // const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    // scene.add(ambientLight);
    const geo = new THREE.SphereGeometry(50, 64, 64);
    console.log('envMap', envMap);
    // 2. 材质：高金属 + 低粗糙度 + envMap
    const mat = new THREE.MeshStandardMaterial({
      color: 0xffffff, // 白色，方便看环境色
      metalness: 1.0, // 金属拉满
      roughness: 0.05, // 很光滑
      envMap: envMap, //
      envMapIntensity: 1.0 // 反射强度
    });
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);
    mesh.position.z += 200;
  }


  rotateHdr(renderer, texture, rotation) {
    let hdrScene = new Scene();
    hdrScene.rotation.x = rotation.x;
    hdrScene.rotation.y = rotation.y;
    hdrScene.rotation.z = rotation.z;
    const cubeRenderTarget = new WebGLCubeRenderTarget(1024);
    texture.mapping = EquirectangularReflectionMapping;
    hdrScene.background = texture;
    let cubeCamera = new CubeCamera(0.1, 10000, cubeRenderTarget);
    // 将立方体相机添加到辅助场景中
    hdrScene.add(cubeCamera);
    // 渲染立方体贴图
    cubeCamera.update(renderer, hdrScene);
    // 获取旋转后的纹理
    // const rotatedHDRTexture = cubeRenderTarget.texture;

    // 销毁
    hdrScene.remove(cubeCamera);
    hdrScene = null;
    cubeCamera = null;
    return cubeRenderTarget;
  }

  /**
   * 设置建筑和水的 HDR 强度
   * @param intensity HDR 强度值，范围通常为 0-2
   */
  setBuildingHdrIntensity(intensity: number): void {
    // 更新配置中的 intensity 值
    this.config.intensity = intensity;

    const scene = useScene();
    if (!scene) {
      console.error('HdrService: 场景未准备好，无法设置建筑和水系 HDR 强度');
      return;
    }

    scene.environmentIntensity = intensity;
    console.log(`HdrService: 已更新 environmentIntensity 为 ${intensity}`);

    // let buildingCount = 0;
    // let waterCount = 0;
    // scene.traverse((mes: any) => {
    //   const isTop = mes.layertype === 'topmesh';
    //   const isSide = mes.layertype === 'sidemesh';
    //   const isModelLayer = mes.layertype === 'modelLayer';
    //   const isWater = mes?.name === '水系';

    //   if ((isTop || isSide || isModelLayer || isWater) && mes.material) {
    //     // 处理材质数组
    //     if (Array.isArray(mes.material)) {
    //       mes.material.forEach((mat: any) => {
    //         if (mat) {
    //           // 无论是否有 envMap，都设置 envMapIntensity
    //           mat.envMapIntensity = intensity;
    //           mat.needsUpdate = true; // 确保材质更新
    //           if (isModelLayer || isTop || isSide) {
    //             buildingCount++;
    //           } else if (isWater) {
    //             waterCount++;
    //           }
    //         }
    //       });
    //     } else {
    //       // 处理单个材质
    //       // 无论是否有 envMap，都设置 envMapIntensity
    //       mes.material.envMapIntensity = intensity;
    //       mes.material.needsUpdate = true; // 确保材质更新
    //       if (isModelLayer || isTop || isSide) {
    //         buildingCount++;
    //       } else if (isWater) {
    //         waterCount++;
    //       }
    //     }
    //   }
    // });
    // console.log(`HdrService: 已更新 ${buildingCount} 个建筑材质和 ${waterCount} 个水系材质的 HDR 强度为 ${intensity}`);
  }

  /**
   * 获取 HDR 强度
   */
  get intensity(): number {
    return this.config.intensity ?? 1.0;
  }

  /**
   * 设置 HDR 强度
   */
  set intensity(value: number) {
    this.setBuildingHdrIntensity(value);
  }

  /**
   * 设置建筑颜色
   * @param color 颜色值，可以是十六进制字符串(如"#ffffff")、颜色名称(如"white")、RGB对象(如{r:1,g:1,b:1})或数字
   */
  setBuildingColor(color: string | number | { r: number; g: number; b: number }): void {
    const scene = useScene();
    if (!scene) {
      console.warn('HdrService: 场景未准备好，无法设置建筑颜色');
      return;
    }

    // 解析颜色
    let colorObj: THREE.Color;
    try {
      if (typeof color === 'string' || typeof color === 'number') {
        colorObj = new THREE.Color(color);
      } else if (typeof color === 'object' && color.r !== undefined && color.g !== undefined && color.b !== undefined) {
        colorObj = new THREE.Color(color.r, color.g, color.b);
      } else {
        throw new Error(`无效的颜色值: ${color}`);
      }
    } catch (error) {
      console.error('HdrService: 颜色解析失败', error);
      return;
    }

    let count = 0;
    scene.traverse((mes: any) => {
      const isTopMesh = mes.layertype === 'topmesh';
      const isModelLayer = mes.layertype === 'modelLayer'; // 兼容旧标记
      if ((isTopMesh || isModelLayer) && mes.material) {
        // 单个材质
        if (mes.material && mes.material.color) {
          mes.material.color.copy(colorObj);
          mes.material.needsUpdate = true;
          count++;
        }
        // 材质数组
        if (Array.isArray(mes.material)) {
          mes.material.forEach((mat: any) => {
            if (mat && mat.color) {
              mat.color.copy(colorObj);
              mat.needsUpdate = true;
              count++;
            }
          });
        }
      }
    });
  }

  /**
   * 删除HDR环境贴图
   * 清除场景和所有材质的环境贴图，并释放相关资源
   */
  removeThreeHdr(): void {
    const scene = useScene();
    if (!scene) {
      console.warn('HdrService: 场景未准备好，无法删除 HDR');
      return;
    }


    scene.environment?.dispose();
    scene.environment = null;
    // 清除配置
    this.config = {};
 



    // let buildingCount = 0;
    // let waterCount = 0;
    // // 清除所有建筑和水系材质的环境贴图
    // scene.traverse((mes: any) => {
    //   const isBuildingLayer = mes?.name === 'building';
    //   const isModelLayer = mes.layertype === 'modelLayer';
    //   const isWater = mes?.name === '水系';

    //   if ((isBuildingLayer || isModelLayer || isWater) && mes.material) {
    //     // 处理建筑层的子对象
    //     if (isBuildingLayer && mes.children && mes.children.length > 0) {
    //       mes.children.forEach((child: any) => {
    //         if (!child.material) return;

    //         if (Array.isArray(child.material)) {
    //           child.material.forEach((m: any) => {
    //             if (m && m.envMap) {
    //               m.envMap = null;
    //               m.needsUpdate = true;
    //               buildingCount++;
    //             }
    //           });
    //         } else {
    //           if (child.material.envMap) {
    //             child.material.envMap = null;
    //             child.material.needsUpdate = true;
    //             buildingCount++;
    //           }
    //         }
    //       });
    //     }

    //     // 处理单个材质
    //     if (mes.material && mes.material.envMap) {
    //       mes.material.envMap = null;
    //       mes.material.needsUpdate = true;
    //       if (isModelLayer) {
    //         buildingCount++;
    //       } else if (isWater) {
    //         waterCount++;
    //       }
    //     }

    //     // 处理材质数组
    //     if (Array.isArray(mes.material)) {
    //       mes.material.forEach((mat: any) => {
    //         if (mat && mat.envMap) {
    //           mat.envMap = null;
    //           mat.needsUpdate = true;
    //           if (isModelLayer) {
    //             buildingCount++;
    //           } else if (isWater) {
    //             waterCount++;
    //           }
    //         }
    //       });
    //     }
    //   }
    // });
  }
}
