import groundPic from '../assets/images/ground.png';

const { maptalks } = window;
export default function useMap(dom) {
  const map = new maptalks.Map(dom, {
    center: [113.33515462, 23.14585],
    zoom: 18,
    pitch: 45,
    centerCross: true,
    attribution: false,
    zoomControl: true, // add zoom control
    scaleControl: true, // add scale control
    overviewControl: false, // add overview control
    lights: {
      directional: {
        direction: [0.7, -0.88, -0.5],
        color: [0.5, 0, 0]
      },
      ambient: {
        resource: {
          url: `${window.location.origin}/hdr/day.hdr`,
          prefilterCubeSize: 256
        },
        exposure: 2.197,
        hsv: [-0.021, 0.489, 0.149],
        orientation: 0,
        luminance: 0
      }
    }
    // baseLayer: new maptalks.TileLayer('base', {
    //   urlTemplate: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
    //   subdomains: ['a', 'b', 'c', 'd'],
    //   attribution:
    //     '&copy; <a href="http://osm.org">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/">CARTO</a>'
    // })
  });

  const sceneConfig = {
    environment: {
      enable: true, // 是否开启环境天空盒绘制
      mode: 1, // 天空盒模式： 0: 氛围模式， 1: 实景模式
      level: 0, // 实景模式下的模糊级别，0-3
      brightness: 1 // 天空盒的明亮度，-1 - 1， 默认为0
    },
    shadow: {
      type: 'esm', // 阴影模式，固定为esm
      enable: true, // 是否开启
      quality: 'high', // 阴影质量，可选的值：high, medium, low
      opacity: 1, // 阴影的透明度，0 - 1
      color: [0, 0, 0], // 阴影的颜色，归一化三位rgb颜色值
      blurOffset: 1 // 阴影模糊偏移量，值越高阴影越模糊
    },
    ground: {
      enable: true, // 是否开启地面绘制
      renderPlugin: {
        // 地面的绘制插件，取值范围 lit 或者 fill
        type: 'lit'
      },
      symbol: {
        ssr: false, // 是否开启ssr，屏幕空间反射
        material: {
          baseColorTexture: groundPic,
          baseColorFactor: [0.3450981, 0.3372549, 0.2117647, 1],
          hsv: [-0.468, 1, -0.128],
          baseColorIntensity: 1.6,
          contrast: 1,
          roughnessFactor: 1,
          metallicFactor: 0,
          normalTexture: groundPic,
          uvScale: [0.1, 0.1],
          normalMapFactor: 1,
          emitColorFactor: 1,
          noiseTexture: groundPic
        }, // 如果绘制插件为lit，设置pbr材质
        polygonFill: [0.2, 0.2, 0.2, 1], // 四位归一化颜色值
        polygonOpacity: 1 // 透明度 0-1
      }
    },
    postProcess: {
      enable: true, // 是否开启后处理
      antialias: {
        enable: true, // 是否开启FXAA后处理
        taa: true // 是否开启taa后处理
      },
      ssr: {
        enable: true // 是否开启屏幕空间反射
      },
      ssao: {
        enable: true, // 是否开启屏幕空间环境光遮蔽
        bias: 0.03, // 阴影偏移值，越大，阴影就越清晰，0.05 - 1
        radius: 0.08, // 遮蔽半径，越大，阴影就越清晰， 0.05 - 1
        intensity: 1.5 // 强度因子， 0.1 - 5
      },
      sharpen: {
        enable: false, // 是否开启锐化
        factor: 0.2 // 强度因子，0 - 1
      },
      bloom: {
        enable: true, // 是否开启泛光
        factor: 1, // 强度因子 0.1 - 5
        threshold: 0, // 最小阈值（亮度低于阈值的区域不发光） 0 - 1
        radius: 1 // 泛光半径 0.1 - 4
      },
      outline: {
        enable: true // 是否开启高亮后处理
      }
    }
  };
  const threeLayer = new maptalks.ThreeLayer('three');
  const groupLayer = new maptalks.GroupGLLayer('group', [threeLayer], { sceneConfig });
  groupLayer.addTo(map);
  map.groupLayer = groupLayer;
  map.threeLayer = threeLayer;
  window.map = map;
  return map;
}
