/* eslint-disable */

import { Material, Object3D } from 'three';

class MaterialUtils {
  /**
   * 绑定全局材质的编译事件
   *
   * @param {Function} listener - 监听事件，接收参数为 shader 和 material
   */
  static utilsRegisterMaterialOnBeforeCompile(listener) {
    // 1. 检查参数是否是函数
    if (typeof listener !== 'function') {
      console.warn('Listener must be a function.');
      return;
    }
    // 2. 初始化全局监听器列表（如果还没有初始化）
    if (!Material._globalOnBeforeCompileListeners) {
      Material._globalOnBeforeCompileListeners = [];

      // 保存原始 onBeforeCompile 方法
      const originalOnBeforeCompile = Material.prototype.onBeforeCompile;

      // 重写 Material.prototype.onBeforeCompile 方法
      Material.prototype.onBeforeCompile = function (shader) {
        // 调用原始的 onBeforeCompile 方法（如果存在）
        if (originalOnBeforeCompile) {
          originalOnBeforeCompile.call(this, shader);
        }

        // 遍历调用全局的监听器
        for (const globalListener of Material._globalOnBeforeCompileListeners) {
          globalListener(shader, this);
        }
      };
    }

    // 3. 添加新的监听器（如果还没有添加）
    if (!Material._globalOnBeforeCompileListeners.includes(listener)) {
      Material._globalOnBeforeCompileListeners.push(listener);
    }
  }

  /**
   * 绑定全局对象的渲染前事件
   *
   * @param {Function} listener - 监听事件，接收参数为 renderer, scene, camera, geometry, material, group, object
   */
  static utilsRegisterObjectOnBeforeRender(listener) {
    if (typeof listener !== 'function') {
      console.warn('Listener must be a function.');
      return;
    }

    // 初始化全局监听列表
    if (!Object3D._globalOnBeforeRenderListeners) {
      Object3D._globalOnBeforeRenderListeners = [];

      // 保存原始 onBeforeRender 方法
      const originalOnBeforeRender = Object3D.prototype.onBeforeRender;

      // 重写 Object3D.prototype.onBeforeRender 方法
      Object3D.prototype.onBeforeRender = function (
        renderer,
        scene,
        camera,
        geometry,
        material,
        group
      ) {
        // 调用原始的 onBeforeRender 方法（如果存在）
        if (originalOnBeforeRender) {
          originalOnBeforeRender.call(this, renderer, scene, camera, geometry, material, group);
        }

        // 遍历调用全局的监听器
        for (const globalListener of Object3D._globalOnBeforeRenderListeners) {
          globalListener(renderer, scene, camera, geometry, material, group, this);
        }
      };
    }

    // 添加监听器到全局列表
    if (!Object3D._globalOnBeforeRenderListeners.includes(listener)) {
      Object3D._globalOnBeforeRenderListeners.push(listener);
    }
  }
}

export default MaterialUtils;
