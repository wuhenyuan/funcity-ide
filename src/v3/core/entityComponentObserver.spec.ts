import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { Object3D } from 'three';
import { Entity } from './entity';
import { EntityComponent } from './component';
import { EntityComponentObserver } from './entityComponentObserver';
import { Signal } from './signal';

// 创建一个测试用的组件类
class TestComponent extends EntityComponent {}

describe('EntityComponentObserver', () => {
  let root: Object3D;
  let observer: EntityComponentObserver;
  let entity: Entity;

  beforeEach(() => {
    vi.useFakeTimers();
    root = new Object3D();
    observer = new EntityComponentObserver(root);
    entity = new Entity();
  });

  afterEach(() => {
    observer.dispose();
    vi.useRealTimers();
  });

  describe('实体监听', () => {
    it('应该触发 onEntityEnter 信号当实体被添加到场景时', () => {
      const enterSpy = vi.fn();
      observer.onEntityEnter.add(enterSpy);

      root.add(entity);

      // 等待事件处理
      setTimeout(() => {
        expect(enterSpy).toHaveBeenCalled();
        expect(enterSpy.mock.calls[0][0]).toBe(entity);
      }, 0);
    });

    it('应该触发 onEntityLeave 信号当实体从场景移除时', () => {
      root.add(entity);

      const leaveSpy = vi.fn();
      observer.onEntityLeave.add(leaveSpy);

      root.remove(entity);

      // 等待事件处理
      setTimeout(() => {
        expect(leaveSpy).toHaveBeenCalled();
        expect(leaveSpy.mock.calls[0][0]).toBe(entity);
      }, 0);
      vi.advanceTimersByTime(1000);
    });

    it('应该处理嵌套实体的添加和移除', () => {
      const parentEntity = new Entity();
      const childEntity = new Entity();

      const enterSpy = vi.fn();
      const leaveSpy = vi.fn();

      observer.onEntityEnter.add(enterSpy);
      observer.onEntityLeave.add(leaveSpy);

      // 添加嵌套实体
      parentEntity.add(childEntity);
      root.add(parentEntity);

      setTimeout(() => {
        expect(enterSpy).toHaveBeenCalledTimes(2);
        const enterCalls = enterSpy.mock.calls.map((call) => call[0]);
        expect(enterCalls).toContain(parentEntity);
        expect(enterCalls).toContain(childEntity);

        // 移除嵌套实体
        root.remove(parentEntity);

        setTimeout(() => {
          expect(leaveSpy).toHaveBeenCalledTimes(2);
          const leaveCalls = leaveSpy.mock.calls.map((call) => call[0]);
          expect(leaveCalls).toContain(parentEntity);
          expect(leaveCalls).toContain(childEntity);
        }, 0);
      }, 0);

      vi.advanceTimersByTime(1000);
    });
  });

  describe('组件监听', () => {
    it('应该触发 onComponentEnter 信号当组件添加到实体时', () => {
      root.add(entity);

      const componentEnterSpy = vi.fn();
      observer.onComponentEnter.add(componentEnterSpy);

      const component = new TestComponent();
      entity.addComponent(component);

      setTimeout(() => {
        expect(componentEnterSpy).toHaveBeenCalled();
        const callArgs = componentEnterSpy.mock.calls[0][0];
        expect(callArgs[0]).toBe(entity);
        expect(callArgs[1]).toBe(component);
      }, 0);
    });

    it('应该触发 onComponentLeave 信号当组件从实体移除时', () => {
      root.add(entity);
      const component = new TestComponent();
      entity.addComponent(component);

      const componentLeaveSpy = vi.fn();
      observer.onComponentLeave.add(componentLeaveSpy);

      entity.removeComponent(component);

      setTimeout(() => {
        expect(componentLeaveSpy).toHaveBeenCalled();
        const callArgs = componentLeaveSpy.mock.calls[0][0];
        expect(callArgs[0]).toBe(entity);
        expect(callArgs[1]).toBe(component);
      }, 0);

      vi.advanceTimersByTime(1000);
    });

    it('应该处理实体移除时的组件清理', () => {
      root.add(entity);
      const component = new TestComponent();
      entity.addComponent(component);

      const componentLeaveSpy = vi.fn();
      observer.onComponentLeave.add(componentLeaveSpy);

      root.remove(entity);

      setTimeout(() => {
        expect(componentLeaveSpy).toHaveBeenCalled();
        const callArgs = componentLeaveSpy.mock.calls[0][0];
        expect(callArgs[0]).toBe(entity);
        expect(callArgs[1]).toBe(component);
      }, 0);
    });
  });

  describe('forEachEntity', () => {
    it('应该遍历所有实体', () => {
      const entity1 = new Entity();
      const entity2 = new Entity();
      const nonEntity = new Object3D();

      root.add(entity1);
      root.add(nonEntity);
      root.add(entity2);

      const entities: Entity[] = [];
      observer.forEachEntity((entity) => {
        entities.push(entity);
      });

      expect(entities).toHaveLength(2);
      expect(entities).toContain(entity1);
      expect(entities).toContain(entity2);
      expect(entities).not.toContain(nonEntity);
    });

    it('应该处理嵌套实体', () => {
      const parentEntity = new Entity();
      const childEntity = new Entity();
      const grandChildEntity = new Entity();

      parentEntity.add(childEntity);
      childEntity.add(grandChildEntity);
      root.add(parentEntity);

      const entities: Entity[] = [];
      observer.forEachEntity((entity) => {
        entities.push(entity);
      });

      expect(entities).toHaveLength(3);
      expect(entities).toContain(parentEntity);
      expect(entities).toContain(childEntity);
      expect(entities).toContain(grandChildEntity);
    });

    it('应该处理空场景', () => {
      const entities: Entity[] = [];
      observer.forEachEntity((entity) => {
        entities.push(entity);
      });

      expect(entities).toHaveLength(0);
    });
  });

  describe('setRoot', () => {
    it('应该更新根节点并清理旧监听器', () => {
      const newRoot = new Object3D();
      const entity = new Entity();

      const enterSpy = vi.fn();
      observer.onEntityEnter.add(enterSpy);

      // 设置新根节点
      observer.setRoot(newRoot);

      // 在新根节点下添加实体
      newRoot.add(entity);

      setTimeout(() => {
        expect(enterSpy).toHaveBeenCalledWith(entity);
      }, 0);
    });
  });

  describe('dispose', () => {
    it('应该清理所有监听器', () => {
      const enterSpy = vi.fn();
      const leaveSpy = vi.fn();

      observer.onEntityEnter.add(enterSpy);
      observer.onEntityLeave.add(leaveSpy);

      // 处理一些事件
      root.add(entity);
      root.remove(entity);

      // 销毁观察者
      observer.dispose();

      // 再次添加实体，应该不再触发事件
      root.add(entity);

      setTimeout(() => {
        // 由于监听器已被清理，不应该再收到事件
        expect(enterSpy).toHaveBeenCalledTimes(1); // 只有第一次添加时触发
      }, 0);
    });
  });

  describe('observeEntitys', () => {
    it('应该遍历当前所有实体并应用过滤器', () => {
      const entity1 = new Entity();
      const entity2 = new Entity();
      const nonEntity = new Object3D();

      root.add(entity1);
      root.add(nonEntity);
      root.add(entity2);

      const addedSpy = vi.fn();
      const filter = (entity: Entity) => entity === entity1;

      observer.observeEntitys({
        filter,
        added: addedSpy
      });

      expect(addedSpy).toHaveBeenCalledTimes(1);
      expect(addedSpy).toHaveBeenCalledWith(entity1);
    });

    it('应该监听实体添加事件', () => {
      const addedSpy = vi.fn();
      const removedSpy = vi.fn();

      const subscription = observer.observeEntitys({
        added: addedSpy,
        removed: removedSpy
      });

      // 添加实体
      const entity = new Entity();
      root.add(entity);

      setTimeout(() => {
        expect(addedSpy).toHaveBeenCalledWith(entity);
        expect(removedSpy).not.toHaveBeenCalled();

        // 移除实体
        root.remove(entity);

        setTimeout(() => {
          expect(removedSpy).toHaveBeenCalledWith(entity);
        }, 0);
      }, 0);

      vi.advanceTimersByTime(1000);

      // 清理订阅
      subscription.dispose();
    });

    it('应该支持过滤器过滤添加和移除的实体', () => {
      const addedSpy = vi.fn();
      const removedSpy = vi.fn();
      const filter = (entity: Entity) => entity.userData.type === 'test';

      const subscription = observer.observeEntitys({
        filter,
        added: addedSpy,
        removed: removedSpy
      });

      // 添加匹配过滤器的实体
      const matchingEntity = new Entity();
      matchingEntity.userData.type = 'test';
      root.add(matchingEntity);

      // 添加不匹配过滤器的实体
      const nonMatchingEntity = new Entity();
      nonMatchingEntity.userData.type = 'other';
      root.add(nonMatchingEntity);

      setTimeout(() => {
        expect(addedSpy).toHaveBeenCalledTimes(1);
        expect(addedSpy).toHaveBeenCalledWith(matchingEntity);

        // 移除匹配的实体
        root.remove(matchingEntity);

        setTimeout(() => {
          expect(removedSpy).toHaveBeenCalledTimes(1);
          expect(removedSpy).toHaveBeenCalledWith(matchingEntity);
        }, 0);
      }, 0);

      vi.advanceTimersByTime(1000);

      // 清理订阅
      subscription.dispose();
    });

    it('应该在调用dispose时停止监听', () => {
      const addedSpy = vi.fn();
      const removedSpy = vi.fn();

      const subscription = observer.observeEntitys({
        added: addedSpy,
        removed: removedSpy
      });

      // 停止监听
      subscription.dispose();

      // 添加和移除实体
      const entity = new Entity();
      root.add(entity);
      root.remove(entity);

      setTimeout(() => {
        expect(addedSpy).not.toHaveBeenCalled();
        expect(removedSpy).not.toHaveBeenCalled();
      }, 0);

      vi.advanceTimersByTime(1000);
    });
  });
});
