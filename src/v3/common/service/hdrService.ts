import { defineService, Service } from '../../core/service';
import type { Engine } from '../../core/engine.ts';
import { Scene, WebGLCubeRenderTarget, EquirectangularReflectionMapping, CubeCamera } from 'three';
import { useRenderer, useScene } from '../../core/plugins/maptalksPlugin.ts';
import { resourceLoader } from '../../core/resource/resourceLoader';
import * as THREE from 'three';
import { TextureRes, ColorTextureRes } from '../../core/resource/definitions/textureRes';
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

  setThreeHdr(config: any) {
    const { HDR } = config;
    console.log('HdrService.setThreeHdr 被调用，配置:', config, 'HDR:', HDR);

    const scene = useScene();
    if (!scene) {
      console.warn('HdrService: 场景未准备好，无法设置 HDR');
      return;
    }
    if (scene.envMap) {
      // 释放资源
      scene.envMap.dispose();
    }
    if (!HDR) {
      console.log('HdrService: HDR 配置为空，清除环境贴图');
      scene.envMap = null;
      // children[0].name
      //   scene.traverse((mes) => {
      //     if (mes.layertype === 'modelLayer' || mes.name === '水系') {
      //       mes.material.envMap = null;
      //     }
      //   });
      return;
    }
    // 根据类型添加hdr
    const isHdr = HDR.slice(HDR.length - 3, HDR.length) === 'hdr';
    if (this.cubeRenderTarget) {
      this.cubeRenderTarget.dispose();
      this.cubeRenderTarget = null;
    }
    if (isHdr) {
      // 加载HDR环境贴图
      console.log('HdrService: 开始加载 HDR 文件:', HDR);
      resourceLoader
        .load(HDR, ColorTextureRes)
        .instance()
        .then((texture) => {
          console.log('HdrService: HDR 文件加载成功:', texture);
          // 获取旋转后的纹理
          this.cubeRenderTarget = this.rotateHdr(useRenderer(), texture, {
            x: -Math.PI / 2,
            y: 0,
            z: 0
          });
          const envMap = this.cubeRenderTarget.texture;
          scene.envMap = envMap;
          HdrService.testHdr(envMap, scene);
          scene.traverse((mes) => {
            const isBuildingLayer = mes?.name === 'building';
            const isModelLayerType = mes?.layertype === 'modelLayer';
            const isWater = mes?.name === '水系';
            if (!(isBuildingLayer || isModelLayerType || isWater)) return;
            if (isBuildingLayer && mes.children && mes.children.length > 0) {
              mes.children.forEach((child: any) => {
                if (!child.material) return;

                if (Array.isArray(child.material)) {
                  child.material.forEach((m: any) => {
                    if (m) m.envMap = envMap;
                  });
                } else {
                  child.material.envMap = envMap;
                }
              });
            }
            if (isModelLayerType || isWater) {
              if (!mes.material) return;

              if (Array.isArray(mes.material)) {
                mes.material.forEach((m: any) => {
                  if (m) m.envMap = envMap;
                });
              } else {
                mes.material.envMap = envMap;
                if (mes.material.envMapIntensity === undefined) {
                  mes.material.envMapIntensity = 1.0;
                }
                mes.material.needsUpdate = true;
              }
              if (Array.isArray(mes.material)) {
                mes.material.forEach((mat: any) => {
                  if (mat && mat.envMap !== undefined) {
                    mat.envMap = envMap;
                    if (mat.envMapIntensity === undefined) {
                      mat.envMapIntensity = 1.0;
                    }
                    mat.needsUpdate = true;
                  }
                });
              }
            }
          });
        });
    } else {
      // 加载 HDR 贴图
      resourceLoader
        .load(HDR, TextureRes)
        .instance()
        .then((texture) => {
          // 获取旋转后的纹理
          this.cubeRenderTarget = this.rotateHdr(useRenderer(), texture, {
            x: -Math.PI / 2,
            y: 0,
            z: 0
          });
          const rotatedHDRTexture = this.cubeRenderTarget.texture;
          scene.envMap = rotatedHDRTexture;
          scene.traverse((mes: any) => {
            if (mes.layertype === 'modelLayer' || mes.name === '水系') {
              if (mes.material) {
                // 处理单个材质
                if (mes.material.envMap !== undefined) {
                  mes.material.envMap = rotatedHDRTexture;
                  // 如果还没有设置 envMapIntensity，设置默认值 1.0
                  if (mes.material.envMapIntensity === undefined) {
                    mes.material.envMapIntensity = 1.0;
                  }
                  mes.material.needsUpdate = true;
                }
                // 处理材质数组
                if (Array.isArray(mes.material)) {
                  mes.material.forEach((mat: any) => {
                    if (mat && mat.envMap !== undefined) {
                      mat.envMap = rotatedHDRTexture;
                      if (mat.envMapIntensity === undefined) {
                        mat.envMapIntensity = 1.0;
                      }
                      mat.needsUpdate = true;
                    }
                  });
                }
              }
            }
          });
        });
    }
  }
  static testHdr(envMap: any, scene: any) {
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
    const scene = useScene();
    if (!scene) {
      console.warn('HdrService: 场景未准备好，无法设置建筑和水系 HDR 强度');
      return;
    }

    let buildingCount = 0;
    let waterCount = 0;
    scene.traverse((mes: any) => {
      const isModelLayer = mes.layertype === 'modelLayer';
      const isWater = mes?.name === '水系';

      if ((isModelLayer || isWater) && mes.material) {
        // 处理单个材质
        if (mes.material && mes.material.envMap) {
          // 如果材质有 envMap，就设置 envMapIntensity（即使之前没有这个属性）
          mes.material.envMapIntensity = intensity;
          mes.material.needsUpdate = true; // 确保材质更新
          if (isModelLayer) {
            buildingCount++;
          } else if (isWater) {
            waterCount++;
          }
        }
        // 处理材质数组
        if (Array.isArray(mes.material)) {
          mes.material.forEach((mat: any) => {
            if (mat && mat.envMap) {
              mat.envMapIntensity = intensity;
              mat.needsUpdate = true; // 确保材质更新
              if (isModelLayer) {
                buildingCount++;
              } else if (isWater) {
                waterCount++;
              }
            }
          });
        }
      }
    });

    console.log(`HdrService: 已更新 ${buildingCount} 个建筑材质和 ${waterCount} 个水系材质的 HDR 强度为 ${intensity}`);
  }
}
