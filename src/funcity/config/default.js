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
        // url: ``,
        url: `${window.location.origin}/hdr/syferfontein_6d_clear_1k.hdr`,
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
    enable: true, // 是否开启环境天空盒绘制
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
      enable: true // 是否开启屏幕空间反射
    },
    ssao: {
      enable: true, // 是否开启屏幕空间环境光遮蔽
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
  style: {
    // 透明度
    opacity: 1,
    // 离地高度
    altitude: 0,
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

export const Tiledefault = {
  type: 'TileLayer',
  name: '底图',
  id: 'base',
  visible: true,
  layerType: 'wmts',
  rightSideOptions: {
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
    layerName: 'mars:hfgh',
    layerFormat: 'png',
    crs: 'EPSG:4326',
    token: '',
    subdomains: ['a', 'b', 'c', 'd'],
    attribution:
      '&copy; <a href="http://osm.org">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/">CARTO</a>',
    isBaseLayer: true
  }
};
