/*
 * @Author: Su
 * @Date: 2023-10-17 16:38:02
 * @LastEditTime: 2023-10-18 17:00:30
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\option\layerConfig.js
 */
export const rules = {
  isRequired: [
    {
      required: true,
      validator: (rule, value, callback) => {
        if (value === '') {
          callback(new Error('不能为空'));
        } else {
          callback();
        }
      },
      trigger: 'blur'
    }
  ]
};
export const tileType = [
  { id: 1, label: 'wmts', value: 'wmts' },
  { id: 2, label: 'wms', value: 'wms' },
  { id: 3, label: 'arcgis', value: 'arcgis' }
];

export const imageType = [
  { id: 1, label: 'png', value: 'png' },
  { id: 2, label: 'jpeg', value: 'jpeg' },
  { id: 3, label: 'gif', value: 'gif' },
  { id: 4, label: 'tiles', value: 'tiles' }
];

// 数据源
export const dataSource = [
  { id: 1, label: 'maptalks矢量地图测试服务', value: 'maptalks矢量地图测试服务' },
  { id: 2, label: 'mapbox矢量底图服务', value: 'mapbox矢量底图服务' },
  { id: 3, label: '自定义矢量底图服务', value: '自定义矢量底图服务', disabled: true }
];

export const methodData = [
  { id: 1, label: 'GET', value: 'GET', disabled: false },
  { id: 2, label: 'POST', value: 'POST', disabled: false }
];
// geojson 数据源选择
export const dataSourceToGeoJson = [
  { id: 1, label: '本地文件', value: '本地文件', disabled: false },
  { id: 2, label: 'URL地址', value: 'URL地址', disabled: true }
];
// 质量
export const quality = [
  { id: 1, label: '高', value: '高', disabled: false },
  { id: 2, label: '中', value: '中', disabled: false },
  { id: 3, label: '低', value: '低', disabled: false }
];
// 质量
export const qualityAll = [
  { id: 1, label: '低', value: '低', disabled: false },
  { id: 2, label: '普通', value: '普通', disabled: false },
  { id: 3, label: '高', value: '高', disabled: false },
  { id: 4, label: '极高', value: '极高', disabled: false },
  { id: 5, label: '最高', value: '最高', disabled: false }
];
export const checkData = [
  '水系',
  '草地',
  '沙漠',
  '学校',
  '医院',
  '娱乐场所',
  '超市',
  '停车场',
  '操场',
  '地铁站',
  '火车站',
  '客运站',
  '机场',
  '建筑',
  '水路',
  '外国边界',
  '中国边界',
  '省边界',
  '城市边界',
  '区域边界',
  '高速公路',
  '铁路',
  '在修铁路',
  '城市环线',
  '国道',
  '高铁',
  '省道',
  '地铁',
  '二级道路',
  '三级道路',
  '四级道路',
  '内部道路',
  '其他道路',
  '桥'
];
