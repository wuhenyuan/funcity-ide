// import buildtop from '../../assets/images/map/top.jpg';
// import buildside from '../../assets/images/map/side.jpg';
// import buildside2 from '../../assets/images/map/side2.jpg';
// import buildside3 from '../../assets/images/map/side3.jpg';

import skycloud from '@/assets/texture/skycloud.png';

export const mapConfig = {
  center: [116.39105683, 39.9151731], // 默认位置 北京天安门
  zoom: 16,
  pitch: 45,
  bearing: -45,
  centerCross: true,
  attribution: false,
  zoomControl: false, // add zoom control
  scaleControl: false, // add scale control
  overviewControl: false, // add overview control
  lights: {
    directional: {
      direction: [-0.35, -0.35, -0.55],
      color: [1, 1, 1]
    },
    ambient: {
      resource: {
        url: ``,
        // url: `${window.location.origin}/hdr/syferfontein_6d_clear_1k.hdr`,
        prefilterCubeSize: 512
      },
      exposure: 1,
      hsv: [0, 0, 0],
      orientation: 0,
      luminance: 0
    }
  }
};

export const sceneConfig = {
  environment: {
    enable: false, // 是否开启环境天空盒绘制
    mode: 0, // 天空盒模式： 0: 氛围模式， 1: 实景模式
    level: 0, // 实景模式下的模糊级别，0-3
    brightness: 0 // 天空盒的明亮度，-1 - 1， 默认为0
  },
  shadow: {
    type: 'esm', // 阴影模式，固定为esm
    enable: true, // 是否开启
    quality: 'high', // 阴影质量，可选的值：high, medium, low
    opacity: 1, // 阴影的透明度，0 - 1
    color: [0, 0, 0], // 阴影的颜色，归一化三位rgb颜色值
    blurOffset: 1 // 阴影模糊偏移量，值越高阴影越模糊
  },
  weather: {
    enable: false,
    fog: {
      enable: true,
      start: 0.1,
      end: 300,
      color: [0.9, 0.9, 0.9]
    }
  },
  ground: {
    enable: false, // 是否开启地面绘制
    renderPlugin: {
      // 地面的绘制插件，取值范围 lit 或者 fill
      type: 'lit'
    },
    symbol: {
      ssr: true, // 是否开启ssr，屏幕空间反射
      material: {
        baseColorTexture: '',
        baseColorFactor: [0, 0, 0, 1],
        hsv: [0, 0, 0],
        baseColorIntensity: 1,
        contrast: 1,
        roughnessFactor: 1,
        metallicFactor: 0,
        normalTexture: '',
        uvScale: [0.1, 0.1],
        normalMapFactor: 1,
        emitColorFactor: 1,
        noiseTexture: ''
      }, // 如果绘制插件为lit，设置pbr材质
      polygonFill: [0, 0, 0, 1], // 四位归一化颜色值
      polygonOpacity: 1 // 透明度 0-1
    }
  },
  postProcess: {
    enable: true, // 是否开启后处理
    antialias: {
      enable: true, // 是否开启FXAA后处理
      taa: true // 是否开启taa后处理
    },
    ssr: {
      enable: false // 是否开启屏幕空间反射
    },
    ssao: {
      enable: false, // 是否开启屏幕空间环境光遮蔽
      bias: 0.03, // 阴影偏移值，越大，阴影就越清晰，0.05 - 1
      radius: 0.08, // 遮蔽半径，越大，阴影就越清晰， 0.05 - 1
      intensity: 1.5 // 强度因子， 0.1 - 5
    },
    sharpen: {
      enable: false, // 是否开启锐化
      factor: 0.2 // 强度因子，0 - 1
    },
    bloom: {
      enable: false, // 是否开启泛光
      factor: 5, // 强度因子 0.1 - 5
      threshold: 0.5, // 最小阈值（亮度低于阈值的区域不发光） 0 - 1
      radius: 1 // 泛光半径 0.1 - 4
    },
    outline: {
      enable: false // 是否开启高亮后处理
    }
  }
};

export const defaultStyle = {
  point: {
    filter: true,
    renderPlugin: {
      dataConfig: {
        type: 'point'
      },
      sceneConfig: {
        collision: true,
        fading: false,
        depthFunc: 'always'
      },
      type: 'icon'
    },
    symbol: {
      markerType: 'ellipse',
      markerFill: '#1bbc9b',
      markerHeight: 21,
      markerWidth: 21
    }
  },
  line: {
    filter: true,
    renderPlugin: {
      dataConfig: {
        type: 'line'
      },
      sceneConfig: {},
      type: 'line'
    },
    symbol: {
      lineColor: '#E2E2E2',
      lineOpacity: 1,
      lineWidth: 2
    }
  },
  polygon: {
    filter: true,
    renderPlugin: {
      dataConfig: {
        type: 'fill'
      },
      type: 'fill'
    },
    symbol: {
      polygonFill: '#577570'
    }
  }
};

export const LineGeojsonRightOptions = {
  // 多级设置 区间
  // zoomId: '0-22',
  maxZoom: 22,
  minZoom: 0,
  // 图层类型
  renderType: '普通线', // 普通线/3d围栏/管线/od线
  ftMaterialType: 'ripple',
  style: {
    // 透明度
    opacity: 1,
    // 离地高度
    altitude: 1,
    // 线宽
    lineWidth: 5,
    // 颜色
    color: '#fff',
    // 填充
    fill: null,
    // x轴缩放 -10~10
    repeatX: 1,
    // y轴缩放
    repeatY: 1,
    // 速度
    speed: 1,
    // 发光
    bloom: false
  },
  style_od: {
    altitude: 1,
    // 透明度
    opacity: 1,
    // 飞线高度
    height: 10,
    // 飞线段数
    curveNum: 20,
    // 线宽
    lineWidth: 1,
    // 颜色
    color: '#fff',
    // 填充
    odFill: null,
    // x轴缩放 -10~10
    repeatX: 1,
    // y轴缩放
    repeatY: 1,
    // 速度
    speed: 1,
    // 发光
    bloom: false,
    // 随机
    random: false
  },
  style_rippleWall: {
    // 透明度
    opacity: 0.5,
    // 离地高度
    altitude: 1,
    // 高度
    height: 1000,
    ripple: {
      // 颜色
      color: '#9999FF',
      // 上升速度
      speed: 10,
      // 间隔数
      num: 3,
      // 延伸速度
      hiz: 0.15,
      // 发光
      bloom: false
    },
    img: {
      // 颜色
      color: '#fff',
      // 贴图
      fill: '',
      // 水平缩放 -10-10
      // repeatX: 1,
      // // 垂直缩放 -10-10
      // repeatY: 1,
      // // 水平偏移
      // offsetX: 0,
      // // 垂直偏移
      // offsetY: 0,
      // 速度
      speed: 0,
      // 平铺数量
      repeatX: 100,
      // 运动方向 0 向上 1 向右 2 向右 3 向下
      direction: 1,
      // 发光
      bloom: false
    }
  },
  style_tube: {
    altitude: 1,
    dataConfig: {
      type: 'round-tube', // square-tube,round-tube
      radialSegments: 8,
      metric: 'm', // cm, m
      lineWidthKey: '',
      lineWidthVal: 10
    },
    symbol: {
      lineColor: '#ffffff',
      lineHeight: 10,
      linePatternFile: '',
      uvScale: [1, 1],
      linePatternAnimSpeed: 0,
      linePatternGap: 0,
      metallicFactor: 0,
      roughnessFactor: 0
    }
  }
};

const pointImageUrl =
  'version-test/assets/publicResource/publicCity/material/20/8a985656-a1f3-41c4-9ab8-7a456b720a73.png';
export const PointGeojsonRightOptions = {
  // 多级设置 区间
  // zoomId: '0-22',
  maxZoom: 22,
  minZoom: 0,
  // 图层类型
  renderType: '海量点',
  // 透明度
  markerFillOpacity: 1,
  // 离地高度
  altitude: 5,
  // 效果设置
  ftMarkerType: 0, // 0矢量/1图片/2模型
  // 海量点
  style: {
    0: {
      // 矢量
      // 图形
      markerType: 'ellipse', // ellipse, cross, x, diamond, bar, square, triangle, pin, pie, rectangle
      // 填充
      markerFill: [0.53, 0.77, 0.94, 1],
      // 尺寸
      markerWidth: 20,
      // 高度
      markerHeight: 20,
      // 描边宽度
      markerLineWidth: 1,
      // 边框
      markerLineColor: [0.2, 0.29, 0.39, 1],
      // 泛光
      markerBloom: false,
      // 随视图缩放
      fitView: false,
      // 总是在最前面
      bringToTop: false
    },
    1: {
      // 图片
      // 填充
      markerFile: '',
      // 宽度
      markerWidth: 20,
      // 高度
      markerHeight: 20,
      // 颜色叠加
      markerFill: [0.53, 0.77, 0.94, 1],
      // 泛光
      markerBloom: false,
      // 随视图缩放
      fitView: false,
      // 总是在最前面
      bringToTop: false
    }
  },
  // 常规点
  normalStyle: {
    // 填充
    markerFile: pointImageUrl,
    // 宽度
    markerWidth: 40,
    // 高度
    markerHeight: 40,
    // 图片水平偏移
    markerOffsetX: 0,
    // 图片垂直偏移
    markerOffsetY: 0,
    // 碰撞监测
    collision: false,
    // 随视图缩放
    fitView: false,
    // 填充字段
    markerTextKey: null,
    // 字体样式
    markerText: {
      fontFamily: 'Microsoft YaHei',
      fontStyle: 'normal',
      fontColor: '#fff',
      globalAlpha: 1,
      fontSize: '14px',
      fontWeight: 500
    },
    // 文字水平偏移
    markerTextOffsetX: 0,
    // 文字垂直偏移
    markerTextOffsetY: 0
  },
  // 聚合点配置
  clusterStyle: {
    // 基础纹理
    baseMarkerFile: pointImageUrl,
    // 基础纹理宽度
    baseMarkerWidth: 40,
    // 基础纹理高度
    baseMarkerHeight: 40,
    // 最大聚合层级
    maxClusterZoom: 18,
    // 聚合纹理
    markerFile: pointImageUrl,
    // 宽度
    markerWidth: 40,
    // 高度
    markerHeight: 40,
    // 文字水平偏移
    textDx: 0,
    // 文字垂直偏移
    textDy: 0,
    // 字体大小
    textSize: 12,
    // 字体粗细
    textWeight: 500,
    // 字体颜色
    textFill: '#fff'
  },
  // 热力图配置
  heatmapStyle: {
    // 热力半径
    radius: 15,
    // 色带
    colors: { 0.1: '#85fff9', 0.3: '#beff85', 0.5: '#f0e47f', 0.7: '#ffa53d', 0.9: '#ff0000' },
    // 权重字段
    valuefield: '',
    blur: 30,
    // 透明度
    opacity: 1,
    // 网格模式
    gridPattern: false,
    // 网格大小
    gridSize: 50
  },
  // 柱状热力图配置
  colHeatmapStyle: {
    // 热力半径
    radius: 15,
    // 色带
    colors: { 0.1: '#85fff9', 0.3: '#beff85', 0.5: '#f0e47f', 0.7: '#ffa53d', 0.9: '#ff0000' },
    // 权重字段
    valuefield: '',
    blur: 30,
    // 透明度
    opacity: 1,
    // 热力图高度
    colHeight: 1,
    // 网格大小
    gridSize: 50
  },
  modelStyle: {
    // 模型路径
    url: '',
    // 模型尺寸
    size: 100,
    // 旋转
    rotation: [0, 0, 0],
    // 缩放
    scale: [1, 1, 1],
    // 偏移
    translation: [0, 0, 0],
    // 阴影
    shadow: true,
    // 发光
    bloom: false,
    // 动画播放
    isAnimationPlay: true,
    // 动画循环
    isAnimationLoop: true
  },
  // 3D热力
  heatmap3DStyle: {
    // 半径
    size: 5,
    // 模糊度
    gridScale: 10,
    // 透明度
    opacity: 0.5,
    // 高度拉伸
    height: 1,
    // 权重字段
    countProperty: '',
    // 色带
    colors: { 0.25: 'rgb(0,1,200)', 0.55: 'rgb(0,255,0)', 0.85: 'yellow', 1.0: 'rgb(255,0,0)' },
    // 线框模式
    wireframe: false
  },
  // 闪烁点
  sparkStyle: {
    color: '#70ddff',
    size: 90, // 大小
    heightFloat: 0, // 上下浮动 0-50
    cycle: 1.5, // 缩放浮动周期 0 - Math.PI * 2
    HCycle: 1.5, // 上下浮动周期 0 - Math.PI * 2
    minR: 0.5, // 最小缩放值 0-1
    opacity: 1.0, // 透明度 0-1
    blur: 0.47, // 模糊度 0-1
    // timeDiff: 0,
    sizeAttenuation: true, // 随视角变化
    isRdSFloat: true, // 随机尺寸浮动
    isRdHFloat: false, // 随机上下浮动
    bloom: true // 泛光
  }
};
// 面
export const PolygonGeojsonRightOptions = {
  // 多级设置 区间
  // zoomId: '0-22',
  maxZoom: 22,
  minZoom: 0,
  // 图层类型
  renderType: '区域面', // 区域面 || 建筑效果 || 水体效果
  renderOrder: 0, // 渲染层级 0-10
  planStyle: {
    // 离地高度(defaultAltitude)
    altitudeAddkey: 'height', // 加上字段 跟拔高设置一样
    altitude: 10,
    // 拔高(altitudeScale)
    heightKey: 'height',
    heightVal: 1,
    fill: {
      ftMarkerType: 0, // 0颜色/1贴图/2模型
      0: {
        fillByKey: null, // 根据字段大小贴图   所在类型：【0,1】
        opacity: 1, // 透明度  所在类型：【0,1】
        colorFilter: {
          // 所在类型：【0】
          // 数值从0-1 一个数值代表一个节点
          fieldType: 'number',
          filterArr: {
            0: {
              // eslint-disable-next-line sonarjs/no-duplicate-string
              color: 'rgb(233,133,233)'
            }
          }
        }
      },
      1: {
        fillByKey: '', // 根据字段大小贴图   所在类型：【0,1】
        opacity: 1, // 透明度  所在类型：【0,1】
        uvFilter: {
          // 所在类型：【1】
          // 数值从0-1 一个数值代表一个节点
          fieldType: 'number',
          filterArr: {
            0: {
              topUrl: '',
              sideUrl: ''
            },
            13: {
              topUrl: '',
              sideUrl: ''
            }
          }
        },
        UVType: '拉伸', // 贴图样式 所在类型：【1】
        ColorAdd: false, // 颜色叠加  所在类型：【1】
        lightAdd: false // 亮度叠加 所在类型：【1】
      }
    },
    windowFill: {
      // enable: false, // 是否启用
      // windowUrl: '', // 贴图地址
      // windowColor: 'rgb(233,133,233)', // 窗体颜色
      // intensity: 1, // 窗体亮度
      // UVOffset: [0, 0], // 窗体偏移
      // UVscale: [1, 1] // 窗体重复
      enable: false, // 是否启用
      fillByKey: '', // 根据字段大小贴图
      // UVType: '环绕', // 贴图样式，分【环绕】和【随贴图】两种形式
      windowColor: 'rgb(233,133,233)', // 窗体颜色
      lightIntensity: 10,
      uvFilter: {
        fieldType: 'number',
        filterArr: {
          0: {
            winodwUrl: ''
          },
          13: {
            winodwUrl: ''
          }
        }
      },
      UVOffset: [0, 0], // 窗体偏移
      UVscale: [1, 1], // 窗体重复
      UVroll: [1, 1] // 窗体滚动
    },
    AOMap: {
      enable: false, // 是否启用
      AOMapUrl: '', // 贴图地址
      intensity: 1 // A0强度
    }
  },
  buildingStyle: {
    // 离地高度(defaultAltitude)
    altitudeAddkey: '无', // 加上字段 跟拔高设置一样
    altitude: 0,
    // 拔高(altitudeScale)
    heightKey: 'height',
    heightVal: 1,
    opacity: 1, // 透明度
    fill: {
      ftMarkerType: 1, // 0颜色/1贴图/2模型
      0: {
        fillByKey: '', // 根据字段大小贴图   所在类型：【0,1】
        opacity: 1, // 透明度  所在类型：【0,1】
        colorFilter: {
          // 所在类型：【0】
          // 数值从0-1 一个数值代表一个节点
          fieldType: 'number',
          filterArr: {
            0: {
              color: 'rgb(233,133,233)'
            }
          }
        }
      },
      1: {
        fillByKey: '', // 根据字段大小贴图   所在类型：【0,1】
        opacity: 1, // 透明度  所在类型：【0,1】
        uvFilter: {
          // 所在类型：【1】
          // 数值从0-1 一个数值代表一个节点
          fieldType: 'number',
          filterArr: {
            0: {
              topUrl: '',
              sideUrl: ''
            },
            13: {
              topUrl: '',
              sideUrl: ''
            }
          }
        },
        UVType: '拉伸', // 贴图样式 所在类型：【1】
        UVHeight: 1, // 贴图高度 所在类型：【1】
        UVOffset: [0, 0], // 贴图滚动 所在类型：【1】
        ColorAdd: false, // 颜色叠加  所在类型：【1】
        lightAdd: false // 亮度叠加 所在类型：【1】
      }
    },
    windowFill: {
      enable: false, // 是否启用
      fillByKey: '', // 根据字段大小贴图
      // UVType: '环绕', // 贴图样式，分【环绕】和【随贴图】两种形式
      windowColor: 'rgb(233,133,233)', // 窗体颜色
      lightIntensity: 10,
      uvFilter: {
        fieldType: 'number',
        filterArr: {
          0: {
            winodwUrl: ''
          },
          13: {
            winodwUrl: ''
          }
        }
      },
      UVOffset: [0, 0], // 窗体偏移
      UVscale: [1, 1], // 窗体重复
      UVroll: [1, 1] // 窗体滚动
    },
    AOMap: {
      enable: false, // 是否启用
      AOMapUrl: '', // 贴图地址
      intensity: 1 // A0强度
    }
  },
  waterStyle: {
    // 离地高度(defaultAltitude)
    altitudeAddkey: '无', // 加上字段 跟拔高设置一样
    altitude: 2,
    waveDensity: 2, // 波浪密度
    waveDepth: 0.5, // 波浪深度
    baseStrength: 0.01, // 基础贴图强度
    baseOpacity: 1, // 基础贴图强度
    waterSpeed: 1, // 水体速度，取值范围，0-1 替换默认值
    waterDirection: 180, // 水体方向，取值范围，0-360，单位度 替换默认值
    waterColor: 'rgb(53,53,53)', // 水体基础色，归一化的4位数组 颜色叠加 替换默认值
    reflectionNormal: 'version-test/cityScene/1407970246/34b8655b-84bd-43cf-949e-2af41fbc2e86.jpg', // 反射法线纹理地址 替换默认值
    reflectionMap: 'version-test/cityScene/1407970246/7b9b6bea-d826-4d0c-8d3b-0ebfde9be1a2.png' // 基础贴图 替换默认值
  },
  // 没有使用
  oceanStyle: {
    textureWidth: 512,
    textureHeight: 512,
    sunColor: 0xffffff, // 太阳折射颜色
    waterNormals: null, // 反射法线纹理地址
    sunDirection: null, // 太阳方向
    waterColor: '#42a5f6', // 水面颜色
    distortionScale: 3.7,
    altitude: 0, // 离地高度
    waterSpeed: 1, // 水体速度
    alpha: 1 // 透明度
  }
};

export const Tiledefault = {
  type: 'TileLayer',
  name: '底图',
  id: 'base',
  enable: true,
  layerType: 'wmts',
  rightSideOptions: {
    url: 'http://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=6363416eda7b2e7d0b0b996c259d15ee',
    layerName: 'mars:hfgh',
    layerFormat: 'png',
    crs: 'EPSG:3857',
    token: '',
    subdomains: ['a', 'b', 'c', 'd'],
    attribution:
      // eslint-disable-next-line sonarjs/no-duplicate-string
      '&copy; <a href="http://osm.org">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/">CARTO</a>',
    isBaseLayer: false,
    maskOptions: {
      // 是否开启
      enable: false,
      // 亮度 0-800
      brightness: 100,
      // 对比度 0-200
      contrast: 100,
      // 色调 0-360
      'hue-rotate': 0,
      // 反转 0-100
      invert: 0,
      // 饱和度 0-600
      saturate: 100,
      // 深褐色 0-100
      sepia: 0
    }
  }
};

export const WmsTilesDefault = {
  type: 'TileLayer',
  name: '底图',
  id: 'base',
  enable: true,
  layerType: 'wms',
  rightSideOptions: {
    urlTemplate: 'https://ows.terrestris.de/osm/service',
    layers: 'OSM-WMS',
    format: 'image/png',
    crs: 'EPSG:4326',
    style: '',
    version: '1.1.0',
    transparent: true,
    attribution:
      '&copy; <a href="http://osm.org">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/">CARTO</a>',
    isBaseLayer: false,
    maskOptions: {
      // 是否开启
      enable: false,
      // 亮度 0-800
      brightness: 100,
      // 对比度 0-200
      contrast: 100,
      // 色调 0-360
      'hue-rotate': 0,
      // 反转 0-100
      invert: 0,
      // 饱和度 0-600
      saturate: 100,
      // 深褐色 0-100
      sepia: 0
    }
  }
};

export const ArcTilesDefault = {
  type: 'TileLayer',
  name: '底图',
  id: 'base',
  enable: true,
  layerType: 'arcgis',
  rightSideOptions: {
    urlTemplate: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer',
    attribution:
      '&copy; <a href="http://osm.org">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/">ArcGIS</a>',
    isBaseLayer: false,
    maskOptions: {
      // 是否开启
      enable: false,
      // 亮度 0-800
      brightness: 100,
      // 对比度 0-200
      contrast: 100,
      // 色调 0-360
      'hue-rotate': 0,
      // 反转 0-100
      invert: 0,
      // 饱和度 0-600
      saturate: 100,
      // 深褐色 0-100
      sepia: 0
    }
  }
};
// 地形服务
export const TerrainDefault = {
  type: 'TerrainService',
  name: '地形服务',
  id: 'Terrain',
  enable: true,
  layerType: 'terrain',
  rightSideOptions: {
    url: '',
    token: ''
  }
};

// bim
export const BimDefault = {
  type: 'BimLayer',
  name: 'BIM',
  id: '3DLayer',
  enable: true,
  layerType: 'BimTiles',
  rightSideOptions: {
    minZoom: 0, // 最小缩放层级显示
    maxZoom: 22, // 最大缩放层级显示
    maxGPUMemory: 4096,
    maximumScreenSpaceError: 8,
    offset: [0, 0],
    url: '',
    heightOffset: 0
  }
};
// 00点云
export const PointCloudDefault = {
  type: 'pointcloudlayer',
  name: '点云',
  id: '3DLayer',
  enable: true,
  layerType: 'PointCloudTiles',
  rightSideOptions: {
    minZoom: 0, // 最小缩放层级显示
    maxZoom: 22, // 最大缩放层级显示
    maxGPUMemory: 4096,
    maximumScreenSpaceError: 8,
    offset: [0, 0],
    url: '',
    heightOffset: 0
  }
};
export const Geo3DTilesDefault = {
  type: '3DTilesLayer',
  name: '倾斜摄影',
  id: '3DLayer',
  enable: true,
  layerType: 'geo3dTiles',
  rightSideOptions: {
    minZoom: 0, // 最小缩放层级显示
    maxZoom: 22, // 最大缩放层级显示
    maxGPUMemory: 4096,
    maximumScreenSpaceError: 8,
    offset: [0, 0],
    url: '',
    heightOffset: 0
  }
};
export const GaussianSplatsDefault = {
  type: 'GaussianSplatsLayer',
  name: '高斯溅射',
  id: 'gaussianLayer',
  enable: true,
  layerType: 'gaussianSplats',
  rightSideOptions: {
    minZoom: 0, // 最小缩放层级显示
    maxZoom: 22, // 最大缩放层级显示
    url: '',
    rotation: [0, 0, 0], // 轴旋转
    scale: [1, 1, 1],
    position: [0, 0, 0],
    quaternion: [90, 0, 0] // 物体旋转
  }
};

// 模型配置
export const ModelConfig = {
  type: 'ModelLayer',
  layerType: 'modelLayer',
  url: '',
  name: 'model1',
  id: 'model1',
  enable: true,
  rightSideOptions: {
    minZoom: 0, // 最小缩放层级显示
    maxZoom: 22, // 最大缩放层级显示
    renderOrder: 1, // 渲染层级，用来解决一些显示方面的问题
    position: [114.54522188, 26.79936353, 0], // 位置 x-y-z x:-180~180 y:-90~90
    // 0.01309732046294789
    scale: [1, 1, 1], // 缩放 x-y-z
    rotation: [90, 0, 0], // 旋转 x-y-z
    isAnimationPlay: false, // 开启动画
    isAnimationLoop: true, // 循环循环
    colorSpace: 'srgb' // 颜色空间 ['srgb', 'srgb-linear']
  }
};

// 天气参数
export const WeatherConfig = {
  type: 'Weather',
  dataType: 'rain',
  name: '雨',
  id: 'weather1',
  enable: true,
  rightSideOptions: {}
};
export const RainConfig = {
  minZoom: 0, // 最小缩放层级显示
  maxZoom: 22, // 最大缩放层级显示
  count: 20000, // 密度
  area: 10, // 范围
  speed: 0.3, // 速度
  isThunder: false, // 打雷
  isCloud: false,
  position: [113.3730678, 23.15760121, 5], // 位置
  width: 0.1, // 宽度
  height: 0.5, // 长度
  sizeAttenuation: false
};
export const SnowConfig = {
  minZoom: 0, // 最小缩放层级显示
  maxZoom: 22, // 最大缩放层级显示
  count: 10000, // 密度
  area: 10, // 范围
  speed: 0.2, // 速度
  position: [113.3730678, 23.15760121, 10], // 位置
  size: 10, // 尺寸
  sizeAttenuation: false,
  // 随视图缩放
  fitView: false
};

// 空间特效配置

// 上升粒子
export const riseNodeConfig = {
  type: 'spaceEffects',
  effectsType: 'riseNode',
  layerType: 'riseNode',
  name: '上升粒子',
  id: 'riseNode',
  enable: true,
  rightSideOptions: {
    minZoom: 0, // 最小缩放层级显示
    maxZoom: 22, // 最大缩放层级显示
    center: { z: 0 },
    range: 10, // 0-300 单位公里
    height: 10, // 垂直范围 0-100 单位公里
    size: 30, // 粒子大小 0-100
    speed: 0.5, // 粒子上升速度 0-100
    count: 10000, // 粒子数量 0-5000 以100为单位
    colors: { 0.3: 'rgba(0, 200, 255, 1)', 0.7: 'rgba(200, 0, 255, 1)' },
    // 随视图缩放
    fitView: true
  }
};

// 上升飞线
export const flylineConfig = {
  type: 'spaceEffects',
  effectsType: 'SkyFlyLine',
  layerType: 'SkyFlyLine',
  name: '上升飞线',
  id: 'SkyFlyLine2132',
  enable: true,
  rightSideOptions: {
    minZoom: 0, // 最小缩放层级显示
    maxZoom: 22, // 最大缩放层级显示
    center: { z: 0 },
    range: 10, // 0-300 单位公里
    size: 0.5, // 长度 0-100
    lineLength: 77.8,
    speed: 0.5, // 上升速度 0-100
    count: 80, // 飞线密度 0-5000 以100为单位
    heightRange: 5, // 垂直范围 0-100 单位公里
    imgurl: 'version-test/cityScene/1407970254/0d36d961-137c-414b-a41e-48f610dd97ff.png'
  }
};

// 特效面
export const effectPlane = {
  type: 'spaceEffects',
  effectsType: 'effectPlane',
  layerType: 'effectPlane',
  name: '特效面',
  id: 'effectPlane1231',
  enable: true,
  rightSideOptions: {
    minZoom: 0, // 最小缩放层级显示
    maxZoom: 22, // 最大缩放层级显示
    opacity: 1,
    center: { z: 0 },
    range: 10, // 0-3000 单位公里
    type: 'img', // img: 图片， video：视频
    videoUrl: 'version-test/cityScene/1407970810/1965d832-b9e6-4231-abf9-cb5bd3364cbb.webm',
    imgurl: 'version-test/cityScene/1407970810/f8619eb4-c83b-44c6-9204-cc646a6e788d.png',
    imgRepeat: 1
  }
};
// 喷射粒子
export const ParticleEmitterConfig = {
  type: 'spaceEffects',
  effectsType: 'particleEmitter',
  layerType: 'particleEmitter',
  name: '喷射粒子',
  id: 'particleEmitter',
  enable: true,
  rightSideOptions: {
    minZoom: 0, // 最小缩放层级显示
    maxZoom: 22, // 最大缩放层级显示
    type: 'BOX', // 类型 'BOX','DISC','SPHERE'
    particleCount: 1000, // 粒子数量
    positionSpread: [0, 0, 0], // [宽，高, _]
    radius: 0.5, // 半径
    particlePosition: [113.08220641, 22.59613559, 1000], // 中心点
    particleRotation: [0, 0, 0], // 粒子旋转
    texture: 'version-test/e2519b41-06c8-4b2a-98cc-7880ed4263e0.png', // 纹理贴图
    maxAge: 2, // 生命周期
    size: [1, 0.5, 0], // 粒子大小
    opacity: [1, 1, 1], // 透明度
    color: ['#e8f1ff', '#e8f1ff', '#ffffff'], // 颜色
    // color: { 0.1: '#e8f1ff', 0.5: '#e8f1ff', 1: '#ffffff' },
    velocity: [0, 5, 1], // 速度
    acceleration: [0, 1, -5], // 重力加速度 重力方向
    velocitySpread: [0, 0, 0], // 扩散
    accelerationSpread: [0, 0, 0], // 重力加速度范围
    wiggle: 0, // 摆动
    drag: 0, // 阻力 0-1
    textureAngle: 0, // 纹理旋转
    radiusScale: [1, 1, 1],
    alphaTest: 0.1, // 深度测试值
    direction: 1, // 方向
    position: [0, 0, 0] // 喷射位置
  }
};

export const TrackConfig = {
  type: 'model', // 类型
  followCamera: false, // 跟随相机
  autoPlay: true, // 自动播放
  repeat: false, // 重复播放
  pathUrl: '', // 轨迹文件
  speed: 10, // 速度
  showStartEndPoint: {
    enable: true, // 显示开始结束图标
    markerFile: '',
    markerWidth: 24,
    markerHeight: 24
  },
  showTail: {
    enable: true, // 显示路径
    lineColor: 'red',
    lineWidth: 10
  },
  // path: {
  //   pathUrl: '', // 路径url
  //   coordinateKey: '', // 路径url
  //   timeKey: '',
  //   duration: 1000 * 60 * 10,
  //   speed: 10
  // },
  model: {
    scale: [1, 1, 1],
    rotation: [0, 0, 0],
    modelUrl: ''
  },
  marker: {
    markerUrl: '',
    markerWidth: '',
    markerHeight: ''
  }
};

export const lineAreaConfig = {
  type: 'earthEffects',
  effectsType: 'lineArea',
  layerType: 'lineArea',
  name: '流动线',
  id: 'lineArea',
  enable: true,
  rightSideOptions: {
    lineWidth: 4,
    interval: 10,
    color: '#0fffff',
    speed: 0.4,
    url: 'http://10.0.3.243:60034/version-test/cityScene/1407971045/8e709786-818a-4dd1-b88d-0c597ab7de76.geojson',
    opacity: 1,
    fill: 'http://10.0.3.243:60034/version-test/cityScene/1407967924/4a239da5-aac7-4412-982b-ffcaa010cbed.png',
    height: 200
  }
};

export const cloudsConfig = {
  type: 'earthEffects',
  effectsType: 'cloud',
  layerType: 'cloud',
  name: '云层',
  id: 'cloud',
  enable: true,
  rightSideOptions: {
    radius: 180500,
    cloudUrl: skycloud,
    speed: 1,
    opacity: 0.3,
    direction: 0 // 贴图运动方向，0-360度，0表示向右，90表示向下，180表示向左，270表示向上
  }
};

export const pointAreaConfig = {
  type: 'earthEffects',
  effectsType: 'pointArea',
  layerType: 'pointArea',
  name: '点阵',
  id: 'pointArea',
  enable: true,
  rightSideOptions: {
    land: {
      size: 2,
      interval: 10,
      color: '#00ff00',
      opacity: 1,
      height: 1000
    },
    sea: {
      size: 2,
      interval: 10,
      color: '#0000ff',
      opacity: 1,
      height: 1000
    }
  }
};

export const vecLayer = {
  type: 'earthEffects',
  name: '矢量面',
  layerType: 'vec',
  effectsType: 'vec',
  id: 'vec',
  enable: true,
  rightSideOptions: {
    land: {
      url: '',
      type: 'color', // pic or color
      color: '#00073B',
      opacity: 1
    },
    sea: {
      url: '',
      type: 'color', // pic or color
      color: '#062CBC',
      opacity: 1
    },
    isaddNormal: false
  }
};

export const planeConfig = {
  type: 'earthEffects',
  effectsType: 'plane',
  layerType: 'plane',
  name: '地球面',
  id: 'planet',
  enable: true,
  rightSideOptions: {
    atmosphere: 'outside', // outside: 外部大气层, inside: 内部大气层,both: 外部和内部大气层, none: 没有大气层
    dataType: 'pic', // pic: 图片, tile: 瓦片
    sourceUrl:
      'http://10.0.3.243:60034/version-test/cityScene/1407971045/3c6d2d9f-770d-4b34-819e-fb22352d27bc.jpg',
    canvasFilter:
      'sepia(0%) brightness(100%) invert(0%) saturate(151%) hue-rotate(0deg) contrast(84%)',
    texturl:
      'https://t0.tianditu.gov.cn/cia_c/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=cia&STYLE=default&TILEMATRIXSET=w&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=0e018e8c8af00c9073d72c6e4def7729',
    showText: true,
    isaddNormal: false,
    layerFormat: 'png',
    crs: 'EPSG:3857',
    token: ''
  }
};
