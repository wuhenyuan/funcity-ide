/*
 * @Author: 苏东鹏
 * @Date: 2023-11-09 15:04:03
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-11-09 15:08:53
 * @Description: 视点对象
 */

export default class Viewpoint {
  constructor(
    viewPoint = {
      center: [],
      zoom: 10,
      pitch: 45,
      bearing: 45
    }
  ) {
    const { center, zoom, pitch, bearing } = viewPoint;
    this.center = center;
    this.zoom = zoom;
    this.pitch = pitch;
    this.bearing = bearing;
    return this;
  }
}
