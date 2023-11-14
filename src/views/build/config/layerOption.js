/*
 * @Author: Su
 * @Date: 2023-11-10 11:14:16
 * @LastEditTime: 2023-11-10 11:35:47
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\views\build\config\layerOption.js
 */
// 网格地面
export const threeLayer = {
  type: 'model',
  id: '网格地面1',
  name: '网格地面1',
  options: {
    isLock: false,
    visible: true,
    renderOrder: 0,
    isBloom: false,
    animation: false,
    isLoop: false,
    castShadow: true,
    receiveShadow: true,
    position: [0, 0, 0],
    opacity: 1,
    uvMap: [],
    scale: [1, 1, 1],
    rotation: [0, 0, 0],
    envmapUrl: [],
    isFloorCutting: false,
    floors: [],
    displayMode: '网格地面1',
    index: '网格地面1',
    url: 'version-test/assets/publicResource/publicModel/model/24/ground.glb'
  },
  index: '网格地面1',
  title: '网格地面1',
  path: 'version-test/assets/publicResource/publicModel/model/24/ground.glb',
  loaded: true,
  objId: 20923,
  coordType: 0
};
//   瓦片图层
export const TileLayer = {
  urlTemplate: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
  subdomains: ['a', 'b', 'c', 'd'],
  attribution:
    '&copy; <a href="http://osm.org">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/">CARTO</a>',
  fadeAnimation: true,
  visible: true
};
// 常规点
export const pointLayer = {
  renderType: '常规点',
  style: {
    // 透明度
    markerFillOpacity: 1,
    // 离地高度
    altitude: 0,
    // 效果设置
    ftMarkerType: 0, // 0矢量/1图片/2模型
    // 矢量
    // 图形
    markerType: null, // ellipse, cross, x, diamond, bar, square, triangle, pin, pie, rectangle
    // 填充 // 颜色叠加
    markerFill: [0.53, 0.77, 0.94, 1],
    // 宽度
    markerWidth: 20,
    // 高度
    markerHeight: 20,
    // 描边宽度
    markerLineWidth: 1,
    // 描边
    markerLineColor: [0.2, 0.29, 0.39, 1],
    // 泛光
    markerBloom: false,
    // 随视图缩放
    fitView: false,
    // 总是在最前面
    bringToTop: false,
    // 图片// 填充
    markerFile: ''
  }
};
// GeoJSONVectorTileLayer
export const GeoJSONVectorTileLayer = {
  data: {
    type: 'FeatureCollection',
    name: 'xian',
    crs: {
      type: 'name',
      properties: { name: 'urn:ogc:def:crs:OGC:1.3:CRS84' }
    },
    features: [
      {
        type: 'Feature',
        properties: {
          L_ID: 16917615,
          MESH: 556798355,
          L_LM_ID: 16917332,
          R_LM_ID: 16917333,
          ST_ID: 51888423,
          L_TYPE: '1',
          L_NO: -1,
          DIRECTION: 2,
          T_DRCT: '1',
          WIDTH: 3.82,
          STATUS: 1,
          S_WIDTH: 3.8,
          E_WIDTH: 3.75,
          TOLL: 2,
          CROSSFLAG: 0,
          MEMO: null
        },
        geometry: {
          type: 'MultiLineString',
          coordinates: [
            [
              [114.38964315828066, 22.71820328463424, 0],
              [114.38962642760114, 22.718203160594136, 0],
              [114.38960991254598, 22.718202688003508, 0],
              [114.38959339640878, 22.718202215586956, 0],
              [114.38957688113156, 22.71820176213614, 0],
              [114.38955753918249, 22.718201245888636, 0],
              [114.38953819831578, 22.718200729463, 0],
              [114.38951885745688, 22.718200213041076, 0],
              [114.3894995165905, 22.718199697119154, 0],
              [114.38948017572429, 22.7181991806865, 0],
              [114.38946083377604, 22.71819866442729, 0],
              [114.389441493753, 22.718198125693437, 0],
              [114.38942473897741, 22.718197647667903, 0],
              [114.38940798420198, 22.718197170148983, 0],
              [114.38939122943435, 22.71819669212601, 0],
              [114.38937447465919, 22.718196214603587, 0],
              [114.38935738374725, 22.718195726737076, 0],
              [114.38934029175327, 22.718195239552912, 0],
              [114.38932320084166, 22.718194752191135, 0],
              [114.38930610890446, 22.71819427933958, 0],
              [114.3892867679774, 22.71819376589862, 0],
              [114.3892674270543, 22.718193252458363, 0],
              [114.38924808504538, 22.718192739696914, 0],
              [114.38922874412262, 22.71819222625197, 0],
              [114.38920940211786, 22.718191712980484, 0],
              [114.38919006119158, 22.71819120003623, 0],
              [114.38917071979924, 22.718190693867015, 0],
              [114.38915137912993, 22.718190180570016, 0],
              [114.38913203737859, 22.718189667954842, 0],
              [114.38911269671344, 22.718189154656194, 0],
              [114.38909335604653, 22.71818864186209, 0],
              [114.38907401429572, 22.71818812923989, 0],
              [114.38905467362913, 22.718187615932717, 0],
              [114.38903533100248, 22.718187143299044, 0],
              [114.38901904780867, 22.718186769846398, 0],
              [114.38900276461499, 22.7181863958837, 0],
              [114.3889864803393, 22.71818602260352, 0],
              [114.3889701971459, 22.718185648637505, 0],
              [114.38895391395289, 22.718185275178406, 0]
            ]
          ]
        }
      }
    ]
  }
};
