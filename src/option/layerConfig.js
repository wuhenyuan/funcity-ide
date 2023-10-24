/*
 * @Author: Su
 * @Date: 2023-10-17 16:38:02
 * @LastEditTime: 2023-10-24 11:18:31
 * @LastEditors: sudongpeng denny@frontop.cn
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
  { id: 1, label: '高', value: 'high', disabled: false },
  { id: 2, label: '中', value: 'medium', disabled: false },
  { id: 3, label: '低', value: 'low', disabled: false }
];
// 质量
export const qualityAll = [
  { id: 1, label: '低', value: '低', disabled: false },
  { id: 2, label: '普通', value: '普通', disabled: false },
  { id: 3, label: '高', value: '高', disabled: false },
  { id: 4, label: '极高', value: '极高', disabled: false },
  { id: 5, label: '最高', value: '最高', disabled: false }
];

// 渲染模式
export const renderType = [
  { id: 1, label: '二维模式', value: 'line', disabled: true },
  { id: 2, label: '三维模式', value: 'lit', disabled: false },
  { id: 3, label: '水体模式', value: 'water', disabled: true }
];

// 定高属性
export const altitudeProperty = [
  { id: 1, label: 'null', value: null, disabled: false },
  { id: 2, label: 'height', value: 'height', disabled: false },
  { id: 3, label: 'min_height', value: 'min_height', disabled: false }
];
// 动画类型
export const animation = [
  { id: 1, label: '无', value: null, disabled: false },
  { id: 2, label: 'swing', value: 'swing', disabled: false },
  { id: 3, label: 'easeInQuad', value: 'easeInQuad', disabled: false },
  { id: 4, label: 'easeOutQuad', value: 'easeOutQuad', disabled: false },
  { id: 5, label: 'easeInCubic', value: 'easeInCubic', disabled: false },
  { id: 6, label: 'easeOutCubic', value: 'easeOutCubic', disabled: false },
  { id: 7, label: 'easeInOutCubic', value: 'easeInOutCubic', disabled: false },
  { id: 8, label: 'easelnQuart', value: 'easelnQuart', disabled: false },
  { id: 9, label: 'easeOutQuart', value: 'easeOutQuart', disabled: false },
  { id: 10, label: 'easelnQutQuart', value: 'easelnQutQuart', disabled: false },
  { id: 11, label: 'easelnQuint', value: 'easelnQuint', disabled: false },
  { id: 12, label: 'easeOutQuint', value: 'easeOutQuint', disabled: false },
  { id: 13, label: 'easelnOutQuint', value: 'easelnOutQuint', disabled: false },
  { id: 14, label: 'easelnSine', value: 'easelnSine', disabled: false },
  { id: 15, label: 'easeOutSine', value: 'easeOutSine', disabled: false },
  { id: 16, label: 'easelnOutSine', value: 'easelnOutSine', disabled: false },
  { id: 17, label: 'easelnExpo', value: 'easelnExpo', disabled: false },
  { id: 18, label: 'easeOutExpo', value: 'easeOutExpo', disabled: false },
  { id: 19, label: 'easelnOutExpo', value: 'easelnOutExpo', disabled: false },
  { id: 20, label: 'easelnCirc', value: 'easelnCirc', disabled: false },
  { id: 21, label: 'easeOutCirc', value: 'easeOutCirc', disabled: false },
  { id: 22, label: 'easelnElastic', value: 'easelnElastic', disabled: false },
  { id: 23, label: 'easeQutElastic', value: 'easeQutElastic', disabled: false },
  { id: 24, label: 'easelnOutElastic', value: 'easelnOutElastic', disabled: false },
  { id: 25, label: 'easelnBack', value: 'easelnBack', disabled: false },
  { id: 26, label: 'easeQutBack', value: 'easeQutBack', disabled: false },
  { id: 27, label: 'easelnOutBack', value: 'easelnOutBack', disabled: false },
  { id: 28, label: 'easelnBounce', value: 'easelnBounce', disabled: false },
  { id: 29, label: 'easeOutBounce', value: 'easeOutBounce', disabled: false },
  { id: 30, label: 'easelnOutBounce', value: 'easelnOutBounce', disabled: false }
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
