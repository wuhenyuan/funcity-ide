/* eslint-disable no-unused-expressions */
/* eslint-disable class-methods-use-this */
/*
 * @Author: 苏东鹏
 * @Date: 2023-11-09 14:24:12
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-11-09 15:58:32
 * @Description: 视角控制器
 */
import Viewpoint from './Viewpoint';

const { maptalks } = window;
export default class ViewControl {
  constructor(map) {
    this.rotatePlayer = null;
    this.autoRotate = false; // 自动旋转
    this.zoom = [0, 20]; // 缩放
    this.isRotate = true; // 旋转角限制
    this.maxPitch = 90; // 俯仰角
    this.minExtent = [110, 20]; // 最小坐标
    this.maxExtend = [114, 23]; // 最大坐标
    this.roamGap = 5; // 漫游间隔
    this.flyTime = 1; // 飞行时间
    this.roams = []; // 视角漫游列表
    Object.defineProperty(this, '_map', {
      value: map,
      enumerable: false,
      writable: false,
      configurable: false
    });

    return this;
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
    this.lockRotate(true);
    this.rotatePlayer.play();
  }

  rotatePause() {
    if (this.rotatePlayer) {
      this.rotatePlayer.pause();
    }
  }

  // 控制自动旋转
  autoRotate(isAutoRotate) {
    this.autoRotate = isAutoRotate;
    isAutoRotate ? this.rotatePlay() : this.rotatePause();
  }

  // 设置最大最小缩放
  setZoom(min, max) {
    console.log('min, max', min, max);
  }

  /**
   * 旋转角限制
   * @param {boolean} isLock
   */
  lockRotate(isLock) {
    this._map.setOptions(
      Object.assign(this._map.options, {
        dragRotate: Boolean(isLock),
        touchRotate: Boolean(isLock)
      })
    );
  }

  /**
   * 最大仰角
   */
  setMaxPitch(value) {
    if (!value || !(value instanceof Number)) return new Error(`非法值：${value}`);
    Object.assign(this._map.options, {
      maxPitch: value
    });
    return this._map.options.maxPitch;
  }

  /**
   * 最小坐标
   * @param {*} x
   * @param {*} y
   */
  setMinLonlat(xmin, ymin) {
    const currentExtent = this._map.getExtent();
    if (!maptalks) return new Error('maptalks 未安装挂载');
    const newExtent = new maptalks.Extent(xmin, ymin, currentExtent.xmax, currentExtent.ymax);
    this._map.setMaxExtent(newExtent);
    return newExtent;
  }

  /**
   * 最大坐标
   * @param {*} x
   * @param {*} y
   */
  setMaxLonlat(xmax, ymax) {
    const currentExtent = this._map.getExtent();
    if (!maptalks) return new Error('maptalks 未安装挂载');
    const newExtent = new maptalks.Extent(currentExtent.xmin, currentExtent.ymin, xmax, ymax);
    this._map.setMaxExtent(newExtent);
    return newExtent;
  }

  /**
   * 设置漫游间隔
   * @param {*} second
   */
  setRoamGap(second) {
    console.log('second', second);
  }

  /**
   * 设置视点列表
   * @param {Array} viewPointArray
   */
  setViewpoints(viewPointArray) {
    console.log('viewPointArray', viewPointArray);
  }

  /**
   * 增加漫游点
   * @param {*} args
   */
  pushViewpoint(
    args = {
      center: [],
      zoom: 10,
      pitch: 45,
      bearing: 45
    }
  ) {
    const vp = new Viewpoint(args);
    console.log('vp', vp);
  }

  // 根据下标删除漫游点
  delViewpoint(index) {
    console.log('index', index);
  }

  // 设置飞行时间
  setFlytime(second) {
    console.log('second', second);
  }

  /**
   * 漫游
   * @param {*} arr
   */
  roam(arr) {
    console.log('arr', arr);
  }

  destory() {
    this.rotatePause();
    this.rotatePlayer = null;
    this.roams = [];
  }
}
