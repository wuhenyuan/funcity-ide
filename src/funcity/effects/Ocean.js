/* eslint-disable import/extensions */
/* eslint-disable no-multi-assign */
/* eslint-disable no-param-reassign */
import earcut from 'earcut';
import * as maptalks from 'maptalks';
import { BaseObject } from 'maptalks.three';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { PMREMGenerator } from 'three';
import * as BufferGeometryUtils from '../lib/examples/jsm/utils/BufferGeometryUtils.js';
import { setMinioUrl } from '../config/index.js';
import * as THREE from '../lib/three144.js';
import MeshWaterMaterial from '../lib/materials/MeshWaterMaterial.js';
import waterMap from '../../assets/texture/water3.png';
import waterNormal from '../../assets/texture/waterNormal1.jpg';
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
function loadHDREnvMap(renderer, path) {
  return new Promise((resolve, reject) => {
    const pmremGenerator = new PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();

    new RGBELoader().setDataType(THREE.HalfFloatType).load(
      path,
      (texture) => {
        // const envMap = pmremGenerator.fromEquirectangular(texture).texture;
        // pmremGenerator.dispose();
        texture.mapping = THREE.EquirectangularReflectionMapping;
        texture.magFilter = THREE.LinearFilter;

        const rt = pmremGenerator.fromEquirectangular(texture);
        const envMap = rt.texture;
        // resolve({ envMap, renderTarget: rt });
        texture.dispose();
        texture.source.data = null;
        resolve(envMap);
      },
      undefined,
      reject
    );
  });
}
/**
 * Ocean 类用于创建、配置和管理水体效果。该类支持根据 GeoJSON 数据生成水体几何，并通过多种选项自定义水体的视觉效果，包括颜色、透明度、流动速度等。
 */
class Ocean extends BaseObject {
  /**
   * 创建一个 Ocean 实例。
   * @param {Object} geojson - GeoJSON 数据，用于定义水体的形状和位置。
   * @param {Object} options - 配置选项，用于自定义水体的外观和行为。支持的选项包括：
   * @param {Object} options.options - 具体的水体配置选项：
   * @param {string} [options.options.altitudeAddkey='无'] - 加字段，跟拔高设置一样，默认为 '无'。
   * @param {number} [options.options.altitude=0] - 离地高度，默认为 0。
   * @param {number} [options.options.waterSpeed=0.2] - 水体速度，取值范围 0-1，默认为 0.2。
   * @param {number} [options.options.waterDirection=0] - 水体方向，取值范围 0-360（单位度），默认为 0。
   * @param {string} [options.options.waterColor='rgb(40,180,233)'] - 水体基础色，默认为 'rgb(40,180,233)'。
   * @param {string} [options.options.reflectionNormal=''] - 反射法线纹理地址，默认为空字符串。
   * @param {string} [options.options.refractionNormal=''] - 折射法线纹理地址，默认为空字符串。
   * @param {string} [options.options.reflectionMap=''] - 反射纹理（环境贴图），默认为空字符串。
   * @param {string} [options.options.refractionMap=''] - 折射纹理（环境贴图），默认为空字符串。
   * @param {Array<number>} [options.center=[]] - 水体的中心，默认为空数组。
   * @param {Object} viewer - funcity.viewer 视图对象，用于将水体添加到地图中。
   * @param {string} id - 用于标识该水体实例的唯一 ID。
   */
  constructor(geojson, options, viewer, id) {
    options = maptalks.Util.extend({}, OPTIONS, options, { viewer });
    if (!geojson) {
      throw new Error('no water data!');
    }
    super();
    // Initialize internal configuration
    // https://github.com/maptalks/maptalks.three/blob/1e45f5238f500225ada1deb09b8bab18c1b52cf2/src/BaseObject.js#L135
    this._initOptions(options);
    this.viewer = viewer;
    // 获取 three.js 图层
    const layer = viewer.threeLayer;
    this._isEnabled = false;
    // 将中心点坐标转换为三维向量
    const centerPt = layer.coordinateToVector3(this.options.center);
    // 1.将 GeoJSON 数据转换为几何对象
    const polygons = maptalks.GeoJSON.toGeometry(geojson);
    // 合并多个几何体
    const geometryMerged = Ocean.mergeGeometries(polygons, layer, centerPt);
    // 创建水体对象c
    const water = this.createWater(geometryMerged, options);
    // 创建一个组来容纳水体对象
    this._createGroup();
    // 设置水体对象的名称
    water.name = '水系';
    // 将选项数据存储在水体对象的userData中，以便后续访问
    water.userData = options;
    // 将水体对象保存为实例属性
    this.water = water;
    // 设置3D对象的名称为'ocean'
    this.getObject3d().name = 'ocean';
    // 设置3D对象的自定义ID
    this.getObject3d().cid = id;
    // 将水体对象添加到3D对象中
    this.getObject3d().add(water);
    // 注册更新函数到 AnimationManager
    // 从选项中获取高度值
    const { altitude } = options.options;
    // 将高度值转换为三维坐标系中的 z 值
    const z = layer.altitudeToVector3(altitude, altitude).x;
    // 设置 3D 对象的位置
    // centerPt.x 和 centerPt.y 分别表示中心点的 x 和 y 坐标
    // z || 0 表示如果 z 值存在则使用 z，否则默认为 0
    this.getObject3d().position.set(centerPt.x, centerPt.y, z || 0);
    // 在构造函数的末尾添加这几行
    this.clock = new THREE.Clock(); // 添加一个时钟对象
    // 检查渲染器
    const renderer = viewer.threeLayer.getThreeRenderer();
    if (!renderer) {
      console.warn('无法获取有效的 Three.js 渲染器，环境贴图可能无法正确加载');
    }
    // 加载环境贴图
    this.loadEnvironmentMap({
      path: 'http://10.0.3.243:60034/version-test/cityScene/1407970245/ddfa5f0b-e270-4fe1-84c1-13ec033717f2.hdr',
      // path: 'http://10.0.3.243:60034/version-test/assets/scene/water/environment.hdr',
      environmentIntensity: 1
    });
  }

  updateEnvMap(newEnvMap) {
    this.waterMaterial.envMap = newEnvMap;
    this.waterMaterial.needsUpdate = true;
  }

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

  createWater(geometry, opts) {
    // 从opts.options中解构出所有参数
    const {
      waveDensity, // 波浪密度
      waveDepth, // 波浪深度
      baseStrength, // 基础贴图强度
      waterSpeed, // 水体速度
      waterDirection, // 水体方向
      waterColor, // 水体颜色
      reflectionNormal, // 反射法线纹理地址
      reflectionMap // 基础贴图
    } = opts.options;

    // 初始化纹理加载器
    const textureLoader = new THREE.TextureLoader();

    // 初始化水体材质
    this.waterMaterial = new MeshWaterMaterial(
      {
        map: textureLoader.load(waterMap),
        normalMap: textureLoader.load(waterNormal)
      },
      this.viewer
    );

    const waters = new THREE.Mesh(geometry, this.waterMaterial);

    // 设置法线贴图和基础贴图的重复模式
    Ocean.setWrapRepeat(this.waterMaterial.normalMap);
    Ocean.setWrapRepeat(this.waterMaterial.map);

    // 加载基础反射贴图
    if (reflectionMap) {
      const tReflectionMap = this.loadTexture(reflectionMap);
      this.waterMaterial.map = tReflectionMap;
    }

    // 设置水体颜色，处理颜色的默认值
    const newWaterColor = waterColor !== undefined ? waterColor : [0.21, 0.21, 0.21, 1];
    this.setWaterColor(newWaterColor);

    // 设置波浪密度和深度，处理默认值
    const newWaveDensity = waveDensity !== undefined ? waveDensity : 0.03;
    this.waterMaterial.normalMap.repeat.set(newWaveDensity, newWaveDensity);

    const newWaveDepth = waveDepth !== undefined ? waveDepth : 1;
    this.waterMaterial.normalScale.set(newWaveDepth, newWaveDepth);

    // 设置基础贴图强度
    const newBaseStrength = baseStrength !== undefined ? baseStrength : 1;
    this.waterMaterial.map.repeat.set(newBaseStrength, newBaseStrength);

    // 加载并设置反射法线贴图
    if (reflectionNormal) {
      const nMap0 = this.loadTexture(reflectionNormal);
      this.waterMaterial.normalMap = nMap0;
    }

    // 设置水体方向，处理默认值
    const newWaterDirection = waterDirection !== undefined ? waterDirection : 180;
    this.setWaterDirection(newWaterDirection);

    // 设置水体流速，处理默认值
    const newWaterSpeed = waterSpeed !== undefined ? waterSpeed : 0.003;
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
  loadTexture(url) {
    const textureLoader = new THREE.TextureLoader();
    const texture = textureLoader.load(setMinioUrl(url, this.viewer.baseUrl));
    Ocean.setWrapRepeat(texture);
    return texture;
  }

  // 设置水体颜色
  setWaterColor(waterColor) {
    const newColor = new THREE.Color(waterColor);
    this.waterMaterial.setRampColor(newColor);
    this.waterMaterial.needsUpdate = true;
  }

  // 设置水体方向
  setWaterDirection(waterDirection) {
    const radian = THREE.MathUtils.degToRad(waterDirection);
    this.waterMaterial.normalMap.rotation = radian;
  }

  // 设置水体流速
  setWaterSpeed(waterSpeed) {
    const plugins = this.waterMaterial._pluginManager._activePlugins;
    const waterElements = plugins.find((element) => element.name === 'WaterFlowPlugin');
    if (waterElements) {
      waterElements._speed = waterSpeed;
    }
  }

  // createWater(geometry, opts) {
  //   // 从opts.options中解构出水体效果所需的各种参数
  //   const {
  //     waveDensity, // 波浪密度
  //     waveDepth, // 波浪深度
  //     baseStrength, // 基础贴图强度
  //     waterSpeed, // 水体速度，取值范围，0-1
  //     waterDirection, // 水体方向，取值范围，0-360，单位度
  //     waterColor, // 水体基础色，归一化的4位数组 颜色叠加
  //     reflectionNormal, // 反射法线纹理地址 法相图
  //     reflectionMap // 基础贴图
  //   } = opts.options;
  //   window.opts = opts;
  //   const textureLoader = new THREE.TextureLoader();
  //   this.waterMaterial = new MeshWaterMaterial(
  //     {
  //       map: textureLoader.load(waterMap),
  //       normalMap: textureLoader.load(waterNormal)
  //     },
  //     this.viewer
  //   );

  //   const waters = new THREE.Mesh(geometry, this.waterMaterial);
  //   // 设置水流缩放
  //   waters.material = this.waterMaterial;
  //   // 法线贴图
  //   waters.material.normalMap.wrapS = THREE.RepeatWrapping;
  //   waters.material.normalMap.wrapT = THREE.RepeatWrapping;
  //   waters.material.map.wrapS = THREE.RepeatWrapping;
  //   waters.material.map.wrapT = THREE.RepeatWrapping;
  //   // 基础贴图
  //   let tReflectionMap = null;
  //   if (reflectionMap) {
  //     tReflectionMap = textureLoader.load(setMinioUrl(reflectionMap, this.viewer.baseUrl));
  //     tReflectionMap.wrapS = THREE.RepeatWrapping;
  //     tReflectionMap.wrapT = THREE.RepeatWrapping;
  //     this.waterMaterial.map = tReflectionMap;
  //   }
  //   // 颜色缓存处理
  //   if (waterColor) {
  //     const newColor =
  //       waterColor !== undefined ? new THREE.Color(waterColor) : new THREE.Color(0x353535);
  //     this.waterMaterial.setRampColor(newColor);
  //     this.waterMaterial.needsUpdate = true;
  //   }
  //   // 波浪密度
  //   if (waveDensity) {
  //     const nwewaveDensity = waveDensity !== undefined ? waveDensity : 0.03;
  //     this.waterMaterial.normalMap.repeat.set(nwewaveDensity, nwewaveDensity);
  //   }
  //   // 波浪密度
  //   if (waveDepth) {
  //     const nwewaveDepth = waveDepth !== undefined ? waveDepth : 1;
  //     this.waterMaterial.normalScale.set(nwewaveDepth, nwewaveDepth);
  //   }
  //   // 波浪密度
  //   if (baseStrength) {
  //     const newbaseStrength = baseStrength !== undefined ? baseStrength : 1;
  //     this.waterMaterial.map.repeat.set(newbaseStrength, newbaseStrength);
  //   }
  //   let nMap0 = null;
  //   // 凹凸法线贴图
  //   if (reflectionNormal) {
  //     nMap0 = textureLoader.load(setMinioUrl(reflectionNormal, this.viewer.baseUrl));
  //     nMap0.wrapS = THREE.RepeatWrapping;
  //     nMap0.wrapT = THREE.RepeatWrapping;
  //     this.waterMaterial.normalMap = nMap0;
  //   }
  //   // 方向
  //   if (waterDirection) {
  //     const newwaterDirection = waterDirection !== undefined ? waterDirection : 180;
  //     const radian = THREE.MathUtils.degToRad(newwaterDirection);
  //     this.waterMaterial.normalMap.rotation = radian;
  //     // this.water.material.needsUpdate = true;
  //   }
  //   if (waterSpeed) {
  //     const newwaterSpeed = waterSpeed !== undefined ? waterSpeed : 0.003;
  //     const plugins = this.waterMaterial._pluginManager._activePlugins;
  //     const waterElements = plugins.find((element) => element.name === 'WaterFlowPlugin');
  //     waterElements._speed = newwaterSpeed;
  //   }
  //   return waters;
  // }

  loadEnvironmentMap(envMapConfig) {
    const { path, environmentIntensity } = envMapConfig;
    loadHDREnvMap(this.viewer.threeLayer.getThreeRenderer(), path)
      .then((envMap) => {
        // 更新水材质的环境贴图
        if (this.water && this.water.material) {
          this.water.material.envMap = envMap;
          this.water.material.envMapIntensity =
            environmentIntensity !== undefined ? environmentIntensity : 1;
          this.water.material.needsUpdate = true;
        }
      })
      .catch((error) => {
        console.error('加载 HDR 环境贴图时出错:', error);
      });
  }

  _animation() {
    const plugins = this.waterMaterial._pluginManager._activePlugins;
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

  /**
   * 设置水体的流动方向。
   * @param {THREE.Material} material - 水体的材质对象。
   * @param {number} value - 以度数表示的流动方向。
   */
  setWaterFlowDirection(angle) {
    if (this.water && this.water.material instanceof MeshWaterMaterial) {
      const radian = THREE.MathUtils.degToRad(angle);
      this.water.material.normalMap.rotation = radian;
      this.water.material.needsUpdate = true;
    } else {
      console.warn('MeshWaterMaterial流速没有设置');
    }
  }

  /**
   * 设置水体的颜色
   * @param {number} value - 新的透明度值，范围为 0-1。
   */
  setColor(val) {
    this.water.material.setRampColor(val);
  }

  /**
   * @description 设置/获取水流速度
   * @param {number} value -流速
   */
  setFlowSpeed(value) {
    this.waterElement._speed = value;
  }

  /**
   * @description 设置/获取波浪密度
   * @param {number} value -流速
   */
  setwaveDensity(value) {
    this.water.material.normalMap.repeat.set(value, value);
  }

  /**
   * @description 设置/获取波浪深度
   * @param {number} value -流速
   */
  setwaveDepth(value) {
    this.water.material.normalScale.set(value, value);
  }

  /**
   * @description 设置/获取波浪深度
   * @param {number} value -流速
   */
  setbaseStrength(value) {
    this.water.material.map.repeat.set(value, value);
  }

  /**
   * 更新水体的属性，如颜色、透明度、流动速度等。
   * @param {string} key - 要更新的属性名称。
   * @param {*} value - 新的属性值。
   */
  update(key, value) {
    let texture = null;
    // const newTexture = null;
    const textureLoader = new THREE.TextureLoader();
    switch (key) {
      case 'waterSpeed':
        // 设置水流速度
        this.setFlowSpeed(value);
        break;
      case 'waterDirection':
        // 使用 setWaterFlowDirection 方法来设置水流方向
        this.setWaterFlowDirection(value);
        break;
      case 'waterColor':
        // 更新水体颜色
        this.setColor(new THREE.Color(value));
        break;
      case 'waveDensity':
        // 波浪密度
        this.setwaveDensity(value);
        break;
      case 'baseStrength':
        this.setbaseStrength(value);
        break;
      case 'reflectionMap':
        // 更新折射贴图
        texture = textureLoader.load(
          setMinioUrl(value, this.viewer.baseUrl),
          (newTexture) => {
            console.log('新贴图加载成功:', newTexture);
            this.water.material.map = newTexture; // 在贴图加载完成后才设置
            this.water.material.map.wrapS = THREE.RepeatWrapping;
            this.water.material.map.wrapT = THREE.RepeatWrapping;
          },
          undefined,
          (error) => {
            console.error('新贴图加载失败:', error);
          }
        );
        break;
      case 'waveDepth':
        this.setwaveDepth(value);
        break;
      case 'reflectionNormal':
        // 更新反射法线贴图
        texture = textureLoader.load(setMinioUrl(value, this.viewer.baseUrl));
        this.water.material.map.wrapS = THREE.RepeatWrapping;
        this.water.material.map.wrapT = THREE.RepeatWrapping;
        this.water.material.normalMap = texture;
        break;
      default:
        break;
    }
  }

  /**
   * 获取当前水体的材质对象。
   * @returns {THREE.Material} 水体的材质对象。
   */
  getSymbol() {
    return this.water.material;
  }

  /**
   * 设置水体的材质。
   * @param {THREE.Material} material - 新的材质对象。
   * @returns {Ocean} 当前实例，以支持链式调用。
   */
  setSymbol(material) {
    this.water.material = material;
    return this;
  }
}

export default Ocean;
