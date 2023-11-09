/* eslint-disable class-methods-use-this */
/*
 * @Author: 苏东鹏
 * @Date: 2023-11-09 14:24:12
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-11-09 14:24:14
 * @Description: 视角控制器
 */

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
   * 设置
   * @param {*} arr
   */
  setRoams(arr) {
    console.log('arr', arr);
  }

  /**
   * 增加漫游点
   * @param {*} args
   */
  pushRoam(
    args = {
      center: [],
      zoom: 10,
      pitch: 45,
      bearing: 45
    }
  ) {
    console.log('args', ...args);
  }

  // 根据下标删除漫游点
  delRoam(index) {
    console.log('index', index);
  }

  // 设置飞行时间
  setFlytime(second) {
    console.log('second', second);
  }
}
