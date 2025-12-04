/* eslint-disable import/extensions */
/* eslint-disable no-multi-assign */
/* eslint-disable no-param-reassign */
import earcut from 'earcut';
import * as turf from '@turf/turf';
import * as maptalks from 'maptalks-gl';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { PMREMGenerator } from 'three';
import * as THREE from 'three';
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import MeshWaterMaterial from '../../material/MeshWaterMaterial.js';
import waterMap from '../../../../assets/texture/water3.png';
import waterNormal from '../../../../assets/texture/waterNormal1.jpg';
// import EnvManager from '../core/EnvManager.js';

import { EntityComponent } from '../../../core/component.ts';
import { GeoPositionComponent } from '../GeoPositionComponent.ts';
import { useMaptalks, useScene, useRenderer, useThreeLayer } from '../../../core/plugins/index.ts';

import { resourceLoader } from '../../../core/resource/resourceLoader.js';
import { TextureRes } from '../../../core/resource/definitions/textureRes.js';

// 定义水面效果的默认选项
const OPTIONS = {
  textureWidth: 512, // 纹理宽度
  textureHeight: 512, // 纹理高度
  sunColor: 0xffffff, // 太阳光颜色
  betaVersion: 0, // 测试版本号
  waterNormals: null, // 水面法线贴图
  side: THREE.DoubleSide, // 渲染双面
  depthTest: true, // 启用深度测试
  alpha: 0.5, // 透明度
  waterColor: '#15e8a9', // 水面颜色
  noiseScale: 0.1, // 噪声缩放
  interactive: false, // 是否可交互
  altitude: 0 // 高度
};

// 此函数用于将多边形转换为单个几何体
// 参数说明：
// polygon: 多边形对象或经纬度数组
// layer: 地图图层对象，用于坐标转换
// centerPt: 中心点，用于计算相对位置
function getSingleGeometry(polygon, layer, centerPt) {
  // if lnglats
  // 如果 polygon 是数组，将其转换为 maptalks.Polygon 对象
  if (Array.isArray(polygon)) {
    polygon = new maptalks.Polygon(polygon);
  }

  // 获取多边形的外壳
  const shell = polygon.getShell();
  // 获取多边形的内部孔洞
  const holes = polygon.getHoles();
  // 将外壳赋值给经纬度数组
  const lnglats = shell;
  // 初始化存储位置的数组
  const positions = [];
  // 初始化存储孔洞索引的数组src/funcity/effects/Ocean.js
  const holesIndices = [];
  // 初始化存储向量位置的数组
  const positionsV = [];
  // 遍历每个经纬度坐标
  lnglats.forEach((lnglat) => {
    // 将经纬度坐标转换为三维向量，并减去中心点
    const v = layer.coordinateToVector3(lnglat).sub(centerPt);
    // 将向量的 x, y, z 坐标添加到 positions 数组
    positions.push(v.x, v.y, v.z);
    // 将向量对象添加到 positionsV 数组
    positionsV.push(v);
  });
  if (holes && holes.length > 0) {
    holes.forEach((hole) => {
      holesIndices.push(positionsV.length);
      // eslint-disable-next-line sonarjs/no-identical-functions
      hole.forEach((lnglat) => {
        const v = layer.coordinateToVector3(lnglat).sub(centerPt);
        positions.push(v.x, v.y, v.z);
        positionsV.push(v);
      });
    });
  }
  // 如果存在孔洞，则使用 holesIndices，否则为 undefined
  const hole = holesIndices.length > 0 ? holesIndices : undefined;
  // 使用 earcut 算法进行三角剖分，生成面的索引数组
  // 参数说明：positions 为顶点坐标数组，hole 为孔洞索引，3 表示每个顶点的坐标数量
  const faces = earcut(positions, hole, 3);

  return {
    positionsV,
    faces
  };
}

// 计算几何体的UV坐标
function _calculateUVCoordinates(geometry) {
  // 创建最小和最大向量
  const min = new THREE.Vector3();
  const max = new THREE.Vector3();
  // 计算几何体的边界框
  geometry.computeBoundingBox();
  // 复制边界框的最小和最大值
  min.copy(geometry.boundingBox.min);
  max.copy(geometry.boundingBox.max);

  // 计算边界框的范围
  const range = new THREE.Vector3();
  range.subVectors(max, min);

  // 存储UV坐标的数组
  const uv = [];
  // 获取几何体的位置属性数组
  const positions = geometry.attributes.position.array;
  // 遍历所有顶点
  for (let i = 0; i < positions.length; i += 3) {
    // 计算相对位置
    const relativePos = new THREE.Vector3()
      .fromArray([positions[i], positions[i + 1], positions[i + 2]])
      .sub(min);
    // .divide(range);
    // 提取UV坐标
    const u = relativePos.x;
    const v = relativePos.y;
    // 将UV坐标添加到数组中
    uv.push(u, v);
  }

  geometry.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uv), 2));
}

/**
 * 获取海洋几何体
 *
 * 这个函数的作用是根据给定的多边形、图层和中心点创建海洋的几何体。
 * 它处理单个多边形或多个多边形的情况，生成适合渲染海洋表面的三维几何体。
 *
 * @param {maptalks.Polygon|maptalks.MultiPolygon} polygon - 表示海洋区域的多边形或多多边形
 * @param {maptalks.ThreeLayer} layer - maptalks的Three.js图层，用于坐标转换
 * @param {THREE.Vector3} centerPt - 几何体的中心点
 * @returns {THREE.BufferGeometry} 返回表示海洋的BufferGeometry对象
 */
function getOceanGeometry(polygon, layer, centerPt) {
  // 创建一个新的 BufferGeometry 对象来存储海洋的几何数据
  const geometry = new THREE.BufferGeometry();
  // 初始化一个数组来存储顶点位置
  let positions = [];
  // 初始化一个数组来存储面的索引
  let fcs = [];
  if (polygon instanceof maptalks.Polygon) {
    // 获取单个几何体的顶点位置和面索引
    const { positionsV, faces } = getSingleGeometry(polygon, layer, centerPt);
    // 将获取的顶点位置赋值给positions数组
    positions = positionsV;
    // 将获取的面索引赋值给fcs数组
    fcs = faces;
  } else {
    // 获取多边形的坐标数组
    const lnglats = polygon.getCoordinates();
    // 遍历每个子多边形
    for (let i = 0, len = lnglats.length; i < len; i += 1) {
      // 获取单个子多边形的顶点位置和面索引
      const { positionsV, faces } = getSingleGeometry(lnglats[i], layer, centerPt);
      // 如果不是第一个子多边形，需要调整面索引
      if (i > 0) {
        const LEN = positions.length;
        // eslint-disable-next-line no-shadow
        for (let i = 0, len = faces.length; i < len; i += 1) {
          // 调整面索引，使其与之前的顶点不冲突
          faces[i] += LEN;
        }
      }
      // 将当前子多边形的顶点位置添加到总的位置数组中
      positionsV.forEach((p) => {
        positions.push(p);
      });
      // 将当前子多边形的面索引添加到总的面索引数组中
      faces.forEach((f) => {
        fcs.push(f);
      });
    }
  }

  // 创建一个数组来存储顶点位置的平面坐标
  const ps = [];
  // 遍历positions数组，将每个顶点的x、y、z坐标添加到ps数组中
  positions.forEach((v) => {
    ps.push(v.x, v.y, v.z);
  });
  // 设置几何体的位置属性
  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(ps), 3));
  // 设置几何体的索引
  geometry.setIndex(fcs);
  // 计算顶点法线
  geometry.computeVertexNormals();

  // 计算 UV 坐标
  _calculateUVCoordinates(geometry);

  // 返回处理后的几何体
  return geometry;
}
// function loadHDREnvMap(renderer, path) {
//   return new Promise((resolve, reject) => {
//     const pmremGenerator = new PMREMGenerator(renderer);
//     pmremGenerator.compileEquirectangularShader();
//     // EnvManager
//     new RGBELoader().load(
//       path,
//       (texture: any) => {
//         const cubeRenderTarget = EnvManager.rotateHdr(renderer, texture, {
//           x: -Math.PI / 2,
//           y: 0,
//           z: 0
//         });
//         // const rotatedHDRTexture = this.cubeRenderTarget.texture;
//         const envMap = cubeRenderTarget.texture;
//         // 反转纹理
//         // texture.flipY = false; // 反转Y轴
//         // texture.mapping = THREE.EquirectangularReflectionMapping;
//         // texture.magFilter = THREE.LinearFilter;
//         // const rt = pmremGenerator.fromEquirectangular(texture);
//         // const envMap = rt.texture;
//         // texture.dispose();
//         // texture.source.data = null;
//         resolve(envMap);
//         texture.dispose();
//       },
//       undefined,
//       reject
//     );
//   });
// }
function turfCombineGeojson(geojson) {
  const flattened = turf.flatten(geojson);

  const dissolved = turf.dissolve(flattened);

  if (dissolved.features.length === 0) return null;

  if (dissolved.features.length === 1) {
    return dissolved.features[0];
  }

  const combined = turf.combine(dissolved);
  return combined.features[0];
}
/**
 * Ocean 类用于创建、配置和管理水体效果。该类支持根据 GeoJSON 数据生成水体几何，并通过多种选项自定义水体的视觉效果，包括颜色、透明度、流动速度等。
 */
class OceanComponent extends EntityComponent {
  mesh?: THREE.Mesh;
  waterMaterial?: MeshWaterMaterial;
  waterElement: any;

  async onStart() {
    const { jsonRes, jsonData } = this.entity;
    const options = jsonData;
    // const geojson = jsonRes;
    const geojson = await jsonRes?.instance();
    if (!geojson) {
      throw new Error('no water data!');
    }
    // Initialize internal configuration
    // https://github.com/maptalks/maptalks.three/blob/1e45f5238f500225ada1deb09b8bab18c1b52cf2/src/BaseObject.js#L135
    // 获取 three.js 图层
    // 将中心点坐标转换为三维向量

    let polygons = null;
    if (geojson.features.length < 1000) {
      const mergeGeojson = turfCombineGeojson(geojson);
      console.log('合并后的对象:', mergeGeojson);
      // 1.将 GeoJSON 数据转换为几何对象
      polygons = maptalks.GeoJSON.toGeometry([mergeGeojson]);
      console.log('合并后转出来的几何数量 polygons.length:', polygons.length);
    } else {
      polygons = maptalks.GeoJSON.toGeometry(geojson);
    }
    this.entity
      ?.ensure(GeoPositionComponent)
      .setCoordinate(this.entity.center, options.rightSideOptions.waterStyle.altitude + 300);
    // 合并多个几何体
    const geometryMerged = OceanComponent.mergeGeometries(
      polygons,
      useThreeLayer(),
      this.entity?.ensure(GeoPositionComponent).getVector3()
    );
    // 创建水体对象c
    const water = await this.createWater(geometryMerged, options);
    water.position.z = 0.1;
    // 创建一个组来容纳水体对象
    // 设置水体对象的名称
    water.name = '水系';
    // 将选项数据存储在水体对象的userData中，以便后续访问
    water.userData = options;
    // 将水体对象保存为实例属性
    this.mesh = water;

    // 将水体对象添加到3D对象中
    this.entity?.add(water);
  }

  //   updateEnvMap(newEnvMap) {
  //     this.waterMaterial?.envMap = newEnvMap;
  //     this.waterMaterial?.needsUpdate = true;
  //   }

  /**
   * 合并多个几何体
   * @param {Array} polygons - 多边形数组
   * @param {Object} layer - 图层对象
   * @param {Vector3} centerPt - 中心点坐标
   * @returns {BufferGeometry} 合并后的几何体
   */
  static mergeGeometries(polygons, layer, centerPt) {
    // 将每个多边形转换为海洋几何体
    const plyGeometries = polygons.map((polygon) => {
      return getOceanGeometry(polygon, layer, centerPt);
    });
    // 使用BufferGeometryUtils合并所有几何体
    return BufferGeometryUtils.mergeGeometries(plyGeometries);
  }

  async createWater(geometry, opts) {
    // 从opts.options中解构出所有参数
    const {
      waveDensity, // 波浪密度
      waveDepth, // 波浪深度
      baseStrength, // 基础贴图强度
      baseOpacity,
      speed, // 水体速度
      waterDirection, // 水体方向
      waterColor, // 水体颜色
      reflectionNormal, // 反射法线纹理地址
      reflectionMap // 基础贴图
    } = opts.rightSideOptions.waterStyle;
    // 初始化纹理加载器

    const map = await resourceLoader.load(waterMap, TextureRes).instance();
    const normalMap = await resourceLoader.load(waterNormal, TextureRes).instance();
    // 初始化水体材质
    this.waterMaterial = new MeshWaterMaterial(
      {
        // map: textureLoader.load(waterMap),
        // normalMap: textureLoader.load(waterNormal)
        map: map,
        normalMap: normalMap
      },
      { threeLayer: useThreeLayer(), map: useMaptalks() }
    );

    const waters = new THREE.Mesh(geometry, this.waterMaterial);
    const sceneConfig = useScene();
    if (sceneConfig.envMap) {
      this.waterMaterial.envMap = sceneConfig.envMap;
      this.waterMaterial.envMapIntensity = 1;
      // // this.water.material.envMapRotation = new THREE.Euler(Math.PI, 0, 0, 'XYZ');
      this.waterMaterial.needsUpdate = true;
    }
    // 设置法线贴图和基础贴图的重复模式
    OceanComponent.setWrapRepeat(this.waterMaterial.normalMap);
    OceanComponent.setWrapRepeat(this.waterMaterial.map);

    // 加载基础反射贴图
    if (reflectionMap) {
      const tReflectionMap = await this.loadTexture(reflectionMap);
      this.waterMaterial.map = tReflectionMap;
    }

    // 加载并设置反射法线贴图
    if (reflectionNormal) {
      const nMap0 = await this.loadTexture(reflectionNormal);
      this.waterMaterial.normalMap = nMap0;
    }
    // 设置水体颜色，处理颜色的默认值
    const newWaterColor = waterColor ?? [0.21, 0.21, 0.21, 1];
    this.setWaterColor(newWaterColor);

    // 设置波浪密度和深度，处理默认值
    const newWaveDensity = waveDensity / 100 ?? 2;
    this.waterMaterial?.normalMap.repeat.set(newWaveDensity, newWaveDensity);

    const newWaveDepth = waveDepth ?? 0.5;
    this.waterMaterial.normalScale.set(newWaveDepth, newWaveDepth);

    // 设置基础贴图强度
    const newBaseStrength = baseStrength ?? 1;
    this.waterMaterial.map.repeat.set(newBaseStrength, newBaseStrength);
    const newbaseOpacity = baseOpacity ?? 1;
    this.waterMaterial.transparent = true;
    this.waterMaterial.opacity = newbaseOpacity;
    // 设置水体方向，处理默认值
    const newWaterDirection = waterDirection ?? 180;
    this.setWaterDirection(newWaterDirection);

    // 设置水体流速，处理默认值
    const newWaterSpeed = speed / 1000 ?? 1;
    this.setWaterSpeed(newWaterSpeed);

    return waters;
  }

  // 设置贴图的重复模式
  static setWrapRepeat(texture) {
    if (texture) {
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
    }
  }

  // 加载纹理
  async loadTexture(url: string) {
    const texture = await resourceLoader.load(url, TextureRes).instance();
    // const texture = textureLoader.load(setMinioUrl(url, this.viewer.baseUrl));
    OceanComponent.setWrapRepeat(texture);
    return texture;
  }

  // 设置水体颜色
  setWaterColor(waterColor) {
    const newColor = new THREE.Color(waterColor);
    this.waterMaterial.setRampColor(newColor);
    this.waterMaterial.needsUpdate = true;
  }

  // 设置水体方向
  setWaterDirection(waterDirection: number) {
    const radian = THREE.MathUtils.degToRad(waterDirection);
    this.waterMaterial.normalMap.rotation = radian;
  }

  // 设置水体流速
  setWaterSpeed(waterSpeed: number) {
    const plugins = this.waterMaterial?._pluginManager._activePlugins;
    const waterElements = plugins.find((element) => element.name === 'WaterFlowPlugin');
    if (waterElements) {
      waterElements._speed = waterSpeed;
    }
  }

  //   loadEnvironmentMap(envMapConfig) {
  //     const { path, environmentIntensity } = envMapConfig;
  //     loadHDREnvMap(useRenderer(), path)
  //       .then((envMap) => {
  //         // 更新水材质的环境贴图
  //         if (this.mesh && this.mesh.material) {
  //           this.mesh.material.envMap = envMap;
  //           this.mesh.material.envMapIntensity = environmentIntensity ?? 1;
  //           // this.water.material.envMapRotation = new THREE.Euler(Math.PI, 0, 0, 'XYZ');
  //           this.mesh.material.needsUpdate = true;
  //         }
  //       })
  //       .catch((error) => {
  //         console.error('加载 HDR 环境贴图时出错:', error);
  //       });
  //   }

  onTick() {
    if (this.waterMaterial) {
      const plugins = this.waterMaterial?._pluginManager?._activePlugins;
      // 查找 name 为 'WaterFlowPlugin' 的插件
      this.waterElement = plugins.find((element) => element.name === 'WaterFlowPlugin');
      // 遍历每一个插件，调用它们的 animationLoop() 方法
      plugins.forEach((plugin) => {
        if (typeof plugin.animationLoop === 'function') {
          plugin.animationLoop();
          // 检查插件启用状态是否发生变化
          if (plugin.isEnabled !== plugin._oldIsEnabled) {
            plugin._oldIsEnabled = plugin.isEnabled;
            // 触发启用状态变化的观察者
            plugin.onEnabledChangedObservable();
            // 更新材质的定义
            plugin.prepareDefines(plugin._material.defines);
            // 释放材质资源
            plugin._material.dispose();
            // 标记材质需要更新
            plugin._material.needsUpdate = true;
          }
        } else {
          console.warn('插件没有 animationLoop 方法:', plugin);
        }
      });
    }
  }

  onDispose() {
    this.entity?.remove(this.mesh);
  }
}

export default OceanComponent;
