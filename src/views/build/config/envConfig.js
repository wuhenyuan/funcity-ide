/*
 * @Author: Su
 * @Date: 2023-11-10 10:47:02
 * @LastEditTime: 2023-11-20 10:51:30
 * @LastEditors: su
 * @Description: 场景设置
 * @FilePath: \funcity-ide\src\views\build\config\envConfig.js
 */
const { VITE_APP_MINIO_DEFAULT_PREFIX } = getAllEnv();
const staticSourceUrl = `${VITE_APP_MINIO_DEFAULT_PREFIX}assets/scene`;
// 外部场景字典
export const sceneConfig = {
  // 有向光
  dirctionLight: {
    dirctionX: 1,
    dirctionY: 0,
    dirctionZ: -1,
    color: 'rgb(255,255,255)'
  },
  // 阴影
  shadow: {
    enable: true,
    quality: '高',
    color: 'rgb(255,255,255)',
    opacity: 1,
    blurOffset: 1
  },
  // 环境光
  ambient: {
    HDR: '',
    hue: 1, // 色相-1 1 step：0.001
    saturability: 0, // 饱和度 -1 1 step：0.001
    brightness: 0, // 明度 v
    exposure: 0, // 曝光
    orientation: 0, // 方向
    quality: '普通'
  },
  // 天空盒
  skybox: {
    enable: true,
    mode: 1,
    level: 0,
    brightness: 0
  }
};
// 外部特效字典
export const specialEffectsConfig = {
  enable: true, // 是否开启后处理
  antialias: {
    enable: true, // 是否开启FXAA后处理
    taa: true // 是否开启taa后处理
  },
  ssr: {
    enable: true // 是否开启屏幕空间反射
  },
  ssao: {
    enable: true, // 是否开启环境光遮蔽
    bias: 0.03, // 阴影偏移值，越大，阴影就越清晰，0.05 - 1
    radius: 0.08, // 遮蔽半径，越大，阴影就越清晰， 0.05 - 1
    intensity: 1.5 // 强度因子， 0.1 - 5
  },
  sharpen: {
    enable: false, // 是否开启锐化
    factor: 0.2 // 强度因子，0 - 1
  },
  bloom: {
    enable: true, // 是否开启泛光
    factor: 1, // 强度因子 0.1 - 5
    threshold: 0, // 最小阈值（亮度低于阈值的区域不发光） 0 - 1
    radius: 1 // 泛光半径 0.1 - 4
  },
  outline: {
    enable: true // 是否开启高亮后处理
  }
};
// 视角漫游tab页的数据类型
export const viewsConfig = {
  isAutoRotate: false, // 自动旋转
  zoom: [0, 18], // 缩放
  isRotate: true, // 旋转角限制
  maxPitch: 90, // 俯仰角
  minExtent: [0, -90], // 最小坐标
  maxExtend: [180, 90], // 最大坐标
  roamGap: 5, // 漫游间隔 单位s
  flyTime: 1, // 飞行时间 单位s
  // 视角漫游列表
  roams: []
};
// 场景效果-场景
export const environment = {
  // 灯光
  lights: [
    {
      index: '4dd07431-99e4-4dd8-9393-073c52705685', // uuid
      tabsName: '灯光1', // tab名称
      show: true, // 启用
      type: 'spotLight', // 类型
      intensity: 1, // 强度
      color: `rgba(255,255,255,1)`, // 颜色
      skyColor: `rgba(255,255,255,1)`, // 天空颜色
      groundColor: `rgba(255,255,255,1)`, // 地面颜色
      distance: 3000, // 距离
      rotateY: -180, // 旋转角
      rotateX: -50, // 俯仰角
      angle: 60, // 聚光灯最大范围
      position: [1000, 1000, 1000], // 灯光起点位置
      target: [0, 0, 0], // 灯光焦点位置
      isFllowCamera: false, // 是否跟随相机(点光源)
      isCastShadow: true, // 灯光投影
      bias: 0.0001, // 偏移
      mapSize: '2048,2048', // 质量
      radius: 100, // 半径
      focus: 1, // 聚焦
      isHelper: false // 默认添加辅助线
    },
    {
      index: '43635eb4-3d1e-4023-8ab3-8a32f6dacdd1', // uuid
      tabsName: '灯光2', // tab名称
      show: true, // 启用
      type: 'directionalLight', // 类型
      intensity: 0.2, // 强度
      color: `rgba(255,255,255,1)`, // 颜色
      skyColor: `rgba(255,255,255,1)`, // 天空颜色
      groundColor: `rgba(255,255,255,1)`, // 地面颜色
      distance: 1000, // 距离
      rotateY: -45, // 旋转角
      rotateX: -45, // 俯仰角
      angle: 60, // 聚光灯最大范围
      position: [1000, 1000, 1000], // 灯光起点位置
      shadowArea: 512,
      target: [0, 0, 0], // 灯光焦点位置
      isFllowCamera: false, // 是否跟随相机(点光源)
      isCastShadow: false, // 灯光投影
      bias: 0.0001, // 偏移
      mapSize: '2048,2048', // 质量
      radius: 100, // 半径
      focus: 1, // 聚焦
      isHelper: false // 默认添加辅助线
    },
    {
      index: 'c895b298-bbb7-40a1-b7d0-5df166535e3f',
      tabsName: '灯光3',
      show: true, // 启用
      type: 'ambientLight',
      intensity: 0.8,
      color: `rgba(255,255,255,1)`,
      skyColor: `rgba(255,255,255,1)`, // 天空颜色
      groundColor: `rgba(255,255,255,1)`, // 地面颜色
      distance: 1000,
      rotateY: -180, // 旋转角
      rotateX: -50, // 俯仰角
      angle: 60, // 聚光灯最大范围
      position: [1000, 1000, 1000], // 灯光起点位置
      target: [0, 0, 0], // 灯光焦点位置
      isFllowCamera: false, // 是否跟随相机(点光源)
      isCastShadow: true, // 灯光投影
      bias: 0.0001, // 偏移
      mapSize: '2048,2048', // 质量
      focus: 1, // 聚焦
      radius: 100, // 半径
      isHelper: false // 默认添加辅助线
    }
  ],
  // 雾化
  fog: {
    isOpen: false,
    color: 'rgba(210,210,210,1)',
    near: 1,
    far: 10000
  },
  // 云
  skyCloud: {
    isOpen: false,
    type: 'sky',
    skyType: 'dynamic', // 动态云
    cloudType: 1, // 0: 高层云 1: 双层云 2：积云 3：积雨云
    cloudy: 0.52, // 云层密度 范围[0, 1]
    speed: 0.04, // 速度 风速 范围[0, 1]
    angle: 0, // 风向角度 范围[0, 360]
    enableSunLight: true, // 是否启用太阳光
    enableCloud: true, // 是否启用云效果
    time: 9.5, // 时间（单位时） 范围[0, 24]
    exposure: 1, // 曝光等级
    height: 1500, // 云层高度
    thickness: 0.8 // 云厚度 范围[0, 10]
  },
  // 渲染器
  renderer: {
    envType: 'neutral', // 全局环境贴图类型 hdr, neutral, none
    envHdr: '', // hdr类型
    shadowEnabled: true, // 是否开启阴影
    exposure: 1 // 色调映射的曝光级别
  },
  // 后处理（泛光，抗锯齿，gamma校正等）(未完善)
  postProcessing: {
    enabled: true, // 是否开启后处理

    ssrEnabled: false, // 是否开启环境反射
    ssrDistance: 0, // 最大距离
    ssrThickness: 0, // 环境反射厚度

    ssaoEnabled: false, //  全局投影
    ssaoRadius: 5, // 全局投影半径
    // ssaoIntensity: 10, // 全局投影强度
    // ssaoQuality: 0.5, // 全局投影质量
    ssaoMinDistance: 0.001, // 全局投影最小距离
    ssaoMaxDistance: 10, // 全局投影最大距离

    // grainEnabled: false, // 胶片颗粒
    // grainIntensity: 0.2, // 胶片颗粒强度

    dofEnabled: false, // 开启景深模糊
    dofFocus: 50.0, // 景深焦距
    dofAperture: 0.025, // 景深孔径
    dofMaxblur: 0.01, // 景深最大模糊程度

    // edgeBlurEnalbed: false, // 边角模糊是否开启
    // edgeBlurRadius: 0.2, // 模糊范围
    // edgeBlurIntensity: 1, // 模糊强度

    // sharpenEnabled: false, // 锐化
    // sharpenIntensity: 0.1, // 锐化程度

    // chromaticAberrationEnabled: false, // 色差
    // chromaticAberrationIntensity: 0.2, // 强度

    unrealBloomEnabled: false, // 是否开启泛光
    bloomStrength: 5, // 泛光强度
    bloomRadius: 0, // 泛光半径
    bloomThreshold: 0.3, // 泛光线性衰减

    // toneMappingEnabled: false, // 色调
    // toneMappingBrightness: 0, // 亮度
    // toneMappingContrast: 0, // 对比度
    // toneMappingHue: 0, // 色相
    // toneMappingSaturation: 0, // 饱和度

    lutEnabled: false, // lut滤镜是否开启
    lutIntensity: 1, // lut强度
    lutType: 'Lenox 340', // lut滤镜类型
    lutUrl: `${staticSourceUrl}/lut`, // lut默认路径

    smaaEnabled: true, // smaa抗锯齿

    // 未使用
    outlineEnabled: false, // 是否开启外轮廓高亮
    gammaEnabled: false // 是否开启颜色校正
  },
  // 空间特效
  spaceEffect: [
    // {
    //   index: 'ecf4909d-f663-4949-8f1e-a85ac4f6f281', // uuid
    //   tabsName: '特效1', // tab名称
    //   show: false, // 启用
    //   type: '', // 类型
    //   offsetX: 0, // 偏移X
    //   offsetY: 0, // 偏移Y
    //   offsetZ: 0, // 偏移Z
    //   radius: 100, // 半径
    //   minHeight: 0, // 最小高度
    //   maxHeight: 500, // 最大高度
    //   size: 10, // 尺寸
    //   density: 50, // 密度
    //   direction: 0, // 方向
    //   color: 'rgba(255, 255, 255, 1)', // 颜色
    //   brightness: 1, // 亮度
    //   lineWidth: 0.5, // 线宽
    //   scale: 1, // 个体缩放
    //   speed: 2, // 速度
    //   interval: 2, // 间隔
    //   minViewDistance: 0, // 最小可视距离
    //   maxViewDistance: 2000 // 最大可视距离
    // }
  ]
};
