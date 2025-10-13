import { Signal } from './signal';

// 定义 Tickable 接口
export interface Tickable {
  onTick(deltaTime: number): void;
}

// 全局的元数据存储，用于记录对象的 tick 组信息
// targetGroup: 用户期望对象所在的组
// currentGroup: 对象当前实际所在的组 (用于脏检查)
const tickMeta = new WeakMap<object, { targetGroup: number; currentGroup: number }>();

/**
 * 为一个对象设置 Tick 组。
 * 这个函数是全局的，可以在任何地方调用，为任何对象配置 tick 行为。
 * @param target - 目标对象 (Entity, Component, Service, etc.)
 * @param group - Tick 组，数字越小越先执行。
 */
export function setTickGroup(target: object, group: number) {
  if (!tickMeta.has(target)) {
    // 首次设置时，currentGroup 应该是对象当前实际所在的组 (通常是 0)
    // targetGroup 则是新的目标组。
    // 这样可以确保在 tick 过程中首次修改 group 时，能够被脏检查机制捕获。
    tickMeta.set(target, { targetGroup: group, currentGroup: getTickGroup(target) });
  } else {
    tickMeta.get(target)!.targetGroup = group;
  }
}

/**
 * 获取一个对象当前的 tick 组。
 * @param target - 目标对象
 * @returns 当前的 tick 组，如果未设置则返回 0。
 */
export function getTickGroup(target: object): number {
  return tickMeta.get(target)?.currentGroup ?? 0;
}

export class Ticker {
  // 存储不同组的 Tickable 对象
  private _tickGroups = new Map<number, Set<Tickable>>();
  // 缓存排序后的组键，用于优化 tick 性能
  private _sortedGroupKeys: number[] = [];
  private _needsSort = false;

  // 用于标记在上一帧 tick 中发现 group 发生变化的对象
  private _dirtyTickables: Tickable[] = [];

  // 信号
  public readonly onPreTickSignal = new Signal<number>();
  public readonly onPostTickSignal = new Signal<number>();

  /**
   * 将一个对象添加到 tick 系统中。
   * @param tickable - 要添加的 Tickable 对象。
   */
  add(tickable: Tickable) {
    const meta = tickMeta.get(tickable);
    // 读取目标 group
    const group = meta?.targetGroup ?? 0;

    // 如果该组不存在，创建一个 Set
    if (!this._tickGroups.has(group)) {
      this._tickGroups.set(group, new Set());
      this._needsSort = true; // 标记需要重新排序
    }

    // 将对象添加到对应组
    this._tickGroups.get(group)!.add(tickable);

    // 更新 meta，表示它现在已经在正确的 group 里了
    if (meta) {
      meta.currentGroup = group;
    }
  }

  /**
   * 从 tick 系统中移除一个对象。
   * @param tickable - 要移除的 Tickable 对象。
   */
  remove(tickable: Tickable) {
    const meta = tickMeta.get(tickable);
    // 从当前所在的组中移除
    const group = meta?.currentGroup ?? 0;
    const groupSet = this._tickGroups.get(group);
    if (groupSet) {
      groupSet.delete(tickable);
      // 如果组为空，可以移除它以节省内存
      if (groupSet.size === 0) {
        this._tickGroups.delete(group);
        this._needsSort = true; // 标记需要重新排序
      }
    }
  }

  /**
   * 执行一次 tick 循环。
   * @param deltaTime - 自上一帧以来的时间间隔（毫秒）。
   */
  tick(deltaTime: number) {
    // 在 tick 循环开始时，处理上一帧标记的“脏”对象
    if (this._dirtyTickables.length > 0) {
      this._processGroupChanges();
    }

    this.onPreTickSignal.emit(deltaTime);

    // 如果需要，对组键进行排序
    if (this._needsSort) {
      this._sortedGroupKeys = Array.from(this._tickGroups.keys()).sort((a, b) => a - b);
      this._needsSort = false;
    }

    // 按排序后的组顺序执行 tick
    for (const groupKey of this._sortedGroupKeys) {
      const group = this._tickGroups.get(groupKey);
      if (group) {
        for (const tickable of group) {
          // 在 tick 期间，检查 meta 是否变化
          const meta = tickMeta.get(tickable);
          if (meta && meta.targetGroup !== meta.currentGroup) {
            // 如果目标 group 和当前 group 不一致，说明 group 在 tick 过程中被修改了
            // 将其标记为脏，以便在下一帧处理
            if (!this._dirtyTickables.includes(tickable)) {
              // 避免重复添加
              this._dirtyTickables.push(tickable);
            }
          }
          tickable.onTick?.(deltaTime);
        }
      }
    }

    this.onPostTickSignal.emit(deltaTime);
  }

  dispose() {
    this.onPreTickSignal.dispose();
    this.onPostTickSignal.dispose();
  }

  /**
   * 处理在上一帧中发现的 group 变更。
   * 将对象从旧的组移动到新的组。
   */
  private _processGroupChanges() {
    for (const tickable of this._dirtyTickables) {
      // 从旧的组中移除
      this.remove(tickable);
      // 添加到新的组中 (add 方法会读取最新的 targetGroup)
      this.add(tickable);
    }
    // 清空脏列表
    this._dirtyTickables.length = 0;
  }
}
