// 各个页面左侧菜单
export const menuTag = {
  // 数据管理
  source: [
    {
      id: -2,
      label: '全部数据',
      name: 'all',
      icon: `folder-close`,
      children: [],
      outsider: true,
      add: false
    },
    {
      id: -1,
      label: '数据分组',
      name: 'grouped',
      icon: `folder-close`,
      children: [],
      outsider: true,
      add: true
    },
    {
      id: 0,
      label: '未分组',
      name: 'ungrouped',
      icon: `folder-close`,
      children: [],
      outsider: true,
      add: false
    }
  ],
  // 大屏应用 - 0是未分组 -1是除去未分组的 -2是所有的
  display: [
    {
      id: -2,
      label: '全部应用',
      name: 'all',
      icon: `folder-close`,
      children: [],
      outsider: true,
      add: false
    },
    {
      id: -1,
      label: '应用分组',
      name: 'grouped',
      icon: `folder-close`,
      children: [],
      outsider: true,
      add: true
    },
    {
      id: 0,
      label: '未分组',
      name: 'ungrouped',
      icon: `folder-close`,
      children: [],
      outsider: true,
      add: false
    }
  ],
  // 三维场景 - 0是未分组 -1是除去未分组的 -2是所有的
  map: [
    {
      id: -2,
      label: '全部场景',
      name: 'all',
      icon: `folder-close`,
      children: [],
      outsider: true,
      add: false
    },
    {
      id: -1,
      label: '场景分组',
      name: 'grouped',
      icon: `folder-close`,
      children: [],
      outsider: true,
      add: true
    },
    {
      id: 0,
      label: '未分组',
      name: 'ungrouped',
      icon: `folder-close`,
      children: [],
      outsider: true,
      add: false
    }
  ],
  // 资产
  assets: [
    {
      id: 1,
      label: '页面资产',
      name: 'pageGroups',
      icon: `folder-close`,
      children: [
        {
          id: '0',
          pid: 1, // 对应页面资产的groupId
          label: '未分组',
          outsider: true
        }
      ],
      outsider: true,
      add: true,
      groupId: -2
    },
    {
      id: 2,
      label: '场景资产',
      name: 'modelGroups',
      icon: `folder-close`,
      children: [
        {
          id: '0',
          pid: 2, // 对应场景资产的groupId
          label: '未分组',
          outsider: true
        }
      ],
      outsider: true,
      add: true,
      groupId: -2
    },
    {
      id: 3,
      label: '系统页面资产',
      name: 'systemPageGroups',
      icon: `folder-close`,
      children: [],
      outsider: true,
      add: false,
      groupId: -2
    },
    {
      id: 4,
      label: '系统场景资产',
      name: 'systemModelGroups',
      icon: `folder-close`,
      children: [],
      outsider: true,
      add: false,
      groupId: -2
    }
  ],
  // 城市编辑器场景 - 0是未分组 -1是除去未分组的 -2是所有的
  cityMap: [
    {
      id: -2,
      label: '全部场景',
      name: 'all',
      icon: `folder-close`,
      children: [],
      outsider: true,
      add: false
    },
    {
      id: -1,
      label: '场景分组',
      name: 'grouped',
      icon: `folder-close`,
      children: [],
      outsider: true,
      add: true
    },
    {
      id: 0,
      label: '未分组',
      name: 'ungrouped',
      icon: `folder-close`,
      children: [],
      outsider: true,
      add: false
    }
  ]
};

// 高斯溅射模型
export const gaussianType = ['splat', 'ply', 'ksplat'];
export const acceptList = {
  0: ['.glb', '.gltf', '.splat', '.ply', '.ksplat'],
  1: ['.png', '.jpg', '.gif'],
  2: ['.mp4', '.webm'],
  3: ['.hdr', '.png', '.jpg'],
  4: ['.geojson', '.json', '.shp', '.zip'], // 矢量
  5: ['.zip'] // 天空盒
};
export const acceptTypeList = [
  { id: 0, label: '模型', value: 0 },
  { id: 1, label: '图片', value: 1 },
  { id: 2, label: '视频', value: 2 },
  { id: 6, label: 'hdr', value: 3 },
  {
    id: 4,
    label: '矢量(json/geojson/Shapefile)',
    value: 4,
    tip: '*.shp文件打包压缩成*.zip后上传,单个文件不可超过100M'
  },
  { id: 3, label: '天空盒(zip)', value: 5 }
  // {
  //   id: 5,
  //   label: 'Shapefile',
  //   value: 4,
  //   tip: '*.shp文件打包压缩成*.zip后上传,单个文件不可超过100M'
  // }
];

export const acceptName = ['modle', 'icon', 'video', 'hdr', 'geojson', 'zip'];

// 资源对应key值
export const systemResourceMap = {
  0: { label: '城市场景资产', name: 'cityGroups', path: '/minio' },
  1: {
    label: '城市矢量',
    name: 'systemCityGroups',
    type: 0,
    index: 0,
    path: '/city/publicResource'
  },
  2: {
    label: '城市资源',
    name: 'systemCityGroups',
    type: 1,
    index: 1,
    path: '/city/publicResource'
  },
  3: { label: '页面资产', name: 'pageGroups', path: '/minio' },
  4: {
    label: '模型',
    name: 'systemModelGroups',
    index: 0,
    type: 'model',
    path: '/scene/publicResource'
  },
  5: {
    label: '图标',
    name: 'systemModelGroups',
    index: 1,
    type: 'icon',
    path: '/scene/publicResource'
  },
  6: { label: 'HDR资源库', name: 'systemOtherAssetsGroups', index: 0, path: '/assets/others' },
  7: {
    label: '材质库',
    name: 'systemOtherAssetsGroups',
    index: 1,
    path: `bi-system/assets/others`
  },
  8: { label: '系统页面资产', name: 'systemPageGroups', path: '/minioLargeSystem' }
};
// 后台返回状态码
export const codeMessage = {
  200: '服务器成功返回请求的数据。',
  400: '发出的请求有错误，服务器没有进行新建或修改数据的操作。',
  401: 'token过期',
  500: '服务器发生错误，请检查服务器。',
  944: '无权访问',
  946: '链接失效',
  983: '用户权益已到期',
  984: '导出超限错误码',
  985: '导入|创建超限错误码',
  986: 'minio上传超限错误码'
};
// 路由白名单
export const whiteList = ['login', '404', 'test', 'shareScreen', 'linkLoseEfficacy', 'agree'];

// 单独处理资源文件夹
export const resourceMap = ['version-test/assets/scene/skyTextures/'];

// 编辑顶部菜单列表
export const menuList = [
  // {
  //   id: 1,
  //   label: '场景状态',
  //   status: 'list',
  //   enLabel: 'Scene status',
  //   icon: 'iconfont-sceneTemp',
  //   fontSize: 'fs-26',
  //   className: 'scene-status',
  //   disabled: true,
  //   isDropdown: false
  // },
  {
    id: 2,
    label: '效果模板',
    status: 'list',
    enLabel: 'Effect template',
    icon: 'iconfont-effect',
    fontSize: 'fs-24',
    className: 'effect-template',
    disabled: true,
    isDropdown: false
  },
  // 暂时隐藏接口调试器
  // {
  //   id: 3,
  //   label: '接口调试器',
  //   status: 'list',
  //   enLabel: 'Interface debug',
  //   icon: 'iconfont-jiekousheji',
  //   fontSize: 'fs-26',
  //   className: 'interface-debug',
  //   disabled: true,
  //   isDropdown: false
  // },
  {
    id: 4,
    label: '帮助',
    status: 'list',
    enLabel: 'Help guide',
    icon: 'iconfont-help',
    fontSize: 'fs-26',
    className: 'help-guide',
    disabled: true,
    isDropdown: true,
    dropdownItem: [
      {
        label: '项目设置',
        value: 'projectSetting'
      },
      {
        label: '产品手册',
        value: 'productHandbook'
      },
      {
        label: '问题反馈',
        value: 'feedback'
      },
      {
        label: '新手引导',
        value: 'helpGuide'
      }
    ]
  },
  {
    id: 5,
    label: '左侧栏',
    status: 'common',
    icon: 'iconfont-zuoce',
    active: true,
    disabled: true,
    // 是否侧边栏
    isSide: true
  },
  {
    id: 6,
    label: '右侧栏',
    status: 'common',
    icon: 'iconfont-youce',
    active: true,
    disabled: true,
    // 是否侧边栏
    isSide: true
  },
  {
    id: 7,
    label: '导出图片',
    status: 'common',
    icon: 'iconfont-daochutupian',
    disabled: false,
    isSide: false
  },
  {
    id: 8,
    label: '保存缩略图',
    status: 'common',
    icon: 'iconfont-picture',
    disabled: false,
    isSide: false
  },
  // { id: 9, label: '导入场景', status: 'common',icon: 'iconfont-daoru1', disabled: false },
  // { id: 10, label: '导出场景', status: 'common',icon: 'iconfont-daochuwenjian', disabled: false, isSide: false }
  // { id: 11, label: '返回场景',status: 'common', icon: 'iconfont-scenes', disabled: false },
  // { id: 12, label: '保存',status: 'common', icon: 'iconfont-save1', disabled: false }
  { id: 13, label: '预览', status: 'rightMenu', enLabel: 'preview', icon: 'iconfont-preview' },
  {
    id: 14,
    label: '导至大屏',
    status: 'rightMenu',
    enLabel: 'export',
    icon: 'iconfont-dapingguanli'
  }
];
