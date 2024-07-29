export const MaptalksMvtTypes = {
  水系: ['water', 'Polygon'],
  草地: ['greenland', 'Polygon'],
  沙漠: ['desert', 'Polygon'],
  学校: ['education', 'Polygon'],
  医院: ['hospital', 'Polygon'],
  娱乐场所: ['entertainment', 'Polygon'],
  超市: ['shopping', 'Polygon'],
  停车场: ['parking', 'Polygon'],
  操场: ['sport', 'Polygon'],
  地铁站: ['subway-hub', 'Polygon'],
  火车站: ['train-station', 'Polygon'],
  客运站: ['passenger-station', 'Polygon'],
  机场: ['airport', 'Polygon'],
  建筑: ['building', 'Polygon'],
  水路: ['waterway', 'LineString'],
  外国边界: ['foreign-boundary', ''],
  中国边界: ['china-boundary', ''],
  省边界: ['province-boundary', ''],
  城市边界: ['city-boundary', ''],
  区域边界: ['area-boundary', ''],
  高速公路: ['expressway', 'LineString'],
  铁路: ['railway', 'LineString'],
  在修铁路: ['constructing-railway', 'LineString'],
  城市环线: ['city-loop', 'LineString'],
  国道: ['national-highway', 'LineString'],
  高铁: ['express-rail', 'LineString'],
  省道: ['provincial-highway', 'LineString'],
  地铁: ['subway', 'LineString'],
  二级道路: ['secondary-road', 'LineString'],
  三级道路: ['tertiary-road', 'LineString'],
  四级道路: ['four-level-road', 'LineString'],
  内部道路: ['internal-road', 'LineString'],
  其他道路: ['other-road', 'LineString'],
  桥: ['bridge', '']
};

export const threeType = {
  建筑: ['building', 'polygon'],
  绿地: ['greenspace', 'polygon'],
  水系: ['water', 'polygon'],
  区划: ['division', 'polygon'],
  地铁: ['metro', 'line'],
  铁路: ['railway', 'line'],
  一级道路: ['', 'line'],
  人行道: ['', 'line'],
  高速公路: ['', 'line'],
  国道: ['', 'line'],
  其他道路: ['', 'line'],
  省道: ['', 'line'],
  县道: ['', 'line']
};
export const LineStringConfig = {
  renderPlugin: {
    dataConfig: {
      type: 'line'
    },
    sceneConfig: {},
    type: 'line'
  },
  symbol: {
    lineBloom: false,
    lineCap: 'butt',
    lineColor: [0.73, 0.73, 0.73, 1],
    lineDasharray: [0, 0, 0, 0],
    lineDashColor: [1, 1, 1, 0],
    lineDx: 0,
    lineDy: 0,
    lineGapWidth: 0,
    lineJoin: 'miter',
    lineOpacity: 1,
    linePatternAnimSpeed: 0,
    linePatternFile: null,
    lineStrokeWidth: 0,
    lineStrokeColor: [0, 0, 0, 0],
    lineJoinPatternMode: 0,
    lineWidth: 2,
    visible: true
  }
};
export const PolygonConfig = {
  renderPlugin: {
    dataConfig: {
      type: 'fill'
    },
    sceneConfig: {},
    type: 'fill'
  },
  symbol: {
    polygonBloom: false,
    polygonFill: [0.345, 0.345, 0.502, 1],
    polygonOpacity: 1,
    polygonPatternFile: null,
    visible: true
  }
};

export const default3dStyle = {
  filter: ['all', ['==', '$layer', 'building'], ['==', '$type', 'Polygon']],
  renderPlugin: {
    type: 'lit',
    dataConfig: {
      type: '3d-extrusion',
      altitudeProperty: 'height',
      minHeightProperty: 'min_height',
      altitudeScale: 1,
      defaultAltitude: 10,
      topThickness: 0,
      top: true,
      side: true
    },
    sceneConfig: {
      animation: null,
      animationDuration: 800
    }
  },
  symbol: {
    bloom: false,
    ssr: false,
    polygonOpacity: 1,
    material: {
      baseColorTexture: null,
      baseColorFactor: [1, 1, 1, 1],
      hsv: [0, 0, 0],
      baseColorIntensity: 1,
      contrast: 1,
      outputSRGB: 1,
      metallicRoughnessTexture: null,
      roughnessFactor: 1,
      metallicFactor: 1,
      normalTexture: null,
      noiseTexture: null,
      uvScale: [1, 1],
      uvOffset: [0, 0],
      uvRotation: 0,
      uvOffsetAnim: [0, 0],
      normalMapFactor: 1,
      normalMapFlipY: 0,
      bumpTexture: null,
      bumpScale: 0.02,
      clearCoatThickness: 5,
      clearCoatFactor: 0,
      clearCoatIor: 1.4,
      clearCoatRoughnessFactor: 0.04,
      occlusionTexture: null,
      emissiveTexture: null,
      emissiveFactor: [0, 0, 0],
      emitColorFactor: 1,
      emitMultiplicative: 0
    },
    visible: true
  }
};

// 二维渲染组成规则
// 当MaptalksMvtTypes为LineString或''时，
// 1、线的样式--LineStringConfig
// 2、文字和图标的样式--icon/text，当icon为上传图片为symbol的配置，当icon为程序图标时需将symbol与symbolForDefault合并
// 当MaptalksMvtTypes为Polygon时，
// 1、面的样式
// 2、线的样式--LineStringConfig
// 3、文字和图标的样式（参考上面）
export const Default2DStyleConfig = {
  icon: {
    filter: ['all', ['==', '$layer', 'bridge']],
    renderPlugin: {
      dataConfig: {
        type: 'point'
      },
      sceneConfig: {
        collision: true,
        fading: true,
        depthFunc: 'always'
      },
      type: 'icon'
    },
    // 当图标为上传图片
    symbol: {
      markerBloom: false,
      markerAllowOverlap: false,
      markerDx: 0,
      markerDy: 0,
      markerFile: null,
      markerFillOpacity: 1,
      markerHeight: 20,
      markerWidth: 20,
      markerHorizontalAlignment: 'middle',
      markerIgnorePlacement: false,
      markerPitchAlignment: 'viewport',
      markerPlacement: 'point',
      markerRotationAlignment: 'viewport',
      markerSpacing: 0,
      markerVerticalAlignment: 'middle',
      collision: true,
      fading: true,
      depthFunc: 'always',
      visible: true
    },
    // 如果图标为程序图标，会有如下属性增加
    symbolForDefault: {
      markerFill: [0.53, 0.77, 0.94, 1],
      markerType: 'diamond',
      markerLineColor: [0.2, 0.29, 0.39, 1],
      markerLineWidth: 3,
      markerLineOpacity: 1,
      markerLineDasharray: [0, 0, 0, 0],
      markerOpacity: 1
    }
  },
  text: {
    filter: ['all', ['==', '$layer', 'railway'], ['==', '$type', 'LineString']],
    renderPlugin: {
      dataConfig: {
        type: 'point'
      },
      sceneConfig: {
        collision: true,
        fading: true,
        depthFunc: 'always'
      },
      type: 'text'
    },
    symbol: {
      textBloom: false,
      textAllowOverlap: false,
      textDx: 0,
      textDy: 0,
      textFaceName: 'Microsoft YaHei,sans-serif',
      textFill: [0, 0, 0, 1],
      textHaloFill: [1, 1, 1, 1],
      textHaloOpacity: 1,
      textHaloRadius: 0,
      textHorizontalAlignment: 'middle',
      textIgnorePlacement: false,
      textName: '{name}',
      textOpacity: 1,
      textPitchAlignment: 'viewport',
      textPlacement: 'point',
      textRotation: 0,
      textRotationAlignment: 'viewport',
      textSize: 30,
      textSpacing: 250,
      textStyle: 'normal',
      textVerticalAlignment: 'middle',
      textWeight: 'normal',
      textWrapWidth: 240,
      visible: true
    }
  }
};

export const DefaultWaterConfig = {
  filter: ['all', ['==', '$layer', 'building'], ['==', '$type', 'Polygon']],
  renderPlugin: {
    type: 'water',
    dataConfig: {
      type: 'fill'
    }
  },
  symbol: {
    ssr: false,
    texWaveNormal: './res/resources/water/463/463a5930-0280-cfcc-ca93-d3ea8acae553/normal.png',
    texWavePerturbation:
      './res/resources/water/06f/06faa462-d7fd-e85c-f803-f642b743b54f/perturbation.png',
    waterBaseColor: [0.1451, 0.2588, 0.4863, 1],
    contrast: 1,
    hsv: [0, 0, 0],
    uvScale: 3,
    animation: true,
    waterSpeed: 1,
    waterDirection: 0,
    visible: true
  }
};

const pattern = /(data:image)|(http[s]?:\/\/)/;

// minio资源域名公共拼接方法
export const setMinioUrl = (url, baseUrl) => {
  if (!url) return url; // 若为空(null/undefined)直接返回不做判断操作
  if (url.includes(baseUrl)) return url; // 若为空(null/undefined)直接返回不做判断操作
  if (url && url.slice(0, 2) === './') return url;
  if (baseUrl.includes('http')) {
    return pattern.test(url) ? url : baseUrl + url;
  }
  if (url.includes('version-test')) {
    return url.replace('version-test', baseUrl);
  }
  return url;
};

export const getLayerDataType = (layer, property = 'dataType') => {
  return threeType[layer.name][property === 'dataType' ? 1 : 0];
};

export const EPS = 0.000001; // 误差阀值
