import water from '../../assets/images/map/water.jpg';
import watern from '../../assets/images/map/waternormals.jpg';
import buildtop from '../../assets/images/map/top.jpg';
import buildside from '../../assets/images/map/side.jpg';
import buildside2 from '../../assets/images/map/side2.jpg';
import buildside3 from '../../assets/images/map/side3.jpg';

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
  ground: {
    enable: true, // 是否开启地面绘制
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
      enable: true, // 是否开启泛光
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
  renderType: '普通线', // 普通线、管状线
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
  }
};
export const PointGeojsonRightOptions = {
  // 多级设置 区间
  // zoomId: '0-22',
  maxZoom: 22,
  minZoom: 0,
  // 图层类型
  renderType: '常规点',
  // 透明度
  markerFillOpacity: 1,
  // 离地高度
  altitude: 0,
  // 效果设置
  ftMarkerType: 0, // 0矢量/1图片/2模型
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
  planStyle: {
    // 离地高度(defaultAltitude)
    altitudeAddkey: 'height', // 加上字段 跟拔高设置一样
    altitude: 0,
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
              topUrl: buildtop,
              sideUrl: buildtop
            },
            7: {
              topUrl: buildtop,
              sideUrl: buildside2
            },
            13: {
              topUrl: buildtop,
              sideUrl: buildside3
            }
          }
        },
        UVType: '拉伸', // 贴图样式 所在类型：【1】
        ColorAdd: false, // 颜色叠加  所在类型：【1】
        lightAdd: false // 亮度叠加 所在类型：【1】
      }
    },
    windowFill: {
      enable: false, // 是否启用
      windowUrl: '', // 贴图地址
      windowColor: 'rgb(233,133,233)', // 窗体颜色
      intensity: 1, // 窗体亮度
      UVOffset: [0, 0], // 窗体偏移
      UVscale: [1, 1] // 窗体重复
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
              topUrl: buildtop,
              sideUrl: buildside
            },
            7: {
              topUrl: buildtop,
              sideUrl: buildside2
            },
            13: {
              topUrl: buildtop,
              sideUrl: buildside3
            }
          }
        },
        UVType: '拉伸', // 贴图样式 所在类型：【1】
        UVHeight: 1, // 贴图高度 所在类型：【1】
        UVOffset: [0, 0], // 贴图滚动 所在类型：【1】
        ColorAdd: null, // 颜色叠加  所在类型：【1】
        lightAdd: false // 亮度叠加 所在类型：【1】
      }
    },
    windowFill: {
      fillByKey: '', // 根据字段大小贴图
      UVType: '环绕', // 贴图样式，分【环绕】和【随贴图】两种形式
      UVSize: [10, 10], // 贴图大小  单位【米】
      windowColor: 'rgb(233,133,233)', // 窗体颜色
      lightIntensity: 10,
      uvFilter: {
        fieldType: 'number',
        filterArr: {
          0: {
            winodwUrl: buildtop
          },
          7: {
            winodwUrl: buildside2
          },
          13: {
            winodwUrl: buildside3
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
    altitude: 0,
    opacity: 1, // 透明度
    scale: 1, // 水体重复倍数，取值范围，0.1-100
    waterspeed: 1, // 水体流向速度，取值范围，0-1
    waterDirection: 0, // 水体流向方向，取值范围，0-360，单位度
    // [可选] 默认为 [0.1451, 0.2588, 0.4863, 1]
    waterBaseColor: 'rgb(40,180,233)', // 水体基础色，归一化的4位数组
    waveNormal: watern, // 折射法线纹理地址
    wavePerturbation: water, // 反射法线纹理地址
    flowmap: water, // 折射纹理
    refractionMap: watern // 反射纹理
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

// 默认天空盒
// const skyboxPrefix = process.env.VITE_APP_FUNCITY_SKYBOX_BASE_URL;
// export const defaultSkyboxs = [
//   {
//     name: '白天',
//     previewUrl: `${skyboxPrefix}/day1/preview.jpg`,
//     urls: [
//       `/day1/right.jpg`,
//       `/day1/left.jpg`,
//       `/day1/bottom.jpg`,
//       `/day1/top.jpg`,
//       `/day1/front.jpg`,
//       `/day1/back.jpg`
//     ]
//   },
//   {
//     name: 'night5',
//     previewUrl: `${skyboxPrefix}/night5/preview.jpg`,
//     urls: [
//       `/night5/right.jpg`,
//       `/night5/left.jpg`,
//       `/night5/bottom.jpg`,
//       `/night5/top.jpg`,
//       `/night5/front.jpg`,
//       `/night5/back.jpg`
//     ]
//   }
// ];
// const skyboxNameList = ['day3', 'day4fog', 'night', 'night1', 'night2', 'night3', 'night4'];
// skyboxNameList.forEach((name) => {
//   defaultSkyboxs.push({
//     name,
//     previewUrl: `${skyboxPrefix}/${name}/preview.jpg`,
//     urls: [
//       `/${name}/up.right.jpg`,
//       `/${name}/up.left.jpg`,
//       `/${name}/up.bottom.jpg`,
//       `/${name}/up.top.jpg`,
//       `/${name}/up.front.jpg`,
//       `/${name}/up.back.jpg`
//     ]
//   });
// });
