/*
 * @Author: Su
 * @Date: 2023-10-17 16:38:02
 * @LastEditTime: 2025-10-09 11:43:12
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @Description:
 * @FilePath: \funcity-ide\src\option\layerConfig.js
 */
import { uuid } from '@/utils/util';
import { ToneMappingMode } from 'postprocessing';

// 默认灯光数据
export const defaultLight = {
  index: uuid(),
  tabsName: '聚光灯',
  show: true,
  type: 'spotLight',
  intensity: 1,
  color: `rgba(255, 255, 255, 1)`,
  skyColor: `rgba(255, 255, 255, 1)`,
  groundColor: `rgba(255, 255, 255, 1)`,
  distance: 3000,
  rotateY: -180,
  rotateX: -50,
  angle: 60,
  position: [1000, 1000, 1000],
  target: [0, 0, 0],
  isFllowCamera: false,
  isCastShadow: true,
  bias: 0.0001,
  mapSize: '2048,2048',
  radius: 100,
  focus: 1,
  isHelper: false
};
// 默认空间特效json
export const defaultSpaceEffect = {
  index: uuid(), // uuid
  tabsName: '特效1', // tab名称
  show: false, // 启用
  type: '', // 类型
  offsetX: 0, // 偏移X
  offsetY: 0, // 偏移Y
  offsetZ: 0, // 偏移Z
  radius: 100, // 半径
  minHeight: 0, // 最小高度
  maxHeight: 500, // 最大高度
  size: 10, // 尺寸
  density: 50, // 密度
  direction: 0, // 方向
  color: 'rgba(255, 255, 255, 1)', // 颜色
  brightness: 1, // 亮度
  lineWidth: 0.5, // 线宽
  scale: 1, // 个体缩放
  speed: 2, // 速度
  interval: 2, // 间隔
  minViewDistance: 0, // 最小可视距离
  maxViewDistance: 2000, // 最大可视距离
  center: [0, 0, 0], // 偏移
  bounds: [0, 0, 0, 0], // 范围-水平最小值/最大值 垂直最小值/最大值
  imgurl: '', // 特效贴图
  height: 0, // 最小高度
  lineNum: 600, // 密度
  count: 2, // 速度
  position: [0, 1500, 0], // 雨、雪偏移
  isCloud: true, // 是否多云
  isThunder: false, // 是否打雷
  // count: 20000, // 密度
  area: 3000 //  范围
};
// 校验规则：正整数和0
export const validateNonnegative = () => (rule, value, callback) => {
  if (/^([0]|[1-9][0-9]*)$/.test(value) === false) {
    callback(new Error('请输入一个正确的数值'));
  } else {
    callback();
  }
};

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
  ],
  isNumber: [
    {
      isRequired: true,
      validator: (rule, value, callback) => {
        if (value === '') callback(new Error('不能为空'));
        else if (/^([0]|[1-9][0-9]*)$/.test(value) === false) {
          callback(new Error('请输入一个正确的数值'));
        } else {
          callback();
        }
      },
      trigger: 'change'
    }
  ],
  sceneName: [
    {
      required: true,
      validator: (rule, value, callback) => {
        if (value === '' || value === null || value === undefined) {
          callback(new Error('不能为空'));
        } else if (value.length > 20) {
          callback(new Error('长度不能超过20个字符'));
        } else {
          callback();
        }
      },
      trigger: ['blur', 'change', 'input']
    }
  ]
};
export const tileType = [
  { id: 1, label: 'wmts', value: 'wmts' },
  { id: 2, label: 'wms', value: 'wms' },
  { id: 3, label: 'arcgis', value: 'arcgis' }
];

export const versionType = [
  { id: 1, label: '1.1.0', value: '1.1.0' },
  { id: 1, label: '1.1.1', value: '1.1.1' },
  { id: 1, label: '1.3.0', value: '1.3.0' }
];

export const maxGPUMemory = [
  { id: 1, label: '256', value: 256 },
  { id: 2, label: '512', value: 512 },
  { id: 3, label: '1024', value: 1024 },
  { id: 4, label: '2048', value: 2048 },
  { id: 5, label: '4096', value: 4096 }
];

export const loadingAccuracy = [
  { id: 1, label: '2', value: 2 },
  { id: 2, label: '4', value: 4 },
  { id: 3, label: '8', value: 8 },
  { id: 4, label: '16', value: 16 },
  { id: 5, label: '32', value: 32 },
  { id: 6, label: '64', value: 64 }
];

export const imageType = [
  { id: 1, label: 'png', value: 'png' },
  { id: 2, label: 'jpeg', value: 'jpeg' },
  { id: 3, label: 'gif', value: 'gif' },
  { id: 4, label: 'tiles', value: 'tiles' }
];

export const wmsFormatType = [
  { id: 1, label: 'image/png', value: 'image/png' },
  { id: 2, label: 'image/jpg', value: 'image/jpg' }
];

export const wmsIsTransparent = [
  { id: 1, label: 'true', value: true },
  { id: 2, label: 'false', value: false }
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
export const UVType = [
  { id: 1, label: '平铺', value: '平铺', disabled: false },
  { id: 2, label: '拉伸', value: '拉伸', disabled: false }
];
export const windowFillUVType = [
  { id: 1, label: '环绕', value: '环绕', disabled: false },
  { id: 2, label: '随贴图', value: '随贴图', disabled: false }
];
// 质量
export const quality = [
  { id: 1, label: '高', value: 'high', disabled: false },
  { id: 2, label: '中', value: 'medium', disabled: false },
  { id: 3, label: '低', value: 'low', disabled: false }
];
// 质量
export const qualityAll = [
  { id: 1, label: '低', value: 256, disabled: false },
  { id: 2, label: '普通', value: 512, disabled: false },
  { id: 3, label: '高', value: 1024, disabled: false },
  { id: 4, label: '极高', value: 1920, disabled: false },
  { id: 5, label: '最高', value: 2048, disabled: false }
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
// 图层类别
export const layerStatus = [
  'ThreeLayer',
  'TileLayer',
  'VectorLayer',
  'VectorTileLayer',
  'GeoJSONVectorTileLayer',
  'GLTFLayer',
  'PointLayer',
  'LineStringLayer',
  'PolygonLayer',
  'Geo3DTilesLayer'
];
// 灯光类型
export const lightType = [
  { label: '环境光', value: 'ambientLight' },
  { label: '平行光', value: 'directionalLight' },
  // { label: '点光源', value: 'pointLight' },
  { label: '聚光灯', value: 'spotLight' }
  // { label: '半球光', value: 'hemiLight' }
];
export const colorType = [
  { label: 'LINEAR', value: 'ambientLight' },
  { label: 'REINHARD', value: 'directionalLight' },
  { label: 'REINHARD2 ADAPTIVE', value: 'pointLight' },
  { label: 'REINHARD2', value: 'spotLight' },
  { label: 'UNCHARTED2', value: 'hemiLight' },
  { label: 'OPTIMIZED CINEON', value: 'hemiLight' },
  { label: 'ACES FILMIC', value: 'hemiLight' },
  { label: 'AGX', value: 'hemiLight' },
  { label: 'ACES NEUTRAL', value: 'hemiLight' }
];
export const toneMappingMode = Object.entries(ToneMappingMode).map((item) => ({
  label: item[0],
  value: item[1]
})) || [
  { label: 'LINEAR', value: 'LINEAR' },
  { label: 'REINHARD', value: 1 },
  { label: 'REINHARD2', value: 2 },
  { label: 'REINHARD2_ADAPTIVE', value: 3 },
  { label: 'UNCHARTED2', value: 4 },
  { label: 'OPTIMIZED_CINEON', value: 5 },
  { label: 'CINEON', value: 5 },
  { label: 'ACES_FILMIC', value: 6 },
  { label: 'AGX', value: 7 },
  { label: 'NEUTRAL', value: 8 }
];
// 灯光阴影质量
export const mapSize = [
  { label: '超高', value: '16384,16384' },
  { label: '高', value: '8192,8192' },
  { label: '中', value: '2048,2048' },
  { label: '低', value: '512,512' }
];
// 环境贴图
export const environmentType = [
  { label: 'hdr', value: 'hdr' },
  { label: 'neutral', value: 'neutral' },
  { label: '无', value: 'none' }
];
export const toneMappingType = [
  { label: 'ACESFilmic', value: 4 },
  { label: 'Linear', value: 1 }
];
// 色彩空间
export const colorSpaceType = [
  { label: 'LinearTransfer', value: 'srgb-linear' },
  { label: 'SRGBTransfer', value: 'srgb' }
];
export const dofMaxblur = [
  { label: '天空盒', value: 'skyBox' },
  { label: '图片', value: 'image' },
  { label: '颜色', value: 'color' },
  { label: '无背景', value: 'noBackGround' }
];
// 云层类型
export const cloudType = [
  { label: '高层云', value: 0 },
  { label: '双层云', value: 1 },
  { label: '积云', value: 2 },
  { label: '积雨云', value: 3 }
];

// 云层类型选项
export const cloudTypeOptions = [
  { label: '积云', value: 'r' },
  { label: '高积云', value: 'g' },
  { label: '高层云', value: 'b' }
];

// 云渲染质量选项
export const cloudQualityOptions = [
  { label: '低', value: 'low' },
  { label: '中', value: 'medium' },
  { label: '高', value: 'high' }
];

export const spaceEffectType = [
  // {
  //   label: '萤火虫',
  //   value: 'glowworm'
  // },
  // {
  //   label: '烟花',
  //   value: 'fireworks'
  // },
  {
    label: '信息雨',
    value: 'skyFlyLine'
  },
  {
    label: '雨',
    value: 'rain'
  },
  {
    label: '雪',
    value: 'snow'
  }
  // {
  //   label: '道路实线',
  //   value: 'soildLine'
  // },
  // {
  //   label: '围墙',
  //   value: 'repeatWall'
  // }
];
export const lutMap = [
  {
    label: '暮光',
    value: 'Arabica 12'
  },
  {
    label: '青松',
    value: 'Chemical 168'
  },
  {
    label: '灰度',
    value: 'Clayton 33'
  },
  {
    label: '老街',
    value: 'Django 25'
  },
  {
    label: '褪色',
    value: 'Faded 47'
  },
  {
    label: '庞贝城',
    value: 'Fusion 88'
  },
  {
    label: '粉黛',
    value: 'Hyla 68'
  },
  {
    label: '碧波',
    value: 'Lenox 340'
  },
  {
    label: '白日梦',
    value: 'Lucky 64'
  },
  {
    label: '沙尘暴',
    value: 'Paladin 1875'
  },
  {
    label: '西西里',
    value: 'Pasadena 21'
  },
  {
    label: '莫奈',
    value: 'Pitaya 15'
  },
  {
    label: '江南',
    value: 'Sprocket 231'
  },
  {
    label: '糖果',
    value: 'Teigen 28'
  },
  {
    label: '暗房',
    value: 'Zeke 39'
  }
];
export const layerLinesDic = [
  {
    label: '普通线',
    value: '普通线',
    disabled: false
  },
  {
    label: '3D飞线',
    value: '3D飞线',
    disabled: false
  },
  {
    label: '聚合线',
    value: '聚合线',
    disabled: true
  },
  {
    label: '3D围栏',
    value: '3D围栏',
    disabled: false
  },
  {
    label: '地下管线',
    value: '地下管线',
    disabled: false
  }
];
export const layerPointsDic = [
  {
    label: '常规点',
    value: '常规点',
    disabled: false
  },
  {
    label: '荧光点',
    value: '荧光点',
    disabled: false
  },
  {
    label: '热力图',
    value: '热力图',
    disabled: false
  },
  {
    label: '三维热力',
    value: '三维热力',
    disabled: false
  },
  {
    label: '柱状热力',
    value: '柱状热力',
    disabled: false
  },
  {
    label: '海量点',
    value: '海量点',
    disabled: false
  },
  {
    label: '模型点',
    value: '模型点',
    disabled: false
  },
  {
    label: '点聚合',
    value: '点聚合',
    disabled: false
  },
  {
    label: '网格聚合',
    value: '网格聚合',
    disabled: true
  }
];
export const layerPolygonsDic = [
  {
    label: '区域面',
    value: '区域面',
    disabled: false
  },
  {
    label: '建筑效果',
    value: '建筑效果',
    disabled: false
  },
  {
    label: '水体效果',
    value: '水体效果',
    disabled: false
  }
];
export const markerType = [
  { label: '椭圆', value: 'ellipse' },
  { label: '十字形', value: 'cross' },
  { label: 'X', value: 'x' },
  { label: '菱形', value: 'diamond' },
  { label: '条形', value: 'bar' },
  { label: '正方形', value: 'square' },
  { label: '三角形', value: 'triangle' },
  { label: '钉', value: 'pin' },
  { label: '饼图', value: 'pie' },
  { label: '矩形', value: 'rectangle' }
];
export const heightKey = [
  { label: '无', value: '无' },
  { label: '孪生体ID', value: '孪生体ID' },
  { label: 'JA_ID', value: 'JA_ID' },
  { label: 'MESH', value: 'MESH' },
  { label: 'TYPE', value: 'TYPE' }
];
export const polygonRenderType = [
  { label: '普通线', value: '普通线' },
  { label: '3d围栏', value: '3d围栏' }
];
export const tubeType = [
  { label: '圆形管', value: 'round-tube' }
  // { label: '方形管', value: 'square-tube' }
];
export const metricType = [
  { label: 'm', value: 'm' },
  { label: 'cm', value: 'cm' }
];
export const emitMultiplicative = [
  { label: '相加', value: 0 },
  { label: '相乘', value: 1 }
];
export const direction = [
  { label: '向上', value: 0 },
  { label: '向右', value: 1 },
  { label: '向左', value: 2 },
  { label: '向下', value: 3 }
];
export const backgroundType = [
  { label: '颜色', value: '颜色' },
  // { label: '背景图', value: '背景图' },
  { label: '天空盒', value: '天空盒' }
];

export const sysFontFamily = [
  { label: 'Serif-字体', value: 'sans-serif' },
  { label: 'Arial-字体', value: 'Arial' },
  { label: '思源黑体-Normal', value: 'siayuan-normal' },
  { label: '思源黑体-Regular', value: 'siayuan-regular' },
  { label: '思源黑体-Bold', value: 'siayuan-bold' },
  { label: 'DIN-粗体', value: 'DIN-Bold' },
  { label: 'DIN-黑体', value: 'DIN-Black' },
  { label: 'DIN-黑斜体', value: 'DIN-BlackItalic' },
  { label: 'DIN-粗斜体', value: 'DIN-BoldItalic' },
  { label: 'DINCond-粗体', value: 'DINCond-Bold' },
  { label: 'DINCond-细体', value: 'DINCond-Light' },
  { label: 'DINCond-中等体', value: 'DIN-Bold-Medium' },
  { label: 'DIN-细体', value: 'DIN-Light' },
  { label: 'DIN-细斜体', value: 'DIN-LightItalic' },
  { label: 'DIN-中等斜体', value: 'DIN-MediumItalic' },
  { label: 'DIN-常规体', value: 'DIN-Regular' },
  { label: 'DIN-常规斜体', value: 'DIN-RegularItalic' },
  { label: 'D-DIN-压缩体', value: 'D-DINCondensed' },
  { label: 'D-DIN-压缩粗体', value: 'D-DINCondensed-Bold' },
  { label: 'OPPO Sans字体', value: 'OppOOPPOSans' },
  { label: '庞门正道标题体', value: 'PangMenZhengDaoBiaoTiTi-1' },
  { label: '庞门正道粗书体', value: 'PangMenZhengDaoCuShuTi-2' },
  { label: '阿里巴巴普惠体', value: 'Alibaba-PuHuiTi-Regular' },
  { label: '造字工房悦黑', value: '造字工房悦黑' },
  { label: '优设标题黑', value: '优设标题黑' },
  { label: '液晶字体', value: 'DigifaceWide_Regular' },
  { label: '钉钉进步体', value: 'DingTalk_JinBuTi_Regular' },
  { label: '方正兰亭中黑简体1', value: '方正兰亭中黑_简体' },
  { label: '方正兰亭中黑简体2', value: 'FZLTZHJW' },
  { label: '方正兰亭黑简体', value: '方正兰亭黑简体' },
  { label: '方正兰亭纤黑简体', value: '方正兰亭纤黑简体' },
  { label: '创客贴金刚体', value: 'ChuangKeTieJinGangTi' },
  { label: '斗鱼字体', value: 'DOUYU_Font' },
  { label: '斗鱼追光体', value: 'DY追光体' },
  { label: 'GrtskTera-细体', value: 'GrtskTera-Light' },
  { label: 'GrtskTera-中等体', value: 'GrtskTera-Medium' },
  { label: 'GrtskTera-半粗体', value: 'GrtskTera-Semibold' },
  { label: 'GrtskTera-Thin', value: 'GrtskTera-Thin' }
];

// 发射器形状
export const emitterShape = [
  { label: '矩形', value: 'BOX' },
  { label: '圆形', value: 'DISC' }
];

export const layerMenu = {
  瓦片图层: 'tilelayer',
  矢量切片: '矢量切片',
  geojson: 'geojson',
  倾斜摄影: '3Dtileslayer',
  BIM: 'BIM',
  点云: 'pointcloudlayer',
  高斯溅射: 'gaussianLayer',
  地形服务: '地形服务',
  model: 'model',
  雨: 'Rain',
  雪: 'Snow',
  上升粒子: 'riseNode',
  上升飞线: 'SkyFlyLine',
  特效面: 'planeEffect',
  喷射粒子: 'particleEmitter',
  流动线: 'lineArea',
  云层: 'clouds',
  '点阵（全球海洋、陆地）': 'vecPointArea',
  '矢量面（全球海洋、陆地）': 'vec',
  地球面: 'plane'
};

export const layerList = {
  我的数据: 0,
  fun城市: 0,
  fun地球: 0
};

// 默认显示的城市图层
export const defaultCityLayer = ['建筑', '绿地', '水系', '高速公路', '国道', '省道', '区划'];
