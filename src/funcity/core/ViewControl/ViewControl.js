/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-12-15 17:22:19
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-01-08 14:55:10
 * @FilePath: \funcity-ide\src\funcity\core\ViewControl\ViewControl.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
const FirstView = {
  center: [112.46549843, 26.18689581],
  zoom: 5.800502491819548,
  pitch: 0,
  bearing: -15.30000000000075
};
export default class ViewControl {
  constructor(viewer) {
    this.viewer = viewer;
    this.map = viewer.map;
  }

  async flyViews(views) {
    if (views.length === 1) {
      this.map.setView(views[0]);
      return;
    }
    this.map.setView(FirstView);
    const viewAnimation = (view) => {
      return new Promise((resolve) => {
        const { zoom, center, pitch, bearing, gap, duration } = view;
        this.map.animateTo(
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
}
