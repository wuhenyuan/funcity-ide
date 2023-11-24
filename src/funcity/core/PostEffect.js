/* eslint-disable class-methods-use-this */
/* eslint-disable no-param-reassign */
/*
 * @Author: 苏东鹏
 * @Date: 2023-11-24 15:30:56
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-11-24 15:48:38
 * @Description: GroupGLLayer 特效管理
 */

export default class PostEffect {
  constructor(map) {
    this.antialias = this.proxyAntialias();
    this.ssr = this.proxySsr();
    this.ssao = this.proxySsao();
    this.sharpen = this.proxySharpen();
    this.bloom = this.proxyBloom();
    this.outline = this.proxyOutline();
    Object.defineProperty(this, 'enable', {
      value: true,
      set: () => {
        // handle enable
        console.log(this.enable);
      }
    });
    Object.defineProperty(this, '_map', {
      value: map
    });
    return this;
  }

  proxyAntialias() {
    return new Proxy(
      {
        enable: true, // 是否开启FXAA后处理
        taa: true // 是否开启taa后处理
      },
      {
        get: (target, property) => target[property],
        set: (target, property, value) => {
          target[property] = value;
          return true;
        }
      }
    );
  }

  proxySsr() {
    return new Proxy(
      {
        enable: true // 是否开启屏幕空间反射
      },
      {
        get: (target, property) => target[property],
        set: (target, property, value) => {
          target[property] = value;
          return true;
        }
      }
    );
  }

  proxySsao() {
    return new Proxy(
      {
        enable: true, // 是否开启环境光遮蔽
        bias: 0.03, // 阴影偏移值，越大，阴影就越清晰，0.05 - 1
        radius: 0.08, // 遮蔽半径，越大，阴影就越清晰， 0.05 - 1
        intensity: 1.5 // 强度因子， 0.1 - 5
      },
      {
        get: (target, property) => target[property],
        set: (target, property, value) => {
          target[property] = value;
          return true;
        }
      }
    );
  }

  proxySharpen() {
    return new Proxy(
      {
        enable: false, // 是否开启锐化
        factor: 0.2 // 强度因子，0 - 1
      },
      {
        get: (target, property) => target[property],
        set: (target, property, value) => {
          target[property] = value;
          return true;
        }
      }
    );
  }

  proxyBloom() {
    return new Proxy(
      {
        enable: true, // 是否开启泛光
        factor: 1, // 强度因子 0.1 - 5
        threshold: 0, // 最小阈值（亮度低于阈值的区域不发光） 0 - 1
        radius: 1 // 泛光半径 0.1 - 4
      },
      {
        get: (target, property) => target[property],
        set: (target, property, value) => {
          target[property] = value;
          return true;
        }
      }
    );
  }

  // eslint-disable-next-line sonarjs/no-identical-functions
  proxyOutline() {
    return new Proxy(
      {
        enable: true // 是否开启高亮后处理
      },
      {
        get: (target, property) => target[property],
        set: (target, property, value) => {
          target[property] = value;
          return true;
        }
      }
    );
  }
}
