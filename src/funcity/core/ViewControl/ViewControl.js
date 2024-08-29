/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-12-15 17:22:19
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-08-23 10:51:16
 * @FilePath: \funcity-ide\src\funcity\core\ViewControl\ViewControl.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */

/**
 * ViewControl 类，用于控制地图视图的动画和切换。
 */
class ViewControl {
  /**
   * 构造函数，初始化 ViewControl 实例。
   * @param {Object} viewer - Viewer 对象，包含地图实例。
   */
  constructor(viewer) {
    this.viewer = viewer;
    this.map = viewer.map;
    this.player = null;
  }

  /**
   * 执行飞行视图动画，从第一个视图飞到多个视图。
   * @param {Object} firstView - 第一个视图的配置，包括 zoom, center, pitch, bearing 等属性。
   * @example
   * {
   *   zoom: 12,                        // 缩放级别
   *   center: [120.16, 30.25],         // 地图中心点的坐标 [经度, 纬度]
   *   pitch: 45,                       // 地图倾斜角度
   *   bearing: 0                       // 地图旋转角度
   * }
   * @param {Array} views - 视图配置数组，每个视图包含 zoom, center, pitch, bearing, gap, duration 等属性。
   */
  async flyViews(firstView, views) {
    if (views.length === 1) {
      this.map.setView(views[0]);
      return;
    }
    this.map.setView(firstView);
    const viewAnimation = (view) => {
      return new Promise((resolve) => {
        const { zoom, center, pitch, bearing, gap, duration } = view;
        this.player = this.map.animateTo(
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
            if (frame.state.playState === 'idle') {
              resolve(false);
            }
          }
        );
      });
    };
    // eslint-disable-next-line no-restricted-syntax
    for (const view of views) {
      // eslint-disable-next-line no-await-in-loop
      const result = await viewAnimation(view);
      if (!result) return;
    }
  }

  /**
   * 暂停当前视图动画。
   */
  pause() {
    if (this.player) {
      this.player.pause();
    }
  }

  /**
   * 取消当前视图动画。
   */
  finish() {
    if (this.player) {
      this.player.cancel();
    }
  }

  /**
   * 继续播放当前视图动画。
   */
  play() {
    if (this.player) {
      this.player.play();
    }
  }
}

export default ViewControl;
