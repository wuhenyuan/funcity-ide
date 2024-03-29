import { quality, qualityAll, backgroundType } from '@/option/layerConfig';
import { acceptList } from '../../../option/config';

// 外部场景
export const sceneForm = [
  {
    name: '有向光',
    disabled: false,
    model: 'dirctionLight',
    type: 'collapse',
    config: [
      {
        type: `slider-input`,
        name: '方向 X',
        model: 'dirctionX',
        min: -1,
        max: 1,
        step: 0.01
      },
      {
        type: `slider-input`,
        name: 'Y',
        model: 'dirctionY',
        min: -1,
        max: 1,
        step: 0.01
      },
      {
        type: `slider-input`,
        name: 'Z',
        model: 'dirctionZ',
        min: -1,
        max: 1,
        step: 0.01
      },
      {
        type: 'color',
        name: '颜色',
        model: 'color',
        format: 'rgb'
      }
    ]
  },
  {
    name: '阴影',
    disabled: true,
    model: 'shadow',
    subModel: 'enable',
    type: 'collapse',
    config: [
      { type: 'select', name: '质量', model: 'quality', data: quality },
      { type: 'color', name: '颜色', model: 'color', format: 'rgb' },
      { type: `slider-input`, name: '透明度', model: 'opacity', min: 0, max: 1, step: 0.01 },
      { type: `slider-input`, name: '模糊偏移', model: 'blurOffset', min: 1, max: 3, step: 1 }
    ]
  },
  {
    name: '环境光',
    disabled: false,
    model: 'ambient',
    type: 'collapse',
    config: [
      {
        type: 'hdr',
        name: 'HDR',
        model: 'HDR',
        accept: acceptList['3'],
        resourceType: '3',
        resouceUpload: true,
        showFileList: true
      },
      { type: `slider-input`, name: '色相', model: 'hue', min: -1, max: 1, step: 0.01 },
      { type: `slider-input`, name: '饱和度', model: 'saturability', min: -1, max: 1, step: 0.01 },
      { type: `slider-input`, name: '明度', model: 'brightness', min: -1, max: 1, step: 0.01 },
      { type: `slider-input`, name: '曝光', model: 'exposure', min: 0, max: 5, step: 0.001 },
      { type: `slider-input`, name: '方向', model: 'orientation', min: 0, max: 360, step: 0.01 },
      { type: 'select', name: '质量', model: 'quality', data: qualityAll }
    ]
  },
  {
    name: '天空盒',
    disabled: true,
    model: 'skyBox',
    subModel: 'enable',
    type: 'collapse',
    config: [
      {
        type: 'select',
        name: '背景类型',
        model: 'backgroundType',
        data: backgroundType
      },
      {
        type: 'color',
        name: '背景样式',
        model: 'backgroundColor',
        format: 'rgb',
        concat: 'backgroundType',
        concatResult: '颜色'
      },
      {
        type: 'upload',
        name: '背景样式',
        model: 'backgroundUrl',
        accept: ['.zip'],
        // accept: ['.png', '.jpg'],
        resourceType: 5,
        showFileList: true,
        resouceUpload: true,
        concat: 'backgroundType',
        concatResult: '天空盒'
      }
    ]
  }
];
// 特效
export const specialEffectsForm = [
  {
    name: '抗锯齿',
    disabled: true,
    model: 'antialias',
    subModel: 'enable',
    type: 'collapse',
    config: [
      { type: 'switch', name: 'TAA', model: 'taa' }
      // { type: `slider-input`, name: '抖动量', model: 'taa' }
    ]
  },
  {
    name: '开启反射',
    model: 'ssr',
    disabled: false,
    type: 'switch',
    subModel: 'enable'
    // config: [{ type: 'switch', name: '是否开启', model: 'enable' }]
  },
  {
    name: '泛光',
    disabled: true,
    model: 'bloom',
    subModel: 'enable',
    type: 'collapse',
    config: [
      { type: `slider-input`, name: '最小阈值', model: 'threshold' },
      { type: `slider-input`, name: '强度因子', model: 'factor' },
      { type: `slider-input`, name: '泛光半径', model: 'radius' }
    ]
  },
  {
    name: '环境光遮蔽阴影',
    disabled: true,
    model: 'ssao',
    subModel: 'enable',
    type: 'collapse',
    config: [
      { type: `slider-input`, name: '阴影偏移', model: 'bias' },
      { type: `slider-input`, name: '遮蔽半径', model: 'radius' },
      { type: `slider-input`, name: '强度因子', model: 'intensity' }
    ]
  },
  {
    name: '锐化',
    disabled: true,
    model: 'sharpen',
    subModel: 'enable',
    type: 'collapse',
    config: [{ type: `slider-input`, name: '强度因子', model: 'factor' }]
  }
];
// 视角
export const visualAngleForm = [];
