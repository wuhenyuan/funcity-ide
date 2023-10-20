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
