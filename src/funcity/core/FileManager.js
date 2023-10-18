/*
 * @Author: 苏东鹏
 * @Date: 2023-10-16 10:01:51
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-10-18 11:04:06
 * @Description: 文件系统
 */
/* eslint-disable consistent-return */
const { maptalks } = window;
export default class FileManager {
  static opration(key, params) {
    const op = {
      newMap: this.newMap(params),
      input: this.input(params),
      close: this.close(),
      save: this.save(),
      saveas: this.saveas(),
      output: this.output(),
      destroy: this.destroy()
    };

    if (op[key]) op[key]();
  }

  // 新建
  static newMap(dom) {
    if (!dom || !(dom instanceof HTMLElement)) return;
    const map = new maptalks.Map(dom, {
      center: [116.39105683, 39.9151731], // 默认位置 北京天安门
      zoom: 16,
      pitch: 45,
      bearing: -45,
      centerCross: true,
      attribution: false,
      zoomControl: true, // add zoom control
      scaleControl: true, // add scale control
      overviewControl: false, // add overview control
      lights: {
        directional: {
          direction: [0, 0, 0],
          color: [0, 0, 0]
        },
        ambient: {
          resource: {
            url: ``
          },
          exposure: 1,
          hsv: [0, 0, 0],
          orientation: 0,
          luminance: 0
        }
      }
    });
    const sceneConfig = {
      environment: {
        enable: true, // 是否开启环境天空盒绘制
        mode: 0, // 天空盒模式： 0: 氛围模式， 1: 实景模式
        level: 0, // 实景模式下的模糊级别，0-3
        brightness: 0 // 天空盒的明亮度，-1 - 1， 默认为0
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
          ssr: true, // 是否开启ssr，屏幕空间反射
          material: {
            baseColorTexture: '',
            baseColorFactor: [0, 0, 0, 1],
            hsv: [0, 0, 0],
            baseColorIntensity: 1,
            contrast: 1,
            roughnessFactor: 1,
            metallicFactor: 0,
            normalTexture: '',
            uvScale: [0.1, 0.1],
            normalMapFactor: 1,
            emitColorFactor: 1,
            noiseTexture: ''
          }, // 如果绘制插件为lit，设置pbr材质
          polygonFill: [0, 0, 0, 1], // 四位归一化颜色值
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
    const tileLayer = new maptalks.TileLayer('base', {
      urlTemplate: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
      subdomains: ['a', 'b', 'c', 'd'],
      attribution:
        '&copy; <a href="http://osm.org">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/">CARTO</a>'
    });
    const threeLayer = new maptalks.ThreeLayer('three');
    const groupLayer = new maptalks.GroupGLLayer('group', [tileLayer, threeLayer], { sceneConfig });
    groupLayer.addTo(map);

    if (import.meta.env.DEV) window.map = map;
    return map;
  }

  // 导入
  static input(dom, data) {
    if (!data || !dom) return;
    const _data = JSON.parse(data);
    window.map = maptalks.Map.fromJSON(dom, _data);
    return window.map;
  }

  // TODO 关闭
  static close() {
    return this;
  }

  // 保存
  static save(targetMap) {
    const _map = targetMap || window.map;
    if (_map) {
      const jsonContent = JSON.stringify(
        _map.toJSON({
          baseLayer: true,
          layers: true,
          clipExtent: null
        })
      );
      const blob = new Blob([jsonContent], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      // 创建一个下载链接
      const downloadLink = document.createElement('a');
      downloadLink.href = url;
      downloadLink.download = 'map.json';
      // BUG  控制台报警告，解决方法需要https连接和证书
      downloadLink.click();
      // 释放临时URL资源
      URL.revokeObjectURL(url);
    } else {
      console.log('没有需要保存的东西');
    }

    return this;
  }

  // TODO 另存为
  static saveas() {
    return this;
  }

  // TODO 导出
  static output() {
    return this;
  }

  // 销毁
  static remove() {
    if (window.map) {
      window.map.remove();
    }
    return this;
  }
}
