/* eslint-disable no-param-reassign */
/* eslint-disable no-unused-expressions */
/* eslint-disable class-methods-use-this */
/*
 * @Author: 苏东鹏
 * @Date: 2023-11-09 14:24:12
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-06-25 15:48:42
 * @Description: 视角控制器
 */

import * as maptalks from 'maptalks';
import Viewpoint from './Viewpoint';

const FirstView = {
  center: [112.46549843, 26.18689581],
  zoom: 5.800502491819548,
  pitch: 0,
  bearing: -15.30000000000075
};
export default class ViewControl {
  constructor(map) {
    this.rotatePlayer = null;
    this.isAutoRotate = false; // 自动旋转
    this.zoom = [0, 20]; // 缩放
    this.isRotate = true; // 旋转角限制
    this.maxPitch = map.options.maxPitch || NaN; // 俯仰角
    this.minExtent = [110, 20]; // 最小坐标
    this.maxExtend = [114, 23]; // 最大坐标
    // 漫游相关参数
    this.counter = 0;
    this.roamGap = 5; // 漫游间隔
    this.flyTime = 1; // 飞行时间
    this.roams = []; // 视角漫游列表
    Object.defineProperty(this, '_map', {
      value: map,
      enumerable: false,
      writable: false,
      configurable: false
    });
    return new Proxy(this, {
      get: (target, property) => target[property],
      set: (target, property, value) => {
        target[property] = value;

        const handle = {
          isAutoRotate: () => this.autoRotate(value),
          zoom: () => this.setZoom(...value),
          isRotate: () => this.lockRotate(value),
          maxPitch: () => this.setMaxPitch(value),
          minExtent: () => this.setMinLonlat(...value),
          maxExtend: () => this.setMaxLonlat(...value),
          roamGap: () => this.setRoamGap(value)
        };
        try {
          handle[property] && handle[property]();
        } catch (error) {
          throw new Error(error);
        }
        return true;
      }
    });
  }

  async flyViews(views) {
    if (views.length === 0) return;
    if (views.length === 1) {
      this._map.setView(views[0]);
      return;
    }
    this._map.setView(FirstView);
    const viewAnimation = (view) => {
      return new Promise((resolve) => {
        const { zoom, center, pitch, bearing, gap, duration } = view;
        this.player = this._map.animateTo(
          {
            zoom,
            center,
            pitch,
            bearing
          },
          {
            duration: duration * 1000,
            easing: 'out'
          },
          function (frame) {
            if (frame.state.playState === 'finished') {
              setTimeout(() => {
                resolve(true);
              }, gap * 1000);
            }
          }
        );
      });
    };
    // eslint-disable-next-line no-restricted-syntax
    for (const view of views) {
      // eslint-disable-next-line no-await-in-loop
      await viewAnimation(view);
    }
  }

  rotatePlay() {
    if (!this.rotatePlayer) {
      this.rotatePlayer = this._map.animateTo(
        {
          bearing: this._map.getBearing() + 360
        },
        {
          easing: 'linear',
          duration: 15 * 1000,
          repeat: true
        }
      );
    }
    this.originRotate = this._map.options.dragRotate;
    // this.lockRotate(this.originRotate);
    this.rotatePlayer.play();
  }

  rotatePause() {
    if (this.rotatePlayer) {
      this.rotatePlayer.pause();
    }
    // this.lockRotate(this.originRotate);
  }

  // 控制自动旋转
  autoRotate(isAutoRotate) {
    isAutoRotate ? this.rotatePlay() : this.rotatePause();
  }

  // 设置最大最小缩放
  setZoom(min, max) {
    if (max < min) return new Error('最大值比最小值小');
    // 判断当前Zoom，缩到区间内
    const curZoom = this._map.getZoom();
    if (curZoom < min) this._map.setZoom(min);
    if (curZoom > max) this._map.setZoom(max);
    this._map.setOptions(
      Object.assign(this._map.options, {
        minZoom: min,
        maxZoom: max
      })
    );
    return this.zoom;
  }

  /**
   * 旋转角限制
   * @param {boolean} isLock
   */
  lockRotate(isLock) {
    this._map.setOptions(
      Object.assign(this._map.options, {
        dragRotate: Boolean(isLock),
        dragPitch: Boolean(isLock),
        touchRotate: Boolean(isLock)
      })
    );
  }

  /**
   * 最大仰角
   */
  setMaxPitch(value) {
    if (typeof value !== 'number') return new Error(`非法值：${value}`);
    // eslint-disable-next-line no-nested-ternary
    const val = value > 89 ? 89 : value < 1 ? 1 : value;
    this._map.setOptions(
      Object.assign(this._map.options, {
        maxPitch: val
      })
    );
    return this._map.options.maxPitch;
  }

  /**
   * 最小坐标
   * @param {*} x
   * @param {*} y
   */
  setMinLonlat(xmin, ymin) {
    if (!maptalks) return new Error('maptalks 未安装挂载');
    const currentExtent = this._map.getMaxExtent();
    const newExtent = new maptalks.Extent(xmin, ymin, currentExtent.xmax, currentExtent.ymax);
    this._map.setMaxExtent(newExtent);
    this.minExtent = [xmin, ymin];
    return newExtent;
  }

  /**
   * 最大坐标
   * @param {*} x
   * @param {*} y
   */
  setMaxLonlat(xmax, ymax) {
    if (!maptalks) return new Error('maptalks 未安装挂载');
    this.maxExtend = [xmax, ymax];
    const currentExtent = this._map.getMaxExtent();
    const newExtent = new maptalks.Extent(currentExtent.xmin, currentExtent.ymin, xmax, ymax);
    this._map.setMaxExtent(newExtent);
    return newExtent;
  }

  /**
   * 设置漫游间隔
   * @param {*} second
   */
  setRoamGap(second) {
    this.roamGap = typeof second === 'number' ? second : 5;
  }

  /**
   * 设置视点列表
   * @param {Array} viewPointArray
   */
  setViewpoints(viewPointArray) {
    if (viewPointArray instanceof Array) {
      this.roams = viewPointArray.map((viewPoint) => {
        return new Viewpoint(viewPoint);
      });
      return this.roams;
    }
    return new Error('viewPointArray 不是有效值');
  }

  /**
   * 增加漫游点
   * @param {*} args
   */
  pushViewpoint(
    args = {
      center: [116.39022241, 39.91593771], // 坐标
      zoom: 10, // 缩放
      pitch: 45, // 俯仰角
      bearing: 45 // 偏转角
    }
  ) {
    const vp = new Viewpoint(args);
    if (vp) this.roams.push(vp);
  }

  // 根据下标删除漫游点
  delViewpoint(index) {
    if (!this.roams[index]) {
      return new Error('index不合法');
    }
    this.roams.splice(index, 1);
    return this.roams;
  }

  // 设置飞行时间
  setFlytime(second) {
    this.flyTime = typeof second === 'number' ? second : 1;
  }

  /**
   * 漫游
   */
  roamPlay(callback) {
    const playTime = (this.roamGap + this.flyTime) * 1000;
    const animation = () => {
      if (this.counter === this.roams.length) {
        this.roamStop();
        if (callback && callback instanceof Function) callback();
        return 'finish';
      }
      this._map.animateTo(
        { ...this.roams[this.counter] },
        {
          duration: this.flyTime * 1000
        }
      );
      this.counter += 1;
      return animation;
    };
    this.roamTimer = setInterval(animation(), playTime);
    return 'no play';
  }

  roamPause() {
    if (this.roamTimer) clearInterval(this.roamTimer);
    // 因为循环多了1
    this.counter -= 1;
  }

  roamStop() {
    if (this.roamTimer) clearInterval(this.roamTimer);
    this.counter = 0;
  }

  clearRoams() {
    this.roams = [];
  }

  destory() {
    this.rotatePause();
    this.rotatePlayer = null;
    this.roams = [];
  }
}
