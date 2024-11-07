// 编辑器引导
export const stepsEditorGuide = [
  {
    element: '.iconfont-tianjia',
    popover: {
      title: '1.插入数据 -- 支持图层、矢量、3D模型、倾斜摄影等',
      side: 'right',
      align: 'start',
      showButtons: ['next', 'previous', 'close']
    }
  },
  {
    element: '.el-tree--highlight-current',
    popover: {
      title: '1.插入数据 -- 插入的数据在“我的图层”中管理',
      side: 'right',
      align: 'start',
      showButtons: ['next', 'previous', 'close']
    }
  },
  {
    element: '.manage-property',
    popover: {
      title: '2.编辑数据和效果 -- 这里可修改左侧选中图层的效果及3D场景的环境效果',
      side: 'left',
      align: 'start',
      showButtons: ['next', 'previous', 'close']
    }
  },
  {
    element: '.scene-status',
    popover: {
      title: '2.编辑数据和效果 -- 这里可以保存修改的场景状态以供状态切换',
      side: 'bottom',
      align: 'start',
      showButtons: ['next', 'previous', 'close']
    }
  },
  {
    element: '.effect-template',
    popover: {
      title: '2.编辑数据和效果 -- 这里可切换各种场景效果模板',
      side: 'bottom',
      align: 'start',
      showButtons: ['next', 'previous', 'close']
    }
  },
  {
    element: '.export_scene',
    popover: {
      title: '3.输出 -- 恭喜您，已经完成3D场景创建。后续输出至BI大屏中创建您的数字孪生业务',
      side: 'left',
      align: 'start',
      showButtons: ['next', 'previous', 'close']
    }
  }
];
// 添加城市引导
export const stepsCityGuide = [
  {
    element: '.range-select-container',
    popover: { title: '请点击添加城市', side: 'right', align: 'start', showButtons: [] }
  },
  {
    element: '.hotCities',
    popover: { title: '请选择城市', side: 'right', align: 'start', showButtons: [] }
  },
  {
    element: '.city-counties',
    popover: { title: '请选择地区', side: 'right', align: 'start', showButtons: [] }
  },
  {
    element: '.addToLayer',
    popover: { title: '请点击“添加到我的图层”', side: 'right', align: 'start', showButtons: [] }
  }
];
