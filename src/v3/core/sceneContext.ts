/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2025-10-15 17:45:03
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2025-11-21 15:51:46
 * @FilePath: \funcity-ide\src\v3\core\sceneContext.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
const ContextKey = '__Context__'

/**
 * 管理实体层级中的上下文依赖。
 * 子实体可以从父实体中获取提供的上下文值。
 */
export class SceneContext {
  
  /**
   * 从指定实体开始向上查找上下文值。
   * @param object3d 起始实体
   * @param name 上下文名称/键
   * @returns 找到的值，或者 undefined
   */
  static get(object3d, name) {
    let current = object3d;
    while (current) {
      if (current.metadata?.[ContextKey]?.[name] !== undefined) {
        // 检查 undefined 而不是 truthy，因为值可能就是 false 或 0
        return current.metadata[ContextKey][name];
      }
      current = current.parent;
    }
  }

  /**
   * 在指定实体上提供一个上下文值。
   * @param object3d 要提供值的实体或对象
   * @param name 上下文名称/键
   * @param value 上下文值
   */
  static provide(object3d, name, value) {
    object3d.metadata ??= {};
    object3d.metadata[ContextKey] ??= {};
    object3d.metadata[ContextKey][name] = value;
  }

  static remove(object3d, name) {
    if (object3d.metadata?.[ContextKey]?.[name]) {
      object3d.metadata[ContextKey][name] = undefined;
    }
  }

  /**
   * 清除指定实体上提供的所有上下文值。
   * @param object3d 要清除的实体
   */
  static clear(object3d) {
    if (object3d.metadata?.[ContextKey]) {
      object3d.metadata[ContextKey] = {};
    }
  }

  /**
   * 将指定实体上的所有上下文值复制到另一个实体上。
   * @param fromObject 源实体
   * @param toObject 目标实体
   */
  static copy(fromObject, toObject) {
    const context = fromObject.metadata?.[ContextKey];
    if (context) {
      for (const [name, value] of Object.entries(context)) {
        this.provide(toObject, name, value);
      }
    }
  }

  /**
   * 将指定实体上的所有上下文值移动到另一个实体上，并清除源实体上的上下文。
   * @param fromObject 源实体
   * @param toObject 目标实体
   */
  static move(fromObject, toObject) {
    this.copy(fromObject, toObject);
    this.clear(fromObject);
  }
}
