import mitt from 'mitt';
import type { Emitter, Handler } from 'mitt';
import { deferred } from '../utils';

// 定义一个更通用的订阅管理对象接口，方便复用
export interface IDisposable {
  dispose: () => void;
}

type ConstructorType<T> = new (...args: any[]) => T;
type SignalEvents<T> = {
  signal: T;
};

/**
 * 信号类，用于创建和监听事件。
 */
export class Signal<T = void> {
  private _emitter: Emitter<SignalEvents<T>>;

  constructor(typeArg?: ConstructorType<T>) {
    this._emitter = mitt<SignalEvents<T>>();
  }

  /**
   * 触发信号，通知所有监听器。
   * @param data 要传递给监听器的数据。
   */
  emit(data: T): void {
    this._emitter.emit('signal', data);
  }

  emitNextTick(data: T) {
    requestAnimationFrame(() => {
      this.emit(data);
    });
  }

  /**
   * 添加一个持久的监听器。
   * 每次信号触发时，该监听器都会被调用。
   * @param handler 监听到信号时要执行的回调函数。
   * @returns 一个包含 `dispose` 方法的对象，用于移除此监听器。
   */
  add(handler: Handler<T>): IDisposable {
    this._emitter.on('signal', handler);
    return {
      dispose: () => this.remove(handler)
    };
  }

  /**
   * 添加一个一次性的监听器。
   * 该监听器在信号下一次触发后会自动被移除。
   * @param handler 监听到信号时要执行的回调函数。
   * @returns 一个包含 `dispose` 方法的对象，用于在信号触发前手动移除此监听器。
   */
  addOnce(handler: Handler<T>): IDisposable {
    const wrapper: Handler<T> = (data) => {
      // 先移除自身，再执行原始的回调
      this.remove(wrapper);
      handler(data);
    };

    this._emitter.on('signal', wrapper);

    return {
      // 允许在触发前就取消这个一次性监听
      dispose: () => this.remove(wrapper)
    };
  }

  /**
   * 移除一个指定的监听器。
   * @param handler 需要被移除的回调函数。
   */
  remove(handler: Handler<T>): void {
    this._emitter.off('signal', handler);
  }

  /**
   * 移除所有监听器。
   */
  removeAll(): void {
    this._emitter.off('signal');
  }

  /**
   * 将 Signal 转换为 Promise，在下一次触发时 resolve。
   * @returns 一个 Promise，在信号下一次触发时 resolve。
   */
  toPromise(): Promise<T> {
    return new Promise<T>((resolve) => {
      this.addOnce(resolve);
    });
  }

  /**
   * 清理所有资源，使 Signal 失效。
   */
  dispose(): void {
    this.removeAll();
  }
}
