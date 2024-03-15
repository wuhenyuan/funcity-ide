/*
 * @Author: Su
 * @Date: 2022-09-29 11:01:11
 * @LastEditTime: 2024-03-10 02:45:30
 * @LastEditors: su
 * @Description: scale适应
 * @FilePath: \guanqu3d\src\utils\scale.js
 */
export default class scaleBox {
  constructor(data) {
    this.width = data.width;
    this.height = data.height;
    this.scale = '';
    this.element = data?.element || document.querySelector('body');
    // 默认根据比例缩放、或者根据宽度/高度进行缩放 default width height
    this.status = 'default';
    this.setScale();
    window.addEventListener('resize', () => {
      this.setScale();
    });
    window.addEventListener('fullscreenchange', () => {
      this.setScale();
    });
  }

  getScale() {
    const { width, height } = this;
    const wh = window.innerHeight / height;
    const ww = window.innerWidth / width;
    // console.log(ww < wh ? ww : wh, width, height);
    let scaleData = ww < wh ? ww : wh;
    if (this.status === 'width') scaleData = ww;
    else if (this.status === 'height') scaleData = wh;
    return scaleData;
  }

  setScale() {
    this.scale = this.getScale();
    if (this.element) {
      this.element.style.setProperty('--scale', this.scale);
      this.element.style.setProperty('--unscale', 1 / this.scale);
      this.element.style.setProperty('zoom', this.scale);
    }
  }
}
