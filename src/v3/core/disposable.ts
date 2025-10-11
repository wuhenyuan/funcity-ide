export type IDisposable = { dispose(): void };

/**
 * 正向关系图: owner -> Set<owned>
 * 使用 WeakMap，当 owner 被垃圾回收时，其所有权记录会自动清除，防止内存泄漏。
 */
const forwardMap = new WeakMap<object, Set<IDisposable>>();

/**
 * 反向关系图: owned -> owner
 * 用于高效实现 getOwner。当 owned 对象被回收时，记录也会自动清除。
 */
const reverseMap = new WeakMap<IDisposable, object>();

/**
 * 已处理的对象的弱引用集合，用于实现幂等性
 */
const disposedSet = new WeakSet<object>();

/**
 * 声明一个对象对另一个可销毁对象的所有权。
 * 当 owner 被 dispose 时，所有被它拥有的对象也会被级联销毁。
 * 一个对象同时只能被一个 owner 拥有，重复 own 会自动转移所有权。
 * @param owner 所有者对象。
 * @param owned 被拥有的、实现了 IDisposable 接口的对象。
 * @returns 返回被拥有的对象，方便进行链式调用。
 */
export function own<T extends IDisposable>(owner: object, owned: T): T {
  const currentOwner = getOwner(owned);
  if (currentOwner) {
    disown(currentOwner, owned);
  }

  let ownedSet = forwardMap.get(owner);
  if (!ownedSet) {
    ownedSet = new Set<IDisposable>();
    forwardMap.set(owner, ownedSet);
  }

  ownedSet.add(owned);
  reverseMap.set(owned, owner);

  return owned;
}

/**
 * 创建一个绑定了所有者的 own 函数，用于简化调用。
 * @param owner 所有者对象。
 * @returns 返回一个新的函数，该函数接收一个可销毁对象并自动建立所有权。
 */
export function ownBy<O extends object>(owner: O) {
  return <T extends IDisposable>(owned: T): T => {
    return own(owner, owned);
  };
}

/**
 * 注册一个与指定对象关联的清理回调函数。
 * 当 owner 被 dispose 时，此回调函数会被执行。
 * @param owner 所有者对象。
 * @param action 回调函数，在 owner 被销毁时调用。
 */
export function ownAction(owner: object, action: () => void): void {
  const disposable: IDisposable = {
    dispose: action
  };
  own(owner, disposable);
}

/**
 * 解除所有权关系。
 * @param owner 所有者对象。
 * @param owned 被拥有的对象。
 */
export function disown(owner: object, owned: IDisposable): void {
  const ownedSet = forwardMap.get(owner);
  if (ownedSet) {
    ownedSet.delete(owned);
    if (ownedSet.size === 0) {
      forwardMap.delete(owner);
    }
  }
  if (reverseMap.get(owned) === owner) {
    reverseMap.delete(owned);
  }
}

/**
 * 获取一个对象的所有者。
 * @param owned 被拥有的对象。
 * @returns 返回其所有者对象，如果不存在则返回 undefined。
 */
export function getOwner(owned: IDisposable): object | undefined {
  return reverseMap.get(owned);
}

/**
 * 获取一个对象所拥有的所有可销毁对象的列表。
 * @param owner 所有者对象。
 * @returns 返回一个包含所有被拥有对象的数组。这是一个安全的副本，修改它不会影响内部状态。
 */
export function getOwnedDisposables(owner: object): IDisposable[] {
  const ownedSet = forwardMap.get(owner);
  return ownedSet ? Array.from(ownedSet) : [];
}

/**
 * 销毁一个对象及其递归拥有的所有子对象。
 * 销毁顺序为：先销毁所有被拥有的对象，最后调用目标对象自身的 dispose 方法。
 * @param target 需要被销毁的目标对象。
 */
export function dispose(target: object): void {
  // 检查是否已经处理过，实现幂等性
  if (disposedSet.has(target)) return;

  // 添加到已处理对象集合，实现幂等性
  disposedSet.add(target);
  const ownedItems = getOwnedDisposables(target);
  forwardMap.delete(target);
  for (const item of ownedItems) {
    dispose(item);
  }

  // 从其父级中断开连接
  const owner = getOwner(target as IDisposable);
  if (owner) {
    disown(owner, target as IDisposable);
  }

  if (typeof (target as IDisposable).dispose === 'function') {
    (target as IDisposable).dispose();
  }
}
