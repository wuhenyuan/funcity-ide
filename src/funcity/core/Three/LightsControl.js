/* eslint-disable no-unused-vars */
/* eslint-disable class-methods-use-this */
export default class LightsControl {
  constructor(lightGroup) {
    this.list = lightGroup;
  }

  // 设置强度
  setIntensity(id, val) {}

  // 设置颜色
  setColor(id, val) {}

  // 设置距离
  setDistance(id, val) {}

  // 设置旋转角
  setRotate(id, val) {}

  // 设置俯仰角
  setPitch(id, val) {}

  // 设置焦点
  setFocus(id, val) {}

  // 设置阴影
  setShadow(id, key, val) {}

  // 设置起点位置
  setStartPosition(id, val) {}

  // 设置最大范围
  setMaxRenge(id, val) {}

  // 天空颜色
  setSkyColor(id, val) {}

  // 设置地面颜色
  setGroundColor(id, val) {}

  // 设置可见性
  setVisible(id, val) {}
}
