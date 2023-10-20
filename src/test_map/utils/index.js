/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-10-07 16:22:59
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2023-10-18 11:24:16
 * @FilePath: \funcity-ide\src\map\utils\index.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
const LineStringConfig = {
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
const PolygonConfig = {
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

/**
 * @description 生成默认的二维渲染style
 */
export const generateInitStyle = (keys) => {
  const styles = [];
  keys.forEach(([name, type]) => {
    const polygon = JSON.parse(JSON.stringify(PolygonConfig));
    const line = JSON.parse(JSON.stringify(LineStringConfig));
    if (type === 'Polygon') {
      const filter = ['all', ['==', '$layer', name], ['==', '$type', 'Polygon']];
      polygon.filter = filter;
      styles.push(polygon);
      line.filter = filter;
      styles.push(line);
    } else if (type === 'LineString') {
      line.filter = ['all', ['==', '$layer', name], ['==', '$type', 'LineString']];
      styles.push(line);
    } else if (type === '') {
      line.filter = ['all', ['==', '$layer', name]];
      styles.push(line);
    }
  });
  return styles;
};

/**
 * @description 生成默认的三维渲染style
 */
const default3dStyle = {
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
export const generateDefault3DStyle = (key) => {
  const styleClone = JSON.parse(JSON.stringify(default3dStyle));
  styleClone.filter[1][2] = key;
  return styleClone;
};
export default {};
