/**
 * @field 如ecologicalSafety 匹配 headerConfig=>page；或如trafficOverview_track 匹配 headerConfig=>legend[value]
 * @name 名称
 * @icon 图形 word/circle/rect/line/triangle/image
 * @bgColor 背景色 #color/transparent
 * @bgImage 背景图片 url(name)/linear-gradient
 * @color 字体颜色
 * @align 垂直对齐
 */
const LegendConfig = {
  ecologicalSafety: [
    // 生态系统-生态安全格局
    // { name: '生态节点', icon: 'circle', bgColor: '#68545e' },
    { name: '主要生态廊道', icon: 'image', bgImage: 'main_road' },
    { name: '其他生态廊道', icon: 'rect', bgColor: '#5e812b' },
    { name: '生态屏障', icon: 'image', bgImage: 'ecological_screens' }
    // { name: '自然保护地', icon: 'rect', bgColor: '#267300' },
    // { name: '生态保护红底', icon: 'rect', bgColor: '#3aa700' },
    // { name: '生态源地', icon: 'rect', bgColor: '#4de600' }
  ],
  // 自然保护地
  protectedNaturalArea: [
    { name: '湿地公园', icon: 'image', bgImage: 'SD-park' },
    { name: '森林公园', icon: 'image', bgImage: 'forest_park' },
    { name: '地质公园', icon: 'image', bgImage: 'park_legend' },
    { name: '风景名胜区', icon: 'image', bgImage: 'area_legend' },
    { name: '世界自然遗产地', icon: 'image', bgImage: 'natural_legend' }
  ],
  // 生态系统-重要生态空间
  importanceEcospace: {
    '2-2-2': [
      {
        name: '生态重要性',
        icon: 'word',
        color: '#d0d0d0',
        bgColor: 'transparent',
        align: 'center'
      },
      {
        steps: ['一般', '较高'],
        icon: 'step',
        align: 'start',
        bgImage: `linear-gradient(-90deg, #147a0c 0%,  #ffffbe 100%)`
      }
    ],
    '2-2-2-1': [
      {
        name: '水源涵养服务',
        icon: 'word',
        color: '#d0d0d0',
        bgColor: 'transparent',
        align: 'center'
      },
      {
        steps: ['一般', '极高'],
        icon: 'step',
        align: 'start',
        bgImage: 'linear-gradient(-90deg, #0a0991 0%,  #b6edf0 100%)'
      }
    ],
    '2-2-2-2': [
      {
        name: '生境质量',
        icon: 'word',
        color: '#d0d0d0',
        bgColor: 'transparent',
        align: 'center'
      },
      {
        steps: ['一般', '极高'],
        icon: 'step',
        align: 'start',
        bgImage: 'linear-gradient(-90deg, #226633 0%,  #dcf5b0 100%)'
      }
    ],
    '2-2-2-3': [
      {
        name: '生态系统服务重要性',
        icon: 'word',
        color: '#d0d0d0',
        bgColor: 'transparent',
        align: 'center'
      },
      {
        steps: ['一般', '极高'],
        icon: 'step',
        align: 'start',
        bgImage: 'linear-gradient(-90deg, #64da4b 0%,  #0c0796 100%)'
      }
    ],
    '2-2-2-4': [
      {
        name: '固碳释氧服务',
        icon: 'word',
        color: '#d0d0d0',
        bgColor: 'transparent',
        align: 'center'
      },
      {
        steps: ['低', '极高'],
        icon: 'step',
        align: 'start',
        bgImage: 'linear-gradient(-90deg, #177a0d 0%,  #7a8ef5 100%)'
      }
    ],
    '2-2-2-5': [
      {
        name: '土壤保持服务',
        icon: 'word',
        color: '#d0d0d0',
        bgColor: 'transparent',
        align: 'center'
      },
      {
        steps: ['一般', '极高'],
        icon: 'step',
        align: 'start',
        bgImage: 'linear-gradient(-90deg, #9c551f 0%,  #218291 100%)'
      }
    ],
    '2-2-2-6': [
      {
        name: '生态敏感性',
        icon: 'word',
        color: '#d0d0d0',
        bgColor: 'transparent',
        align: 'center'
      },
      {
        steps: ['低', '高'],
        icon: 'step',
        align: 'start',
        bgImage: 'linear-gradient(-90deg, #10682e 0%,  #ffff00 100%)'
      }
    ]
  },
  // 重要生态空间-生态重要性
  importanceEcospace_legend: [
    {
      name: '生态重要性',
      icon: 'word',
      bgColor: 'transparent',
      color: '#d0d0d0',
      align: 'center'
    },
    {
      steps: ['一般', '较高'],
      icon: 'step',
      align: 'start',
      bgImage: `linear-gradient(-90deg, #147a0c 0%,  #ffffbe 100%)`
    }
  ],
  // 重要生态空间-永久基本农田
  importanceEcospace_legend1: [
    {
      name: '永久基本农田',
      icon: 'rectBox',
      bgColor: '#ffa881'
    },
    {
      name: '生态重要性',
      icon: 'word',
      bgColor: 'transparent',
      color: '#d0d0d0',
      align: 'center'
    },
    {
      steps: ['一般', '较高'],
      icon: 'step',
      align: 'start',
      bgImage: `linear-gradient(-90deg, #147a0c 0%,  #ffffbe 100%)`
    }
  ],
  // 重要生态空间-生态红线保护区
  importanceEcospace_legend2: [
    {
      name: '生态红线保护区',
      icon: 'rectBox',
      bgColor: '#ffbebe'
    },
    {
      name: '生态重要性',
      icon: 'word',
      bgColor: 'transparent',
      color: '#d0d0d0',
      align: 'center'
    },
    {
      steps: ['一般', '较高'],
      icon: 'step',
      align: 'start',
      bgImage: 'linear-gradient(-90deg, #147a0c 0%,  #ffffbe 100%)'
    }
  ],
  // 重要生态空间-城镇开发边界
  importanceEcospace_legend3: [
    {
      name: '城镇开发边界',
      icon: 'rectBox',
      bgColor: '#ffbee8'
    },
    {
      name: '生态重要性',
      icon: 'word',
      bgColor: 'transparent',
      color: '#d0d0d0',
      align: 'center'
    },
    {
      steps: ['一般', '较高'],
      icon: 'step',
      align: 'start',
      bgImage: 'linear-gradient(-90deg, #147a0c 0%,  #ffffbe 100%)'
    }
  ],
  biodiversity: [
    // 生态系统-生物多样性
    { name: '古驿道', icon: 'image', bgImage: 'gyd_legend' },
    { name: '绿道', icon: 'image', bgImage: 'ld_legend' },
    { name: '生物多样性', icon: 'word', color: '#d0d0d0', bgColor: 'transparent', align: 'center' },
    {
      steps: ['低', '极高'],
      icon: 'step',
      align: 'start',
      bgImage: 'linear-gradient(-90deg, #ffff00 0%,  #10682e 100%)'
    }
  ],
  country: [
    // 社会系统---农村
    { name: '广东省宜居示范村', icon: 'image', bgImage: '06' },
    {
      name: '农业韧性综合评价得分',
      icon: 'word',
      bgColor: 'transparent',
      color: '#d0d0d0',
      align: 'center'
    },
    {
      steps: ['低', '高'],
      icon: 'step',
      align: 'start',
      bgImage: 'linear-gradient(-90deg, #ff0000 0%, #ffff00 100%)'
    }
    // {
    //   name: '农村建设用地面积',
    //   icon: 'word',
    //   color: '#d0d0d0',
    //   bgColor: 'transparent',
    //   align: 'center'
    // },
    // {
    //   steps: ['多', '少'],
    //   icon: 'step',
    //   align: 'start',
    //   bgImage: 'linear-gradient(90deg, #fecc44 0%, #ffebb6 100%)'
    // }
  ],
  // 交通基础设施
  trafficOverview: [
    { name: '高速公路', icon: 'rectBox', bgColor: '#123f6e' },
    { name: '机场(现状)', icon: 'image', bgImage: 'plane-4D' },
    { name: '机场(规划)', icon: 'image', bgImage: 'plane-4C' },

    { name: '国道', icon: 'rectBox', bgColor: '#285b9b' },
    { name: '站点(现状)', icon: 'image', bgImage: 'train_green' },
    { name: '站点(规划)', icon: 'image', bgImage: 'train_xianzhuang' },

    { name: '省道', icon: 'rectBox', bgColor: '#153775' },
    { name: '高铁(现状)', icon: 'image', bgImage: 'highway_now' },
    { name: '高铁(规划)', icon: 'image', bgImage: 'gt-gh' },

    { name: '港口', icon: 'image', bgImage: 'ship-main' },
    { name: '城际(现状)', icon: 'image', bgImage: 'intercity_now' },
    { name: '城际(规划)', icon: 'image', bgImage: 'cj-gh' },
    // { name: '机场（4E）', icon: 'image', bgImage: 'plane-4E' },
    // { name: '机场（4F）', icon: 'image', bgImage: 'plane-4F' },

    {},
    { name: '普铁(现状)', icon: 'image', bgImage: 'normal_train_now' },
    { name: '普铁(规划)', icon: 'image', bgImage: 'normal_train_plan' }
  ],
  trafficOverview_track: [
    // 交通-交通概览-交通基础设施-轨道交通
    // { name: '站点', icon: 'circle', bgColor: '#ffe59f' },
    { name: '高铁', icon: 'image', bgImage: 'highway_now' },
    { name: '城际', icon: 'image', bgImage: 'intercity_now' },
    { name: '普铁', icon: 'image', bgImage: 'ordinary_railway' }
    // { name: '市域快线', icon: 'rect', bgColor: '#ce59dd' },
    // { name: '一般城市轨道', icon: 'rect', bgColor: '#f8dc55' }
  ],
  trafficOverview_road: [
    // 交通-交通概览-交通基础设施-高速公路
    { name: '高速公路', icon: 'rect', bgColor: '#ff5d5d' },
    { name: '国道', icon: 'rect', bgColor: '#5da5ff' },
    { name: '省道', icon: 'rect', bgColor: '#f9dc55' }
  ],
  trafficOverview_plane: [
    // 交通-交通概览-交通基础设施-机场航空
    { name: '4C', icon: 'image', bgImage: 'plane-4C' },
    { name: '4D', icon: 'image', bgImage: 'plane-4D' },
    { name: '4E', icon: 'image', bgImage: 'plane-4E' },
    { name: '4F', icon: 'image', bgImage: 'plane-4F' }
  ],
  trafficOverview_ship: [
    // 交通-交通概览-交通基础设施-港口航运
    { name: '主枢纽港', icon: 'image', bgImage: 'ship-hub' },
    { name: '主要港口', icon: 'image', bgImage: 'ship-main' },
    { name: '一般港口', icon: 'image', bgImage: 'ship-general' }
  ],
  statusQuoAccessibility_current: [
    // 交通-交通概览-现状可达性
    { name: '站点（现状）', icon: 'image', bgImage: 'yellow' },
    { name: '高铁（现状）', icon: 'image', bgImage: 'highway_now' },
    { name: '城际（现状）', icon: 'image', bgImage: 'intercity_now' },
    {
      name: '通勤时长(h)',
      steps: [0, 2, 4, 6],
      icon: 'step',
      bgImage: 'linear-gradient(90deg, #dc2c23 0%, #fff5b8 50%, #5a83b8 100%'
    },
    {
      name: '通勤等时圈(h)',
      steps: [0, 2, 4, 6],
      icon: 'step',
      bgImage: 'linear-gradient(90deg, #0f3666 0%, #def7ef 100%'
    }
  ],
  // 规划可达性
  statusQuoAccessibility_project: [
    // { name: '现有站点', icon: 'circle', bgColor: '#ffc000' },
    { name: '站点（在建）', icon: 'image', bgImage: 'green' },
    { name: '站点（规划）', icon: 'image', bgImage: 'orange' },
    { name: '高铁（现状）', icon: 'image', bgImage: 'highway_now' },
    { name: '城际（现状）', icon: 'image', bgImage: 'intercity_now' },
    { name: '高铁（规划）', icon: 'image', bgImage: 'gt-gh' },
    { name: '城际（规划）', icon: 'image', bgImage: 'cj-gh' },
    {
      name: '通勤时长(h)',
      steps: [0, 2, 4, 6],
      icon: 'step',
      bgImage: 'linear-gradient(90deg, #dc2c23 0%, #fff5b8 50%, #5a83b8 100%'
    },
    {
      name: '通勤等时圈(h)',
      steps: [0, 2, 4, 6],
      icon: 'step',
      bgImage: 'linear-gradient(90deg, #638bea 0%, #d3f7ed 100%'
    }
  ],
  industryDistribution: [
    // 产业-产业分布
    // { name: '企业密度', icon: 'word', bgColor: 'transparent', color: '#d0d0d0', align: 'center'},
    // { name: '', high: '高', low: '低', icon: 'linear', color: '#d0d0d0', bgImage: 'linear-gradient(90deg, rgba(44, 118, 255, 1) 0%, #f8f3cc 50%, #e63333 100%' },
    // { name: '通勤时长(h)', steps: [0,2,4,6], icon: 'step', color: '#d0d0d0', bgImage: 'linear-gradient(90deg, #0b0a92 0%, #d3f7ed 100%' },
    {
      name: '产业数量分布',
      icon: 'word',
      bgColor: 'transparent',
      color: '#d0d0d0',
      align: 'center'
    },
    {
      steps: ['少', '多'],
      icon: 'step',
      align: 'start',
      bgImage: 'linear-gradient(-270deg, #2b69b5 0%, #fab984 57%, #d62f27 100%)'
    }
    // { name: '0', icon: 'rect', bgColor: '#ffffff' },
    // { name: '0-31.78', icon: 'rect', bgColor: '#2b69b5' },
    // { name: '31.78-63.55', icon: 'rect', bgColor: '#99aebd' },
    // { name: '63.55-95.33', icon: 'rect', bgColor: '#c0ccbe' },
    // { name: '95.33-158.89', icon: 'rect', bgColor: '#e9edbe' },
    // { name: '158.89-222.44', icon: 'rect', bgColor: '#ffe9ad' },
    // { name: '222.44-317.77', icon: 'rect', bgColor: '#fab984' },
    // { name: '317.77-476.66', icon: 'rect', bgColor: '#f28d61' },
    // { name: '476.66-985.09', icon: 'rect', bgColor: '#e66043' },
    // { name: '985.09-8103.20', icon: 'rect', bgColor: '#d62f27' }
  ],
  industryDistribution_first: [
    // 产业-产业分布-第一产业
    { name: '汽车整车制造', icon: 'triangle', bgColor: '#ea4c49' },
    { name: '改装汽车制造', icon: 'triangle', bgColor: '#d257e3' },
    { name: '电车制造', icon: 'triangle', bgColor: '#00a4f5' },
    { name: '汽车零部件配件制造', icon: 'circle', bgColor: '#e3bf69' },
    { name: '高速公路', icon: 'rect', bgColor: '#00fdff' }
  ],
  provinceLinkage: [
    {
      name: '产业联系密度',
      icon: 'word',
      bgColor: 'transparent',
      color: '#d0d0d0',
      align: 'center'
    },
    {
      steps: ['弱', '强'],
      icon: 'step',
      align: 'start',
      bgImage: `linear-gradient(-270deg,#3d7fdb 0%, #d4ce8a 50%, #ffe472 64%, #fb2a2a 100%)`
    }
  ],
  // scientificEle: [
  //   // 创新-要素聚集-科研要素
  //   { name: '高等院校', icon: 'circle', bgColor: '#ffffff' },
  //   { name: '科研机构', icon: 'circle', bgColor: '#ffffff' }
  //   { name: '重大平台', icon: 'circle', bgColor: '#ffffff' }
  // ],
  // elementsEle: [
  //   // 创新-要素聚集-企业创新要素
  //   { name: '企业专利', icon: 'circle', bgColor: '#ffffff' },
  //   { name: '高新技术企业', icon: 'circle', bgColor: '#ffffff' }
  // ],
  // innovateContact: [
  //   // 创新-创新联系
  //   { name: '高新技术企业联系', icon: 'circle', bgColor: '#ffffff' },
  //   { name: '专利联系', icon: 'circle', bgColor: '#ffffff' }
  // ],
  colleges: [
    {
      name: '高等院校数量',
      icon: 'word',
      bgColor: 'transparent',
      color: '#d0d0d0',
      align: 'center'
    },
    {
      steps: ['少', '多'],
      icon: 'step',
      align: 'start',
      bgImage: `linear-gradient(-270deg,#3d7fdb 0%, #d4ce8a 50%, #ffe472 64%, #fb2a2a 100%)`
    }
  ],
  scientifInstitution: [
    {
      name: '科研机构数量',
      icon: 'word',
      bgColor: 'transparent',
      color: '#d0d0d0',
      align: 'center'
    },
    {
      steps: ['少', '多'],
      icon: 'step',
      align: 'start',
      bgImage: `linear-gradient(-270deg,#3d7fdb 0%, #d4ce8a 50%, #ffe472 64%, #fb2a2a 100%)`
    }
  ],
  patents: [
    {
      name: '企业专利数量',
      icon: 'word',
      bgColor: 'transparent',
      color: '#d0d0d0',
      align: 'center'
    },
    {
      steps: ['少', '多'],
      icon: 'step',
      align: 'start',
      bgImage: 'linear-gradient(-270deg,#3d7fdb 0%, #d4ce8a 50%, #ffe472 64%, #fb2a2a 100%)'
    }
  ],
  newHighTech: [
    {
      name: '高新技术企业数量',
      icon: 'word',
      bgColor: 'transparent',
      color: '#d0d0d0',
      align: 'center'
    },
    {
      steps: ['少', '多'],
      icon: 'step',
      align: 'start',
      bgImage: 'linear-gradient(-270deg,#3d7fdb 0%, #d4ce8a 50%, #ffe472 64%, #fb2a2a 100%)'
    }
  ],
  // 农业
  farming: [
    // 社会系统-农业
    {
      name: '农业韧性综合评价得分',
      icon: 'word',
      bgColor: 'transparent',
      color: '#d0d0d0',
      align: 'center'
    },
    {
      steps: ['低', '高'],
      icon: 'step',
      align: 'start',
      bgImage: 'linear-gradient(-90deg, #ff0000 0%, #ffff00 100%)'
    }
    // { name: '20.71-23.88', icon: 'rect', bgColor: '#11387b', align: 'center' },
    // { name: '23.89-28.61', icon: 'rect', bgColor: '#2852b4', align: 'center' },
    // { name: '28.62-32.37', icon: 'rect', bgColor: '#0066d7', align: 'center' },
    // { name: '32.38-35.02', icon: 'rect', bgColor: '#3173fd', align: 'center' },
    // { name: '35.03-37.91', icon: 'rect', bgColor: '#3097fe', align: 'center' },
    // { name: '37.92-39.38', icon: 'rect', bgColor: '#149edd', align: 'center' },
    // { name: '39.39-40.03', icon: 'rect', bgColor: '#40c2ff', align: 'center' },
    // { name: '40.04-40.54', icon: 'rect', bgColor: '#7ddb91', align: 'center' },
    // { name: '40.55-49.04', icon: 'rect', bgColor: '#2cefe7', align: 'center' },
    // { name: '49.05-57.08', icon: 'rect', bgColor: '#9df0fe', align: 'center' }
  ],
  // 典型文化资源
  culturalResources: [
    { name: '历史文化名城', icon: 'image', bgImage: 'icon-cheng' },
    { name: '历史文化名镇', icon: 'image', bgImage: 'icon-zhen' },
    { name: '历史文化街区', icon: 'image', bgImage: 'icon-jiequ' },
    { name: '历史文化名村', icon: 'image', bgImage: 'cun_legend' },
    { name: '红色文化资源', icon: 'image', bgImage: 'redFlag_default' }
    // {
    //   name: '国家级 历史文化名城、名镇、街区',
    //   icon: 'image',
    //   bgImage: 'star_legend'
    // },
    // {
    //   name: '省级 历史文化名城、名镇、街区',
    //   icon: 'image',
    //   bgImage: 'rangeCircle_blue'
    // }
  ],
  // 红色文化-省内
  province: [
    { name: '岭南文化人文遗存精品线路', icon: 'image', bgImage: 'highway_now' },
    { name: '奋进大湾区逐梦新时代精品线路', icon: 'image', bgImage: 'intercity_now' },
    { name: '红色广州革命之城精品线路景点', icon: 'image', bgImage: 'blue' },
    { name: '中央苏区', icon: 'image', bgImage: 'center' },
    { name: '重要红色革命遗址', icon: 'image', bgImage: 'redFlag_default' },
    { name: '红色旅游景点', icon: 'image', bgImage: 'redFlag_small' }
  ],
  // 旅游
  maikol_minsu: [
    { name: '古驿道', icon: 'image', bgImage: 'gyd_legend' },
    { name: '绿道', icon: 'image', bgImage: 'ld_legend' },
    { name: '滨海旅游公路', icon: 'image', bgImage: 'sea_road' },
    { name: '酒店', icon: 'image', bgImage: 'circular_yellow' },
    { name: '民宿', icon: 'image', bgImage: '04' }
  ],
  maikol_jingdian: [
    { name: '古驿道', icon: 'image', bgImage: 'gyd_legend' },
    { name: '绿道', icon: 'image', bgImage: 'ld_legend' },
    { name: '滨海旅游公路', icon: 'image', bgImage: 'sea_road' },
    { name: '旅游景区', icon: 'image', bgImage: 'circular_yellow' },
    // { name: '风景名胜区', icon: 'image', bgImage: 'area_legend' },
    { name: '文物景点', icon: 'image', bgImage: '04' }
  ],
  maikol_hotel: [
    // 社会系统-旅游-酒店
    {
      name: '酒店数量分布',
      icon: 'word',
      bgColor: 'transparent',
      color: '#d0d0d0',
      align: 'center'
    },
    {
      steps: ['少', '多'],
      icon: 'step',
      align: 'start',
      bgImage: `linear-gradient(-90deg, #ffa600 0%, #e6e019 35%, #26b038 69%, #10682e 100%)`
    }
  ],
  maikol_house: [
    // 社会系统-旅游-民宿
    {
      name: '民宿数量分布',
      icon: 'word',
      bgColor: 'transparent',
      color: '#d0d0d0',
      align: 'center'
    },
    {
      steps: ['少', '多'],
      icon: 'step',
      align: 'start',
      bgImage: 'linear-gradient(-90deg, #ffa600 0%, #e6e019 35%, #26b038 69%, #10682e 100%)'
    }
  ],
  scenicSpots_point: [
    // 社会系统-旅游-旅游景区
    {
      name: '旅游景区数量分布',
      icon: 'word',
      bgColor: 'transparent',
      color: '#d0d0d0',
      align: 'center'
    },
    {
      steps: ['少', '多'],
      icon: 'step',
      align: 'start',
      bgImage: 'linear-gradient(-90deg, #ffa600 0%, #e6e019 35%, #26b038 69%, #10682e 100%)'
    }
  ],
  scenicSpots_area: [
    // 社会系统-旅游-风景名胜区
    {
      name: '风景名胜区数量分布',
      icon: 'word',
      bgColor: 'transparent',
      color: '#d0d0d0',
      align: 'center'
    },
    {
      steps: ['少', '多'],
      icon: 'step',
      align: 'start',
      bgImage: 'linear-gradient(-90deg, #ffff00 0%, #e6e019 35%, #26b038 69%, #10682e 100%)'
    }
  ],
  scenicSpots_history: [
    // 社会系统-旅游-文物景点
    {
      name: '文物景点数量分布',
      icon: 'word',
      bgColor: 'transparent',
      color: '#d0d0d0',
      align: 'center'
    },
    {
      steps: ['少', '多'],
      icon: 'step',
      align: 'start',
      bgImage: 'linear-gradient(-90deg, #ff6c00 0%, #e6e019 35%, #26b038 69%, #10682e 100%)'
    }
    // { name: '低', icon: 'rect', bgColor: '#091a7a' },
    // { name: '中等', icon: 'rect', bgColor: '#1939b7' },
    // { name: '较高', icon: 'rect', bgColor: '#3366ff' },
    // { name: '高', icon: 'rect', bgColor: '#84a9ff' },
    // { name: '及高', icon: 'rect', bgColor: '#abff00' }
  ],
  // 人口变化--人口密度
  populationChange_midu: [
    { name: '人口密度', icon: 'word', bgColor: 'transparent', color: '#d0d0d0', align: 'center' },
    {
      steps: ['低', '高'],
      icon: 'step',
      align: 'start',
      bgImage: 'linear-gradient(90deg, #112676 0%, #98ffc6 35%, #dde161 69%, #dd3b3b 100%)'
    }
  ],
  // 人口变化--2001年-2010年人口增量
  populationChange_zengliang: [
    {
      name: '2001年-2010年人口增量（万人）',
      icon: 'word',
      bgColor: 'transparent',
      color: '#d0d0d0',
      align: 'center'
    },
    {
      steps: ['少', '多'],
      icon: 'step',
      align: 'start',
      bgImage: 'linear-gradient(90deg, #ddd554 0%,#d8a41c 50%, #ea5d42 100%)'
    }
  ],
  // 人口变化--2011年-2020年人口增量
  populationChange_zengliang_1: [
    {
      name: '2011年-2020年人口增量（万人）',
      icon: 'word',
      bgColor: 'transparent',
      color: '#d0d0d0',
      align: 'center'
    },
    {
      steps: ['负增长', '0', '正增长'],
      icon: 'step',
      align: 'start',
      bgImage:
        'linear-gradient(90deg, #316015 0%, #6a8a19 35%, #ddd554 69%,#d8a41c 80%, #ea5d42 100%)'
    }
  ],
  // 城市发展--人口分布--广东省
  distribution_canton: [
    {
      name: '广东省人口数量分布',
      icon: 'word',
      bgColor: 'transparent',
      color: '#d0d0d0',
      align: 'center'
    },
    {
      steps: ['少', '多'],
      icon: 'step',
      align: 'start',
      bgImage: 'linear-gradient(-90deg, #fb2a2a 0%, #ffe472 40%,#9effc7 60%,#3d7fdb 100%)'
    }
  ],
  // 城市发展--人口-人口流动-珠三角
  populationMobility_river: [
    {
      name: '珠三角人口数量分布',
      icon: 'word',
      bgColor: 'transparent',
      color: '#d0d0d0',
      align: 'center'
    },
    {
      steps: ['少', '多'],
      icon: 'step',
      align: 'start',
      bgImage: 'linear-gradient(-90deg, #fb2a2a 0%, #ffe472 40%,#9effc7 60%,#3d7fdb 100%)'
    }
  ],

  populationMobility_canton: [
    // 城市发展--人口流动--广东省
    {
      name: '流动人口',
      icon: 'word',
      bgColor: 'transparent',
      color: '#d0d0d0',
      align: 'center'
    },
    {
      steps: ['少', '多'],
      icon: 'step',
      align: 'start',
      bgImage: 'linear-gradient(-270deg, #3d7fdb 0%, #d4ce8a 50%, #ffe472 64%, #fb2a2a 100%)'
    }
  ],
  // 城市发展--产业-产业联系-投资联系-广东省
  investContact: [
    {
      name: '联系强度',
      icon: 'word',
      bgColor: 'transparent',
      color: '#d0d0d0',
      align: 'center'
    }
  ],
  // 城市发展--产业-产业联系-总部分支联系
  HeadquartersBranchConcat: [
    {
      name: '联系强度',
      icon: 'word',
      bgColor: 'transparent',
      color: '#d0d0d0',
      align: 'center'
    }
  ],
  // 高新技术企业联系
  innovateContact: [
    {
      name: '联系强度',
      icon: 'word',
      bgColor: 'transparent',
      color: '#d0d0d0',
      align: 'center'
    }
  ],
  // 空间治理-存量空间开发强度评价
  spaceGovernanceP1: [
    { name: '优先更新存量单元', icon: 'rectBox', bgColor: '#fc7f7d' },
    { name: '可视度更新存量单元', icon: 'rectBox', bgColor: '#fcbfbd' },
    { name: '待完善配套存量单元', icon: 'rectBox', bgColor: '#3952b7' },
    { name: '现状保留存量单元', icon: 'rectBox', bgColor: '#8996ca' },
    { name: '非存量主导单元', icon: 'rectBox', bgColor: '#e1e1e1' }
  ],
  // 空间治理-自然资源资产价值评估
  spaceGovernanceP2: [
    {
      name: '资产价值',
      icon: 'word',
      bgColor: 'transparent',
      color: '#d0d0d0',
      align: 'center'
    },
    {
      steps: ['低', '高'],
      icon: 'step',
      align: 'start',
      bgImage: 'linear-gradient(90deg, #7A85D6 0%, #D2FFFF 50%, #FFFBD4 64%, #F9B9C1 100%)'
    }
  ]
};
LegendConfig.investContact.push(LegendConfig.populationMobility_canton[1]);
LegendConfig.HeadquartersBranchConcat.push(LegendConfig.populationMobility_canton[1]);
LegendConfig.innovateContact.push(LegendConfig.populationMobility_canton[1]);

export { LegendConfig as default };
