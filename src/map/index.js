/*
 * @Description:
 * @Autor: xjh
 * @Date: 2022-05-16 15:20:51
 * @LastEditors: wenrongz 2920356983@qq.com
 * @LastEditTime: 2022-08-19 17:20:58
 */
import { sceneConfig } from './sceneConfig';

const { ftthree } = window;

export default class FtThree {
  constructor(opts) {
    this.viewer = null;
    this.init(opts.canvas);
  }

  init(dom) {
    const isDOM = dom instanceof HTMLElement;
    const canvas = isDOM ? dom : document.getElementById(dom);
    this.viewer = new ftthree.Viewer(canvas, {
      config: sceneConfig
    });
    window.viewer = this.viewer;

    // 测试切换主题，正式开发请删除
    setTimeout(() => {
      this.changeTheme(1, true);
    }, 5000);
  }

  changeTheme(value) {
    this.viewer.sceneConfig.changeTheme(value, true);
  }

  destroy() {
    this.viewer.destroy();
  }
}
