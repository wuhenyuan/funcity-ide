/*
 * @Description:
 * @Autor: xjh
 * @Date: 2022-05-16 15:20:51
 * @LastEditors: xjh
 * @LastEditTime: 2022-05-16 15:39:27
 */
import * as ftThree from 'ftthree';

export default class FtThree {
  constructor(opts) {
    this.viewer = null;
    this.init(opts.canvas);
  }

  init(dom) {
    const isDOM = dom instanceof HTMLElement;
    const canvas = isDOM ? dom : document.getElementById(dom);
    this.viewer = new ftThree.Viewer(canvas, {
      center: [0, 0],
      height: 100,
      pitch: 0,
      bearing: 45
    });
  }
}
