import { describe, it, expect, vi } from 'vitest';
import { Signal } from './signal';

describe('Signal', () => {
  // A. 基础功能
  it('应该添加处理程序并向其发送数据', () => {
    const signal = new Signal<string>();
    const handler = vi.fn(); // 使用 vi.fn() 创建一个 mock 函数

    signal.add(handler);
    signal.emit('hello world');

    expect(handler).toHaveBeenCalledOnce();
    expect(handler).toHaveBeenCalledWith('hello world');
  });

  it('应该在发送时调用多个处理程序', () => {
    const signal = new Signal<number>();
    const handler1 = vi.fn();
    const handler2 = vi.fn();

    signal.add(handler1);
    signal.add(handler2);
    signal.emit(123);

    expect(handler1).toHaveBeenCalledOnce();
    expect(handler1).toHaveBeenCalledWith(123);
    expect(handler2).toHaveBeenCalledOnce();
    expect(handler2).toHaveBeenCalledWith(123);
  });

  // B. 一次性监听器
  it('应该正确处理 addOnce 的一次性监听器', () => {
    const signal = new Signal<boolean>();
    const onceHandler = vi.fn();

    signal.addOnce(onceHandler);

    // 第一次触发
    signal.emit(true);
    expect(onceHandler).toHaveBeenCalledOnce();
    expect(onceHandler).toHaveBeenCalledWith(true);

    // 第二次触发，不应该再被调用
    signal.emit(false);
    expect(onceHandler).toHaveBeenCalledOnce(); // 调用次数仍然是 1
  });

  it('应该在一次性监听器触发前允许处置它', () => {
    const signal = new Signal<void>();
    const onceHandler = vi.fn();

    const subscription = signal.addOnce(onceHandler);
    subscription.dispose(); // 在触发前就取消

    signal.emit();

    expect(onceHandler).not.toHaveBeenCalled();
  });

  // C. 移除功能
  it('应该通过返回的可处置对象移除处理程序', () => {
    const signal = new Signal<string>();
    const handler = vi.fn();

    const subscription = signal.add(handler);
    signal.emit('first call');
    expect(handler).toHaveBeenCalledTimes(1);

    subscription.dispose(); // 解除订阅
    signal.emit('second call');

    expect(handler).toHaveBeenCalledTimes(1); // 确认调用次数没有增加
  });

  it('应该通过 remove() 移除特定处理程序', () => {
    const signal = new Signal<{ id: number }>();
    const handler = vi.fn();

    signal.add(handler);
    signal.emit({ id: 1 });
    expect(handler).toHaveBeenCalledTimes(1);

    signal.remove(handler);
    signal.emit({ id: 2 });

    expect(handler).toHaveBeenCalledTimes(1); // 确认调用次数没有增加
  });

  it('应该使用 removeAll() 移除所有处理程序', () => {
    const signal = new Signal<void>();
    const handler1 = vi.fn();
    const handler2 = vi.fn();

    signal.add(handler1);
    signal.add(handler2);

    signal.removeAll();
    signal.emit();

    expect(handler1).not.toHaveBeenCalled();
    expect(handler2).not.toHaveBeenCalled();
  });

  it('应该使用实例 dispose() 方法处置所有处理程序', () => {
    const signal = new Signal<void>();
    const handler1 = vi.fn();
    const handler2 = vi.fn();

    signal.add(handler1);
    signal.add(handler2);

    signal.dispose(); // dispose 是 removeAll 的别名
    signal.emit();

    expect(handler1).not.toHaveBeenCalled();
    expect(handler2).not.toHaveBeenCalled();
  });

  // D. 边缘情况
  it('在没有处理程序时发送不应抛出错误', () => {
    const signal = new Signal<string>();

    // expect().not.toThrow() 用于断言一个函数执行时不会抛出错误
    expect(() => signal.emit('test')).not.toThrow();
  });

  it('应该正确处理 void 负载', () => {
    const signal = new Signal<void>();
    const handler = vi.fn();

    signal.add(handler);
    signal.emit();

    expect(handler).toHaveBeenCalledOnce();
    // 当 emit() 不带参数时，监听器接收到 undefined
    expect(handler).toHaveBeenCalledWith(undefined);
  });

  it('移除不存在的处理程序时不应抛出错误', () => {
    const signal = new Signal();
    const handler = () => {};

    expect(() => signal.remove(handler)).not.toThrow();
  });
});
