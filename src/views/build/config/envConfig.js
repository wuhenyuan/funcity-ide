/*
 * @Author: Su
 * @Date: 2023-11-10 10:47:02
 * @LastEditTime: 2023-11-10 16:25:42
 * @LastEditors: su
 * @Description: 场景设置
 * @FilePath: \funcity-ide\src\views\build\config\envConfig.js
 */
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
