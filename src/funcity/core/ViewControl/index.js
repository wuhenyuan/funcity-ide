/* eslint-disable class-methods-use-this */
/*
 * @Author: 苏东鹏
 * @Date: 2023-11-09 14:24:12
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-11-09 15:07:06
 * @Description: 视角控制器
 */
import Viewpoint from './Viewpoint';

export default class ViewControl {
  constructor(map) {
    this.map = map;
    return this;
  }

  // 控制自动旋转
  autoRotate(isAutoRotate) {
    console.log('isAutoRotate', isAutoRotate);
  }

  // 设置最大最小缩放
  setZoom(min, max) {
    console.log('min, max', min, max);
  }

  /**
   * 旋转角限制
   * @param {*} isLock
   */
  lockRotate(isLock) {
    console.log('isLock', isLock);
  }

  /**
   * 俯仰角
   */
  setMaxPitch() {}

  /**
   * 最小坐标
   * @param {*} x
   * @param {*} y
   */
  setMinExtent(x, y) {
    console.log('x, y', x, y);
  }

  /**
   * 最大坐标
   * @param {*} x
   * @param {*} y
   */
  setMaxExtent(x, y) {
    console.log('x, y', x, y);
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
}
