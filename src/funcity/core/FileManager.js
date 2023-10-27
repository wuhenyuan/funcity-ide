/*
 * @Author: 苏东鹏
 * @Date: 2023-10-16 10:01:51
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-10-27 10:37:11
 * @Description: 文件系统
 */
/* eslint-disable consistent-return */
const { maptalks } = window;
export default class FileManager {
  static opration(key, params) {
    const op = {
      input: this.input(params),
      close: this.close(),
      save: this.save(),
      saveas: this.saveas(),
      output: this.output(),
      destroy: this.destroy()
    };

    if (op[key]) op[key]();
  }

  // 导入
  static input(dom, data) {
    if (!dom || !data) return undefined;
    const _data = typeof data === 'string' ? JSON.parse(data) : data;
    return maptalks.Map.fromJSON(dom, _data);
  }

  // TODO 关闭
  static close() {
    return this;
  }

  // 保存
  static save(targetMap) {
    const _map = targetMap || window.map;
    if (_map) {
      const jsonContent = JSON.stringify(
        _map.toJSON({
          baseLayer: true,
          layers: true,
          clipExtent: null
        })
      );
      const blob = new Blob([jsonContent], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      // 创建一个下载链接
      const downloadLink = document.createElement('a');
      downloadLink.href = url;
      downloadLink.download = 'map.json';
      // BUG  控制台报警告，解决方法需要https连接和证书
      downloadLink.click();
      // 释放临时URL资源
      URL.revokeObjectURL(url);
    } else {
      console.log('没有需要保存的东西');
    }

    return this;
  }

  // TODO 另存为
  static saveas() {
    return this;
  }

  // TODO 导出
  static output() {
    return this;
  }

  // 销毁
  static remove() {
    if (window.map) {
      window.map.remove();
    }
    return this;
  }
}
