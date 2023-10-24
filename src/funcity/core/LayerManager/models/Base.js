/*
 * @Author: 苏东鹏
 * @Date: 2023-10-20 15:36:33
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-10-20 15:53:03
 * @Description: 图层数据基类
 */
export default class Base {
  constructor({ id, label, zIndex, visible }) {
    this.id = id || Math.random().toString(16).slice(2); // 渲染用的id
    this.label = label; // 渲染的字段
    this.zIndex = zIndex; // 项目再图层中的位置
    this.visible = visible; // 可见性
  }
}
