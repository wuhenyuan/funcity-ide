import { IDisposable } from 'monaco-editor';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { own, getOwner, getOwnedDisposables, disown, dispose } from './disposable';

// 辅助函数，创建一个带有名和模拟 dispose 方法的 mock 对象
const createMock = (name: string): IDisposable & { name: string } => ({
  name,
  dispose: vi.fn()
});

describe('Dispose Api', () => {
  let a: IDisposable & { name: string };
  let b: IDisposable & { name: string };
  let c: IDisposable & { name: string };

  beforeEach(() => {
    // 在每个测试用例开始前，创建新的 mock 对象
    a = createMock('a');
    b = createMock('b');
    c = createMock('c');
  });

  describe('own、getOwner 和 getOwnedDisposables', () => {
    it('应该建立基本的拥有关系', () => {
      own(a, b);
      expect(getOwner(b)).toBe(a);
      expect(getOwnedDisposables(a)).toEqual([b]);
    });

    it('应该允许一个拥有者拥有多个被拥有对象', () => {
      own(a, b);
      own(a, c);
      expect(getOwner(b)).toBe(a);
      expect(getOwner(c)).toBe(a);
      expect(getOwnedDisposables(a)).toEqual(expect.arrayContaining([b, c]));
      expect(getOwnedDisposables(a).length).toBe(2);
    });

    it('应该转移拥有关系如果对象被再次拥有', () => {
      own(a, c); // c is owned by a
      expect(getOwner(c)).toBe(a);

      own(b, c); // Now, b owns c
      expect(getOwner(c)).toBe(b);
      expect(getOwnedDisposables(a)).not.toContain(c);
      expect(getOwnedDisposables(b)).toContain(c);
    });

    it('对于不存在的拥有关系应该返回 undefined 或空数组', () => {
      expect(getOwner(c)).toBeUndefined();
      expect(getOwnedDisposables(a)).toEqual([]);
    });
  });

  describe('disown', () => {
    it('应该移除拥有关系', () => {
      own(a, b);
      expect(getOwner(b)).toBe(a);

      disown(a, b);
      expect(getOwner(b)).toBeUndefined();
      expect(getOwnedDisposables(a)).toEqual([]);
    });

    it('当解除不存在的拥有关系时不应该抛出错误', () => {
      expect(() => disown(a, b)).not.toThrow();
    });
  });

  describe('dispose', () => {
    it('应该在目标对象上调用 dispose 方法', () => {
      dispose(a);
      expect(a.dispose).toHaveBeenCalledTimes(1);
    });

    it('应该级联 dispose 到被拥有的对象', () => {
      own(a, b);
      dispose(a);
      expect(a.dispose).toHaveBeenCalledTimes(1);
      expect(b.dispose).toHaveBeenCalledTimes(1);
    });

    it('应该处理深度级联处置', () => {
      own(a, b);
      own(b, c);
      dispose(a);
      expect(a.dispose).toHaveBeenCalledTimes(1);
      expect(b.dispose).toHaveBeenCalledTimes(1);
      expect(c.dispose).toHaveBeenCalledTimes(1);
    });

    it('处置后应该清除所有拥有关系', () => {
      own(a, b);
      dispose(a);
      expect(getOwner(b)).toBeUndefined();
      expect(getOwnedDisposables(a)).toEqual([]);
    });

    it('应该是幂等的（可以安全地多次调用）', () => {
      dispose(a);
      dispose(a);
      expect(a.dispose).toHaveBeenCalledTimes(1);
    });

    it('即使拥有者不是 IDisposable 也应该处置子对象', () => {
      const plainOwner = { name: 'plain' };
      own(plainOwner, b);
      dispose(plainOwner);
      expect(b.dispose).toHaveBeenCalledTimes(1);
    });

    it('应该处理循环依赖而不产生无限循环', () => {
      own(a, b);
      own(b, a);

      // The test passes if it completes without a stack overflow
      expect(() => dispose(a)).not.toThrow();

      // And both should be disposed
      expect(a.dispose).toHaveBeenCalledTimes(1);
      expect(b.dispose).toHaveBeenCalledTimes(1);

      // Relationships should be gone
      expect(getOwner(a)).toBeUndefined();
      expect(getOwner(b)).toBeUndefined();
    });
  });
});
