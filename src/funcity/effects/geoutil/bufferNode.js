/*
 * @Description:
 * @Autor: cy
 * @Date: 2024-01-25 17:23:42
 * @LastEditors: cy
 * @LastEditTime: 2024-01-25 17:24:23
 */

export default class BufferNode {
  constructor(i, x, y) {
    this.i = i; // vertex coordinates

    this.x = x;
    this.y = y; // previous and next vertex nodes in a polygon ring

    this.prev = null;
    this.next = null; // z-order curve value

    this.z = 0; // previous and next nodes in z-order

    this.prevZ = null;
    this.nextZ = null; // indicates whether this is a steiner point

    this.steiner = false;
  }
}
