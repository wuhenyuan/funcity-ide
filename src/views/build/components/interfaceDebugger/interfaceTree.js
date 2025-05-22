// window.interfaceTree = interfaceTree;
// window.sceneInstance = sceneInstance;

function getResultFromLevel(level = 0) {
  let result;
  switch (level) {
    case 0:
      result = {
        label: '',
        list: []
      };
      break;
    case 1:
      result = {
        label: '',
        detail: []
      };
      break;
    case 2:
      result = {
        label: '',
        value: ''
      };
      break;
    default:
      break;
  }

  return result;
}

function addFunction(result, label, fn) {
  const result2 = getResultFromLevel(2);
  result2.label = label;
  result2.value = fn;

  // result2.value = fn.toString().match(/\{([\s\S]*)\}/)[1];
  result2.value = result2.value.replaceAll('\n    ', '\n');
  result2.value = result2.value.replace(/\r?\n\s+\/\//g, ' //');
  result2.value = result2.value.replace(/\r?\n\s+\}/g, '\n}');
  result2.value = result2.value.trim();
  // result2.value = fn;

  result.detail.push(result2);
}

// 场景对象
const scnenObject = () => {
  const result0 = getResultFromLevel(0);
  result0.label = '场景对象';

  let result1 = getResultFromLevel(1);
  result1.label = '模型操作';
  result0.list.push(result1);

  /* --------------添加模型----------------*/
  addFunction(
    result1,
    '添加模型',
    `let jsonData = {
      newIndex: '36541896', // 新增模型的唯一标识
      index: '', // 场景已有模型辨识
      minZoom: 0, // 最小缩放层级显示
      maxZoom: 22, // 最大缩放层级显示
      renderOrder: 1, // 渲染层级，用来解决一些显示方面的问题
      position: [113.35048095, 23.15221937, 0], // 位置 x-y-z x:-180~180 y:-90~90
      scale: [1, 1, 1], // 缩放 x-y-z
      rotation: [90, 0, 0], // 旋转 x-y-z
      isAnimationPlay: false, // 开启动画
      isAnimationLoop: true, // 循环循环
      colorSpace: 'srgb', // 颜色空间 ['srgb', 'srgb-linear']
      enable: true
    };

    sceneInstance.communication('addModel', jsonData, (result) => {
      console.log(result);
    });
 `
  );

  /* --------------删除模型----------------*/
  addFunction(
    result1,
    '删除模型',
    `let jsonData = {
      index: '36541896' // 模型对象 index，新建时调用者自己传入的唯一标识，用于各种操作的对象识别
    };

    sceneInstance.communication('removeModel', jsonData, (result) => {
      console.log(result);
    });
 `
  );
  /* --------------更新模型----------------*/
  addFunction(
    result1,
    '更新模型',
    `let jsonData = {
      index: '36541896', // 模型对象 index，新建时调用者自己传入的唯一标识，用于各种操作的对象识别
      minZoom: 0, // 最小缩放层级显示
      maxZoom: 22, // 最大缩放层级显示
      renderOrder: 1, // 渲染层级，用来解决一些显示方面的问题
      position: [113.35048095, 23.15221937, 0], // 位置 x-y-z x:-180~180 y:-90~90
      scale: [2, 2, 2], // 缩放 x-y-z
      rotation: [45, 45, 0], // 旋转 x-y-z
      isAnimationPlay: false, // 开启动画
      isAnimationLoop: true, // 循环循环
      colorSpace: 'srgb' // 颜色空间 ['srgb', 'srgb-linear']
    };
    sceneInstance.communication('updateModel', jsonData, (result) => {
      console.log(result);
    });
 `
  );
  /* --------------设置模型显隐----------------*/
  addFunction(
    result1,
    '设置模型显隐',
    `let jsonData = {
      index: '36541896', // 单一设置：index: '<id>'; 批量设置：index: ['<id'>, '<id>']; 模型对象 index，新建时调用者自己传入的唯一标识，用于各种操作的对象识别
      visible: false // 模型需要设置显隐的状态，true: 显示，false：隐藏
    };
    sceneInstance.communication('setModelVisibility', jsonData, (result) => {
      console.log(result);
    });
 `
  );
  /* --------------聚焦模型----------------*/
  addFunction(
    result1,
    '聚焦模型',
    `let jsonData = {
      index: '36541896', // 模型对象 index，新建时调用者自己传入的唯一标识，用于各种操作的对象识别
      complete: ()=>{} // 聚焦结束后的回调事件
    };
    sceneInstance.communication('modelInFocus', jsonData, (result) => {
      console.log(result);
    });
 `
  );

  result1 = getResultFromLevel(1);
  result1.label = '模型选择';
  result0.list.push(result1);
  /* --------------选中模型----------------*/
  addFunction(
    result1,
    '选中模型',
    `let jsonData = {
      index: '36541896' // 模型对象 index，新建时调用者自己传入的唯一标识，用于各种操作的对象识别
    };
    sceneInstance.communication('selectModel', jsonData, (result) => {
      console.log(result);
    });
 `
  );
  /* --------------取消选中模型----------------*/
  addFunction(
    result1,
    '取消选中模型',
    `// 取消当前状态
    sceneInstance.communication('deselectModel', {}, (result) => {
      console.log(result);
    });
 `
  );

  result1 = getResultFromLevel(1);
  result1.label = '3d-tiles';
  result0.list.push(result1);
  /* --------------3d-tiles----------------*/
  addFunction(
    result1,
    '添加3d-tiles',
    `let jsonData = {
      index: '<id>', // tilesID
      offset: [0, 0], // 水平偏移
      heightOffset: 2,  // 高度偏移
      minZoom: 0, // 最小缩放层级显示
      maxZoom: 22, // 最大缩放层级显示
      url: 'http://10.0.3.10/gisdata/3dtiles/dayanta_3dtiles/tileset.json', // 3dtiles服务地址，必须以json结尾
      maximumScreenSpaceError: 2, // 屏幕误差 影响清晰度 值越小越清晰 值越大越模糊
      errorTarget: 10
    };
    sceneInstance.communication('addTileSet', jsonData, (result) => {
      console.log(result);
    });
 `
  );

  addFunction(
    result1,
    '更新3d-tiles',
    `let jsonData = {
      index: '<id>', // tilesID
      size: 1, // 比例大小
      position: [5, 5, 5], // 定位点
      zoom: [0, 22], // 缩放层级显示[最小缩放层级, 最大缩放层级]
      maximumScreenSpaceError: 10 // 屏幕误差 影响清晰度 值越小越清晰 值越大越模糊
    };
    sceneInstance.communication('updateTileSet', jsonData, (result) => {
      console.log(result);
    });
 `
  );

  addFunction(
    result1,
    '删除3d-tiles',
    `let jsonData = {
      index: '<id>' // tilesID
    };
    sceneInstance.communication('removeTileSet', jsonData, (result) => {
      console.log(result);
    });
 `
  );

  result1 = getResultFromLevel(1);
  result1.label = '空间特效';
  result0.list.push(result1);
  /* --------------设置上升粒子----------------*/
  addFunction(
    result1,
    '添加上升粒子',
    `let jsonData = {
      index: '<riseNode>', // 新建时调用者自己传入的唯一标识，用于各种操作的对象识别
      layerType: 'riseNode', // 图层类型：上升粒子
      minZoom: 0, // 最小缩放层级显示
      maxZoom: 22, // 最大缩放层级显示
      center: { x: 113.34270262, y: 23.16206028, z: 0 }, // 上升粒子位置，没有该字段默认为屏幕中心点
      range: 10, // 0-300 单位公里
      height: 10, // 垂直范围 0-100 单位公里
      size: 30, // 粒子大小 0-100
      speed: 0.5, // 粒子上升速度 0-100
      count: 10000, // 粒子数量 0-5000 以100为单位
      colors: {
        "0.3": 'rgba(0, 200, 255, 1)',
        "0.7": 'rgba(200, 0, 255, 1)'

      },
      fitView: true // 随视图缩放
    };
    sceneInstance.communication('setRiseCloud', jsonData, (result) => {
      console.log(result);
    });
  `
  );

  /* --------------更新上升粒子样式----------------*/
  addFunction(
    result1,
    '更新上升粒子样式',
    `let jsonData = {
      index: '<riseNode>', // 新建时调用者自己传入的唯一标识，用于各种操作的对象识别
      layerType: 'riseNode', // 图层类型：上升粒子
      minZoom: 0, // 最小缩放层级显示
      maxZoom: 22, // 最大缩放层级显示
      center: { x: 113.34270262, y: 23.16206028, z: 0 }, // 上升粒子位置，默认为屏幕中心点
      range: 10, // 0-300 单位公里
      height: 10, // 垂直范围 0-100 单位公里
      size: 30, // 粒子大小 0-100
      speed: 0.5, // 粒子上升速度 0-100
      count: 10000, // 粒子数量 0-5000 以100为单位
      colors: {
        "0.05": "rgba(255, 0, 0, 1)",
        "1.00": "rgba(0, 0, 255, 1)"
    },
      fitView: true // 随视图缩放
    };
    sceneInstance.communication('updateRiseCloud', jsonData, (result) => {
      console.log(result);
    });
  `
  );

  /* --------------删除上升粒子----------------*/
  addFunction(
    result1,
    '删除上升粒子',
    `let jsonData = {
      index: '<riseNode>'
    };
    sceneInstance.communication('removeCityOverlay', jsonData, (result) => {
      console.log(result);
    });
  `
  );

  /* --------------设置上升飞线----------------*/
  addFunction(
    result1,
    '添加上升飞线',
    `let jsonData = {
      index: '<skyFlyLine>', // 新建时调用者自己传入的唯一标识，用于各种操作的对象识别
      layerType: 'SkyFlyLine', // 图层类型：上升飞线
      minZoom: 0, // 最小缩放层级显示
      maxZoom: 22, // 最大缩放层级显示
      center: { z: 0 }, // 上升飞线位置，若无该字段则为屏幕中心点
      range: 10, // 范围 0-300 单位公里
      size: 0.5, // 长度 0-100
      lineLength: 77.8, // 飞线长度
      speed: 0.5, // 上升速度 0-100
      count: 80, // 飞线密度 0-5000 以100为单位
      heightRange: 5, // 垂直范围 0-100 单位公里
      imgurl: 'version-test/cityScene/1407970254/0d36d961-137c-414b-a41e-48f610dd97ff.png'
    };
    sceneInstance.communication('setSkyFlyLine', jsonData, (result) => {
      console.log(result);
    });
  `
  );
  /* --------------更新上升飞线----------------*/
  addFunction(
    result1,
    '更新上升飞线样式',
    `let jsonData = {
      index: '<skyFlyLine>', // 更新时调用者自己传入的唯一标识，用于各种操作的对象识别
      layerType: 'SkyFlyLine', // 图层类型：上升飞线
      minZoom: 0, // 最小缩放层级显示
      maxZoom: 22, // 最大缩放层级显示
      center: { z: 0 }, // 上升飞线位置，若无该字段则为屏幕中心点
      range: 10, // 范围 0-300 单位公里
      size: 1, // 长度 0-100
      lineLength: 100, // 飞线长度
      speed: 1, // 上升速度 0-100
      count: 160, // 飞线密度 0-5000 以100为单位
      heightRange: 5, // 垂直范围 0-100 单位公里
      imgurl: 'version-test/cityScene/1407970254/0d36d961-137c-414b-a41e-48f610dd97ff.png'
    };
    sceneInstance.communication('updateSkyFlyLine', jsonData, (result) => {
      console.log(result);
    });
  `
  );
  /* --------------删除上升飞线----------------*/
  addFunction(
    result1,
    '删除上升飞线',
    `let jsonData = {
      index: '<skyFlyLine>'
    };
    sceneInstance.communication('removeCityOverlay', jsonData, (result) => {
      console.log(result);
    });
  `
  );
  /* --------------设置特效面----------------*/
  addFunction(
    result1,
    '添加特效面',
    `let jsonData = {
      index: '<effectPlane>', // 新建时调用者自己传入的唯一标识，用于各种操作的对象识别
      layerType: 'effectPlane', // 图层类型：特效面
      minZoom: 0, // 最小缩放层级显示
      maxZoom: 22, // 最大缩放层级显示
      opacity: 1, // 透明度 0-1
      center: { z: 0 }, // 上升飞线位置，若无该字段则为屏幕中心点
      range: 10, // 0-3000 单位公里
      type: 'img', // img: 图片， video：视频
      videoUrl: 'version-test/cityScene/1407970810/1965d832-b9e6-4231-abf9-cb5bd3364cbb.webm',
      imgurl: 'version-test/cityScene/1407970810/f8619eb4-c83b-44c6-9204-cc646a6e788d.png',
      imgRepeat: 1 // 纹理重复次数
    };
    sceneInstance.communication('setEffectPlane', jsonData, (result) => {
      console.log(result);
    });
  `
  );
  /* --------------更新特效面----------------*/
  addFunction(
    result1,
    '更新特效面',
    `let jsonData = {
      index: '<effectPlane>', // 更新时调用者自己传入的唯一标识，用于各种操作的对象识别
      layerType: 'effectPlane', // 图层类型：特效面
      minZoom: 0, // 最小缩放层级显示
      maxZoom: 22, // 最大缩放层级显示
      opacity: 1, // 透明度 0-1
      center: { z: 0 }, // 上升飞线位置，若无该字段则为屏幕中心点
      range: 10, // 0-3000 单位公里
      type: 'video', // img: 图片， video：视频
      videoUrl: 'version-test/cityScene/1407970810/1965d832-b9e6-4231-abf9-cb5bd3364cbb.webm',
      imgurl: 'version-test/cityScene/1407970810/f8619eb4-c83b-44c6-9204-cc646a6e788d.png',
      imgRepeat: 1 // 纹理重复次数
    };
    sceneInstance.communication('updateEffectPlane', jsonData, (result) => {
      console.log(result);
    });
  `
  );
  /* --------------删除特效面----------------*/
  addFunction(
    result1,
    '删除特效面',
    `let jsonData = {
      index: '<effectPlane>'
    };
    sceneInstance.communication('removeCityOverlay', jsonData, (result) => {
      console.log(result);
    });
  `
  );
  /* --------------设置喷射粒子----------------*/
  addFunction(
    result1,
    '添加喷射粒子',
    `let jsonData = {
      index: '<particleEmitter>', // 新建时调用者自己传入的唯一标识，用于各种操作的对象识别
      minZoom: 0, // 最小缩放层级显示
      maxZoom: 22, // 最大缩放层级显示
      type: 'BOX', // 类型 'BOX','DISC','SPHERE'
      particleCount: 1000, // 粒子数量
      positionSpread: [0, 0, 0], // [宽，高, _]
      radius: 0.5, // 半径
      particlePosition: [113.35048095, 23.15716201, 1000], // 中心点
      particleRotation: [0, 0, 0], // 粒子旋转
      texture: 'version-test/e2519b41-06c8-4b2a-98cc-7880ed4263e0.png', // 纹理贴图
      maxAge: 2, // 生命周期
      size: [1, 0.5, 0], // 粒子大小
      opacity: [1, 1, 1], // 透明度
      color: ['#e8f1ff', '#e8f1ff', '#ffffff'], // 颜色
      velocity: [0, 5, 1], // 速度
      acceleration: [0, 1, -5], // 重力加速度 重力方向
      velocitySpread: [10, 10, 10], // 扩散
      accelerationSpread: [0, 0, 0], // 重力加速度范围
      wiggle: 0, // 摆动
      drag: 0, // 阻力 0-1
      textureAngle: 0, // 纹理旋转
      radiusScale: [1, 1, 1],
      alphaTest: 0.1, // 深度测试值
      direction: 1, // 方向
      position: [0, 0, 0] // 喷射位置
    };
    sceneInstance.communication('setParticleEmitter', jsonData, (result) => {
      console.log(result);
    });
    `
  );
  /* --------------更新喷射粒子----------------*/
  addFunction(
    result1,
    '更新喷射粒子',
    `let jsonData = {
      index: '<particleEmitter>', // 新建时调用者自己传入的唯一标识，用于各种操作的对象识别
      minZoom: 0, // 最小缩放层级显示
      maxZoom: 22, // 最大缩放层级显示
      type: 'BOX', // 类型 'BOX','DISC','SPHERE'
      particleCount: 1000, // 粒子数量
      positionSpread: [0, 0, 0], // [宽，高, _]
      radius: 0.5, // 半径
      particlePosition: [113.35048095, 23.15716201, 1000], // 中心点
      particleRotation: [0, 0, 0], // 粒子旋转
      texture: 'version-test/e2519b41-06c8-4b2a-98cc-7880ed4263e0.png', // 纹理贴图
      maxAge: 2, // 生命周期
      size: [1, 0.5, 0], // 粒子大小
      opacity: [1, 1, 1], // 透明度
      color: ['rgb(230, 74, 25)', 'rgb(251, 140, 0)', 'rgb(255, 245, 156)'], // 颜色
      velocity: [0, 5, 1], // 速度
      acceleration: [0, 1, -5], // 重力加速度 重力方向
      velocitySpread: [10, 10, 10], // 扩散
      accelerationSpread: [0, 0, 0], // 重力加速度范围
      wiggle: 0, // 摆动
      drag: 0, // 阻力 0-1
      textureAngle: 0, // 纹理旋转
      radiusScale: [1, 1, 1],
      alphaTest: 0.1, // 深度测试值
      direction: 1, // 方向
      position: [0, 0, 0] // 喷射位置
    };
    sceneInstance.communication('updateParticleEmitter', jsonData, (result) => {
      console.log(result);
    });
  `
  );
  /* --------------删除喷射粒子----------------*/
  addFunction(
    result1,
    '删除喷射粒子',
    `let jsonData = {
      index: '<particleEmitter>'
    };
    sceneInstance.communication('removeCityOverlay', jsonData, (result) => {
      console.log(result);
    });
 `
  );

  result1 = getResultFromLevel(1);
  result1.label = '天气';
  result0.list.push(result1);
  /* --------------添加雨----------------*/
  addFunction(
    result1,
    '添加雨',
    `let jsonData = {
      index: '<rain>', // 新建时调用者自己传入的唯一标识，用于各种操作的对象识别
      dataType: 'rain',
      minZoom: 0, // 最小缩放层级显示
      maxZoom: 22, // 最大缩放层级显示
      count: 20000, // 密度
      area: 10, // 范围
      speed: 0.3, // 速度
      isThunder: false, // 打雷
      position: [113.3730678, 23.15760121, 5], // 位置
      width: 0.1, // 宽度
      height: 0.5, // 长度
      enable: true // 是否显示
    };
    sceneInstance.communication('setWeather', jsonData, (result) => {
      console.log(result);
    });
  `
  );

  /* --------------更新雨----------------*/
  addFunction(
    result1,
    '更新雨',
    `let jsonData = {
      index: '<rain>', // 新建时调用者自己传入的唯一标识，用于各种操作的对象识别
      dataType: 'rain',
      minZoom: 0, // 最小缩放层级显示
      maxZoom: 22, // 最大缩放层级显示
      count: 20000, // 密度
      area: 10, // 范围
      speed: 0.3, // 速度
      isThunder: true, // 打雷
      position: [113.3730678, 23.15760121, 5], // 位置
      width: 0.1, // 宽度
      height: 0.5, // 长度
      sizeAttenuation: false,
      enable: true // 是否显示
    };
    sceneInstance.communication('updateWeather', jsonData, (result) => {
      console.log(result);
    });
  `
  );

  /* --------------删除雨----------------*/
  addFunction(
    result1,
    '删除雨',
    `let jsonData = {
      index: '<rain>' // 新建时调用者自己传入的唯一标识，用于各种操作的对象识别
    };
    sceneInstance.communication('removeWeather', jsonData, (result) => {
      console.log(result);
    });
  `
  );

  /* --------------添加雪----------------*/
  addFunction(
    result1,
    '添加雪',
    `let jsonData = {
      index: '<snow>', // 新建时调用者自己传入的唯一标识，用于各种操作的对象识别
      dataType: 'snow',
      minZoom: 0, // 最小缩放层级显示
      maxZoom: 22, // 最大缩放层级显示
      count: 10000, // 密度
      area: 10, // 范围
      speed: 0.2, // 速度
      position: [113.3730678, 23.15760121, 10], // 位置
      size: 10, // 尺寸
      sizeAttenuation: false, // 随视图缩放
      fitView: false,
      enable: true // 是否显示
    };
    sceneInstance.communication('setWeather', jsonData, (result) => {
      console.log(result);
    });
  `
  );

  /* --------------更新雨----------------*/
  addFunction(
    result1,
    '更新雪',
    `let jsonData = {
      index: '<snow>', // 新建时调用者自己传入的唯一标识，用于各种操作的对象识别
      dataType: 'snow',
      minZoom: 0, // 最小缩放层级显示
      maxZoom: 22, // 最大缩放层级显示
      count: 1000, // 密度
      area: 10, // 范围
      speed: 0.2, // 速度
      position: [113.35048095, 23.15221937, 5], // 位置
      width: 0.1, // 宽度
      height: 0.5, // 长度
      sizeAttenuation: false,
      enable: true // 是否显示
    };
    sceneInstance.communication('updateWeather', jsonData, (result) => {
      console.log(result);
    });
  `
  );

  /* --------------删除雪----------------*/
  addFunction(
    result1,
    '删除雪',
    `let jsonData = {
      index: '<snow>' // 新建时调用者自己传入的唯一标识，用于各种操作的对象识别
    };
    sceneInstance.communication('removeWeather', jsonData, (result) => {
      console.log(result);
    });
  `
  );

  return result0;
};

// 图层对象
const layerObject = () => {
  const result0 = getResultFromLevel(0);
  result0.label = '图层对象';

  let result1 = getResultFromLevel(1);
  result1.label = '瓦片图层';
  result0.list.push(result1);

  /* --------------新增wmts类型图层----------------*/
  addFunction(
    result1,
    '新增wmts图层',
    `let jsonData = {
      index: '<wmtsLayer>', // 单一设置：index: '<wmtsLayer>';
      url: 'http://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=6363416eda7b2e7d0b0b996c259d15ee',
      layerName: 'mars:hfgh', // 图层名称
      layerFormat: 'png', // 数据格式，包含（png, jpeg, gif, tiles)
      crs: 'EPSG:3857', // 坐标参考系统
      token: '',  // 用于替换url模板中的{token}
      subdomains: ['a', 'b', 'c', 'd'], // 用于替换url模板中的 {s}
      attribution: '&copy; <a href="http://osm.org">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/">CARTO</a>',
      isBaseLayer: false, // 是否为底图
      zIndex: 2, // 底图层级
      maskOptions: {
        enable: false,  // 是否开启颜色矫正
        brightness: 100,  // 亮度 0-800
        contrast: 100,  // 对比度 0-200
        'hue-rotate': 0,  // 色调 0-360
        invert: 0,  // 反转 0-100
        saturate: 100,  // 饱和度 0-600
        sepia: 0  // 深褐色 0-100
      }
    };
    sceneInstance.communication('addWmtsLayer', jsonData, (result) => {
      console.log(result);
    });
 `
  );

  /* --------------新增wms类型图层----------------*/
  addFunction(
    result1,
    '新增wms图层',
    `let jsonData = {
      index: '<wmsLayer>', // 单一设置：index: '<wmsLayer>';
      name: 'wms类型图层', // 图层名称
      urlTemplate: 'https://ows.terrestris.de/osm/service',
      layers: 'OSM-WMS',
      format: 'image/png',  // 数据格式，包含（png, jpeg, gif, tiles)
      crs: 'EPSG:3857', // 坐标参考系统
      style: '',
      version: '1.1.0',
      transparent: true,
      attribution:
        '&copy; <a href="http://osm.org">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/">CARTO</a>',
      isBaseLayer: false, // 是否为底图
      zIndex: 2, // 底图层级
      maskOptions: {
        enable: false,  // 是否开启颜色矫正
        brightness: 100,  // 亮度 0-800
        contrast: 100,  // 对比度 0-200
        'hue-rotate': 0,  // 色调 0-360
        invert: 0,  // 反转 0-100
        saturate: 100,  // 饱和度 0-600
        sepia: 0  // 深褐色 0-100
      }
    };
    sceneInstance.communication('addWmsLayer', jsonData, (result) => {
      console.log(result);
    });
 `
  );

  /* --------------新增arcgis类型图层----------------*/
  addFunction(
    result1,
    '新增arcgis图层',
    `let jsonData = {
      index: '<arcgisLayer>', // 单一设置：index: '<arcgisLayer>';
      name: 'arcgis类型图层', // 图层名称
      urlTemplate: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer',
      attribution:
        '&copy; <a href="http://osm.org">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/">ArcGIS</a>',
      isBaseLayer: false,
      zIndex: 2, // 底图层级
      maskOptions: {
        enable: false,  // 是否开启颜色矫正
        brightness: 100,  // 亮度 0-800
        contrast: 100,  // 对比度 0-200
        'hue-rotate': 0,  // 色调 0-360
        invert: 0,  // 反转 0-100
        saturate: 100,  // 饱和度 0-600
        sepia: 0  // 深褐色 0-100
      }
    };
    sceneInstance.communication('addArcGISLayer', jsonData, (result) => {
      console.log(result);
    });
 `
  );

  /* --------------删除图层----------------*/
  addFunction(
    result1,
    '删除瓦片图层',
    `let jsonData = {
      index: '<wmtsLayer>' // 新建时调用者自己传入的唯一标识 wmtsLayer | wmsLayer | arcgisLayer
    };
    sceneInstance.communication('removeTileLayer', jsonData, (result) => {
      console.log(result);
    });
 `
  );

  result1 = getResultFromLevel(1);
  result1.label = '图层';
  result0.list.push(result1);

  /* --------------新增常规点----------------*/
  addFunction(
    result1,
    '新增常规点',
    `let jsonData = {
  index: '<normalPoint>', // 新建时调用者自己传入的唯一标识
  url: 'version-test/cityScene/1407971239/d6f83af3-21b6-4453-987d-8fcd416a09c8.geojson', // 矢量图层地址
  markerFile: 'version-test/assets/publicResource/publicCity/material/20/8a985656-a1f3-41c4-9ab8-7a456b720a73.png',  // 填充
  markerWidth: 40,  // 宽度
  markerHeight: 40, // 高度
  markerOffsetX: 0, // 图片水平偏移
  markerOffsetY: 0, // 图片垂直偏移
  collision: false, // 碰撞监测
  fitView: false, // 随视图缩放
  markerTextKey: null,  // 填充字段
  altitude: 0, // 离地高度
  maxZoom: 22, // 最大显示层级
  minZoom: 0, // 最小显示层级
  markerFillOpacity: 1, // 透明度 // 填充字体样式
  markerText: {
    fontFamily: 'Microsoft YaHei',  // 字体名称
    fontStyle: 'normal', // 斜体：italic 常规：normal
    fontColor: '#fff',  // 字体颜色
    globalAlpha: 1, // 透明度
    fontSize: '14px', // 尺寸
    fontWeight: 500 // 粗细
  },
  markerTextOffsetX: 0, // 文字水平偏移
  markerTextOffsetY: 0 // 文字垂直偏移
};
sceneInstance.communication('addNormalPoint', jsonData, (result) => {
  console.log(result);
});
 `
  );

  /* --------------新增海量点----------------*/
  addFunction(
    result1,
    '新增海量点',
    `let jsonData = {
  index: '<massivePoint>', // 新建时调用者自己传入的唯一标识
  url: 'version-test/cityScene/1407971239/d6f83af3-21b6-4453-987d-8fcd416a09c8.geojson', // 矢量图层地址
  altitude: 0, // 离地高度
  maxZoom: 22, // 最大显示层级
  minZoom: 0, // 最小显示层级
  markerFillOpacity: 1, // 透明度
  ftMarkerType: 0, // 0 矢量 | 1 图片 | 2 模型
  vector: {
    markerType: 'ellipse', // 图形 ellipse, cross, x, diamond, bar, square, triangle, pin, pie, rectangle
    markerFill: [0.53, 0.77, 0.94, 1], // 填充
    markerWidth: 20, // 尺寸
    markerHeight: 20, // 高度
    markerLineWidth: 1, // 描边宽度
    markerLineColor: [0.2, 0.29, 0.39, 1],  // 边框
    markerBloom: false, // 泛光
    fitView: false, // 随视图缩放
    bringToTop: false // 总是在最前面
  },
  image: {
    markerFile: '', // 填充
    markerWidth: 20,  // 宽度
    markerHeight: 20, // 高度
    markerFill: [0.53, 0.77, 0.94, 1],  // 颜色叠加
    markerBloom: false, // 泛光
    fitView: false, // 随视图缩放
    bringToTop: false // 总是在最前面
  }
};
sceneInstance.communication('addMassivePoint', jsonData, (result) => {
  console.log(result);
});
 `
  );

  result1 = getResultFromLevel(1);
  result1.label = '矢量图层';
  result0.list.push(result1);
  /* --------------获取当前图层类型----------------*/
  addFunction(
    result1,
    '获取当前图层类型',
    `let jsonData = {
      index: '<id>' // 单一设置：index: '<id>'; 批量设置：index: ['<id'>, '<id>']; 新建时调用者自己传入的唯一标识，用于各种操作的对象识别
    };
    sceneInstance.communication('getLayerType', jsonData, (result) => {
      console.log(result);
    });
 `
  );
  /* --------------飞行到当前图层----------------*/
  addFunction(
    result1,
    '飞行到当前图层',
    `let jsonData = {
      index: '<id>' // 单一设置：index: '<id>'; 批量设置：index: ['<id'>, '<id>']; 新建时调用者自己传入的唯一标识，用于各种操作的对象识别
    };
    sceneInstance.communication('setExtentToLayer', jsonData, (result) => {
      console.log(result);
    });
 `
  );
  /* --------------设置图层显隐----------------*/
  addFunction(
    result1,
    '设置图层显隐',
    `let jsonData = {
      index: '<id>', // 单一设置：index: '<id>'; 批量设置：index: ['<id'>, '<id>']; 新建时调用者自己传入的唯一标识，用于各种操作的对象识别
      visible: false // 需要设置显隐的状态，true: 显示，false：隐藏
    };
    sceneInstance.communication('setOverlayVisibility', jsonData, (result) => {
      console.log(result);
    });
 `
  );
  /* --------------删除图层----------------*/
  addFunction(
    result1,
    '删除图层',
    `let jsonData = {
      index: '<id>' // 新建时调用者自己传入的唯一标识，用于各种操作的对象识别
    };
    sceneInstance.communication('removeTileSet', jsonData, (result) => {
      console.log(result);
    });
 `
  );
  /* --------------获取图层顺序----------------*/
  addFunction(
    result1,
    '获取图层顺序',
    `let jsonData = {};
    sceneInstance.communication('getOverlaysOrder', jsonData, (result) => {
      console.log(result);
    });
 `
  );
  /* --------------前移图层----------------*/
  addFunction(
    result1,
    '前移图层',
    `let jsonData = {
      index: '<id>', // 新建时调用者自己传入的唯一标识，用于各种操作的对象识别
      offset: 9
    };
    sceneInstance.communication('moveOverlayForward', jsonData, (result) => {
      console.log(result);
    });
 `
  );
  /* --------------后移图层----------------*/
  addFunction(
    result1,
    '后移图层',
    `let jsonData = {
      index: '<id>', // 新建时调用者自己传入的唯一标识，用于各种操作的对象识别
      offset: 9
    };
    sceneInstance.communication('moveOverlayBackward', jsonData, (result) => {
      console.log(result);
    });
 `
  );

  /* -------------- 获取图层类别对象 ----------------*/
  addFunction(
    result1,
    '获取图层类别对象',
    `let jsonData = {
      layerType: 'lightLayer',
    };
    sceneInstance.communication('getObjectByLayerType', jsonData, (result) => {
      console.log(result);
    });


    //图层类别映射表：
    const layerMappingType = {
      modelLayer: 'isModel',
      lightLayer: 'isLight',
      entityLayer: 'isEntityNode',
      spaceEffectLayer: 'isSpaceEffectNode',
      iconLayer: 'isIcon',
      lightIconLayer: 'isLightIcon',
      helperLayer: 'isHelper',
      skyLayer: 'isSkyGroup',
      groupLayer: 'isGroup',
      layer: 'isLayer',
      tileSetLayer: 'is3dTiles',
      textLayer: 'isText',
      projectLayer: 'isProjectVideo',
      guassianLayer: 'isGuassianSplat'
    };
 `
  );

  /* -------------- 设置图层类别对象显隐  ----------------*/
  addFunction(
    result1,
    '设置图层类别对象显隐',
    `let jsonData = {
      layerType: 'lightLayer',
      visible: false
    };
    sceneInstance.communication('setLayerObjectVisibility', jsonData, (result) => {
      console.log(result);
    });

    //图层类别映射表：
    const layerMappingType = {
      modelLayer: 'isModel',
      lightLayer: 'isLight',
      entityLayer: 'isEntityNode',
      spaceEffectLayer: 'isSpaceEffectNode',
      iconLayer: 'isIcon',
      lightIconLayer: 'isLightIcon',
      helperLayer: 'isHelper',
      skyLayer: 'isSkyGroup',
      groupLayer: 'isGroup',
      layer: 'isLayer',
      tileSetLayer: 'is3dTiles',
      textLayer: 'isText',
      projectLayer: 'isProjectVideo',
      guassianLayer: 'isGuassianSplat'
    };
 `
  );

  result1 = getResultFromLevel(1);
  result1.label = '区域';
  result0.list.push(result1);
  /* --------------添加区域----------------*/
  addFunction(
    result1,
    '添加区域',
    `let jsonData = {
      index: '<id>',
      coordType: 0, // XY 轴坐标类别，0：X 米，Y米; 1: X 经度，Y 纬度
      height: 100, // 区域高度
      isClosure: true, // 是否闭合区域
      map: null, // 贴图URL，无就使用默认贴图
      direction: 0, // 区域流动方向 0: 向上 1: 向右 2：向左 3: 向下
      color: '#ffff79', // 区域颜色
      speed: 0.05, // 流动速度
      points: [
        // 路径点
        {
          coord: [-757.9693056045559, -23.349794230465662],
          coordZ: 0
        },
        {
          coord: [-373.59633119733434, -472.38385151186765],
          coordZ: 0
        },
        {
          coord: [885.4949755332217, -86.21454983637925],
          coordZ: 0
        },
        {
          coord: [256.8473448879889, 538.8405547894404],
          coordZ: 0
        },
        {
          coord: [176.0213043800003, 16.165192938899466],
          coordZ: 0
        },
        {
          coord: [-197.57489519982022, 395.14976150791296],
          coordZ: 0
        },
        {
          coord: [-479.5681890674965, 255.0512177283694],
          coordZ: 0
        },
        {
          coord: [-233.49767847619526, -233.49770736823714],
          coordZ: 0
        }
      ]
    };
    sceneInstance.communication('addArea', jsonData, (result) => {
      console.log(result);
    });
 `
  );
  /* --------------更新区域数据----------------*/
  addFunction(
    result1,
    '更新区域数据',
    `let jsonData = {
      index: '<id>',
      coordType: 0, // XY 轴坐标类别，0：X 米，Y米; 1: X 经度，Y 纬度
      points: [
        // 路径点
        {
          coord: [-405.926701661482, -80.82614205464989],
          coordZ: 0
        },
        {
          coord: [289.17791642244975, -384.3731600374853],
          coordZ: 0
        },
        {
          coord: [538.8407301683128, 7.184514176989343],
          coordZ: 0
        },
        {
          coord: [353.83869252259905, 303.5468697697456],
          coordZ: 0
        }
      ]
    };
    sceneInstance.communication('updateAreaCoord', jsonData, (result) => {
      console.log(result);
    });
 `
  );
  /* --------------更新区域样式----------------*/
  addFunction(
    result1,
    '更新区域样式',
    `let jsonData = {
      index: '<id>',
      height: 200, // 区域高度
      isClosure: false, // 是否闭合区域
      direction: 1, // 区域流动方向 0: 向上 1: 向右 2：向左 3: 向下
      color: '#ff0000', // 区域颜色
      speed: 0.02 // 流动速度
    };
    sceneInstance.communication('updateAreaStyle', jsonData, (result) => {
      console.log(result);
    });
 `
  );
  /* --------------删除区域----------------*/
  addFunction(
    result1,
    '删除区域',
    `let jsonData = {
      index: '<id>'
    };
    sceneInstance.communication('removeOverlay', jsonData, (result) => {
      console.log(result);
    });
 `
  );
  /* --------------添加立体热力图----------------*/
  addFunction(
    result1,
    '添加立体热力图',
    `let jsonData = {
      index: '<id>',
      coordType: 0, // XY 轴坐标类别，0：X 米，Y米; 1: X 经度，Y 纬度
      opacity: 0.9, // 透明度
      precision: 0.1, // 网格精度
      height: 100, // 全局maxHeight
      colorType: 'cooltowarm', // 色彩类型 rainbow:彩虹 cooltowarm：冷暖色 blackbody：黑色 grayscale：灰色
      wireframe: false, // 是否线框模式
      points: [
        // 路径点
        {
          coord: [-225.31819721170532, -81.96021164970173], // XY
          coordZ: 86, // 权重
          radius: 50 // 半径
        },
        {
          coord: [-17.961359767309958, -220.92475402994882], // XY
          coordZ: 56, // 权重
          radius: 56 // 半径
        },
        {
          coord: [150.87541012846083, -66.45705478187561], // XY
          coordZ: 66, // 权重
          radius: 150 // 半径
        },
        {
          coord: [69.34666835014201, 111.94741415320257], // XY
          coordZ: 73, // 权重
          radius: 91 // 半径
        },
        {
          coord: [-51.8948622380294, -25.23123946979328], // XY
          coordZ: 50, // 权重
          radius: 200 // 半径
        },
        {
          coord: [-60.2447038966651, 137.51105473568865], // XY
          coordZ: 71, // 权重
          radius: 51 // 半径
        },
        {
          coord: [-102.30757607284391, -217.304508050815], // XY
          coordZ: 88, // 权重
          radius: 200 // 半径
        },
        {
          coord: [-159.85609546909717, -141.89476531962168], // XY
          coordZ: 96, // 权重
          radius: 78 // 半径
        },
        {
          coord: [-155.7182845659777, 43.52799868420615], // XY
          coordZ: 65, // 权重
          radius: 96 // 半径
        }
      ]
    };

    sceneInstance.communication('addCubeHeat', jsonData, (result) => {
      console.log(result);
    });
 `
  );
  /* --------------更新立体热力图数据----------------*/
  addFunction(
    result1,
    '更新立体热力图数据',
    `let jsonData = {
      index: '<id>',
      coordType: 0, // XY 轴坐标类别，0：X 米，Y米; 1: X 经度，Y 纬度
      points: [
        // 路径点
        {
          coord: [-71.20061216534945, -20.038524535776876], // XY
          coordZ: 98, // 权重
          radius: 63 // 半径
        },
        {
          coord: [-5.968914060746834, -56.27836146920124], // XY
          coordZ: 69, // 权重
          radius: 67 // 半径
        },
        {
          coord: [76.31682893545701, -51.16214885317357], // XY
          coordZ: 99, // 权重
          radius: 73 // 半径
        },
        {
          coord: [83.56478809974121, -7.674346170886871], // XY
          coordZ: 88, // 权重
          radius: 53 // 半径
        },
        {
          coord: [78.87492218162751, 23.875623223438986], // XY
          coordZ: 97, // 权重
          radius: 54 // 半径
        },
        {
          coord: [28.565510678336018, 51.16207978122534], // XY
          coordZ: 58, // 权重
          radius: 61 // 半径
        },
        {
          coord: [10.348080828896334, -10.865513763556494], // XY
          coordZ: 74, // 权重
          radius: 64 // 半径
        },
        {
          coord: [-64.20043069296904, 67.13809664728042], // XY
          coordZ: 78, // 权重
          radius: 94 // 半径
        },
        {
          coord: [-177.90908516419677, 133.27758816235075], // XY
          coordZ: 74, // 权重
          radius: 66 // 半径
        },
        {
          coord: [34.29796336522138, 159.89108154202415], // XY
          coordZ: 67, // 权重
          radius: 52 // 半径
        },
        {
          coord: [90.0135637091103, 92.65732239243778], // XY
          coordZ: 79, // 权重
          radius: 85 // 半径
        },
        {
          coord: [-44.78164322852334, 143.00382476219772], // XY
          coordZ: 64, // 权重
          radius: 92 // 半径
        }
      ]
    };
    sceneInstance.communication('updateCubeHeatCoord', jsonData, (result) => {
      console.log(result);
    });
 `
  );
  /* --------------更新立体热力图样式----------------*/
  addFunction(
    result1,
    '更新立体热力图样式',
    `let jsonData = {
      index: '<id>',
      opacity: 0.7, // 透明度
      precision: 0.2, // 网格精度
      height: 100, // 全局maxHeight
      colorType: 'blackbody', // 色彩类型 rainbow:彩虹 cooltowarm：冷暖色 blackbody：黑色 grayscale：灰色
      wireframe: true // 是否线框模式
    };
    sceneInstance.communication('updateCubeHeatStyle', jsonData, (result) => {
      console.log(result);
    });
 `
  );
  /* --------------删除立体热力图----------------*/
  addFunction(
    result1,
    '删除立体热力图',
    `let jsonData = {
      index: '<id>'
    };
    sceneInstance.communication('removeOverlay', jsonData, (result) => {
      console.log(result);
    });
 `
  );

  return result0;
};

// 全局控制
const globalControl = () => {
  const result0 = getResultFromLevel(0);
  result0.label = '全局控制';

  // let result1 = getResultFromLevel(1);
  //  result1.label = '场景调度';
  //  result0.list.push(result1);
  //  /* --------------获取场景信息----------------*/
  //  addFunction(
  //    result1,
  //    '获取场景信息',
  //    `let jsonData = {};
  //    sceneInstance.communication('getScenesInfo', jsonData, (result) => {
  //      console.log(result);
  //    });
  // `
  //  );

  let result1 = getResultFromLevel(1);
  result1.label = '镜头控制';
  result0.list.push(result1);

  /* --------------设置场景自动旋转----------------*/
  addFunction(
    result1,
    '设置场景自动旋转',
    `let jsonData = {
      autoRotate: true,  // 相机是否绕中心点旋转
    };
    sceneInstance.communication('autoRotate', jsonData.autoRotate, (result) => {
      console.log(result);
    });
 `
  );
  /* --------------设置场景中心点----------------*/
  addFunction(
    result1,
    '设置场景中心点',
    `let jsonData = {
      center: [104.41534288, 37.07580914], // 场景中心点
    };
    sceneInstance.communication('setMapCenter', jsonData.center, (result) => {
      console.log(result);
    });
 `
  );
  /* --------------设置场景镜头视界----------------*/
  addFunction(
    result1,
    '设置场景镜头视界',
    `let jsonData = {
      zoom: [4.7, 22], // 缩放层级（最小值， 最大值）
      isRotate: true, // 旋转角限制开关 true: 开启 false: 关闭
      maxPitch: 89.5, // 最大俯仰角（角度）
      minExtent: [78.73, 10.11], // 相机包围盒最小边界限制
      maxExtent: [130.86, 60.04], // 相机包围盒最大边界限制
    };
    sceneInstance.communication('setCameraState', jsonData, (result) => {
      console.log(result);
    });
 `
  );
  /* --------------获取场景镜头视界----------------*/
  addFunction(
    result1,
    '获取场景镜头视界',
    `
    sceneInstance.communication('getCameraState', (result) => {
      console.log(result);
    });
 `
  );
  /* --------------漫游镜头----------------*/
  addFunction(
    result1,
    '漫游镜头',
    `let jsonData = {
      roams: [{
        duration: 4,
        bearing: -41.96795969705033,
        center: [123.26155276, 40.93616992],
        gap: 1,
        zoom: 8.92024861386708,
        pitch: 26.100000000000133
      }, {
        center: [121.20148334, 40.1877222],
        zoom: 8.92024861386708,
        pitch: 26.100000000000133,
        bearing: -41.96795969705033,
        gap: 0,
        duration: 1.5
      }],
    };
    sceneInstance.communication('roamingCamera', jsonData, (result) => {
      console.log(result);
    });
 `
  );

  result1 = getResultFromLevel(1);
  result1.label = '场景特效';
  result0.list.push(result1);

  /* --------------设置抗锯齿----------------*/
  addFunction(
    result1,
    '抗锯齿',
    `let jsonData = {
  taa: true,  // 是否开启抗锯齿
};
sceneInstance.communication('updateAntialias', jsonData, (result) => {
  console.log(result);
});
 `
  );

  /* --------------开启反射----------------*/
  addFunction(
    result1,
    '反射',
    `let jsonData = {
      enable: true,  // 是否开启反射
    };
    sceneInstance.communication('updateSsr', jsonData, (result) => {
      console.log(result);
    });
`
  );

  /* --------------开启泛光----------------*/
  addFunction(
    result1,
    '泛光',
    `let jsonData = {
      threshold: 0.5,  // 最小阈值
      factor: 0.5, // 强度因子
      radius: 0.5, // 泛光半径
    };
    sceneInstance.communication('updateBloom', jsonData, (result) => {
      console.log(result);
    });
`
  );

  /* --------------开启环境光遮蔽----------------*/
  addFunction(
    result1,
    '环境光遮蔽阴影',
    `let jsonData = {
      bias: 0.5,  // 阴影偏移
      radius: 0.5, // 遮蔽半径
      intensity: 0.5, // 强度因子
    };
    sceneInstance.communication('updateSsao', jsonData, (result) => {
      console.log(result);
    });
`
  );
  /* --------------锐化----------------*/
  addFunction(
    result1,
    '锐化',
    `let jsonData = {
      factor: 0,  // 强度因子
    };
    sceneInstance.communication('updateSharpen', jsonData, (result) => {
      console.log(result);
    });
`
  );

  /* --------------全局有向光----------------*/
  addFunction(
    result1,
    '全局有向光',
    `let jsonData = {
      direction: [0.13, 0.2, -0.37],  // 方向
      color: [0.9, 0.5, 0], // 颜色
    };
    sceneInstance.communication('updateDirLight', jsonData, (result) => {
      console.log(result);
    });
`
  );

  /* --------------环境光----------------*/
  addFunction(
    result1,
    '环境光',
    `let jsonData = {
      hue: 0,  // 色相
      saturability: 0,  // 饱和度
      brightness: 0,  // 明度
      exposure: 0,  // 曝光
      orientation: 0, // 方向
    };
    sceneInstance.communication('updateAmbientLight', jsonData, (result) => {
      console.log(result);
    });
`
  );
  return result0;
};

export default function interfaceTree() {
  const result = [];
  result.push(scnenObject(), layerObject(), globalControl());
  // console.log(result);
  return result;
}
