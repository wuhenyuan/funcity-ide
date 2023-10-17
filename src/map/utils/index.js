/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-10-07 16:22:59
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2023-10-17 17:18:56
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

export default {};
