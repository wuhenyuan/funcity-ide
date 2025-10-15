import 'reflect-metadata';
import { Scene } from 'three';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createTestLifecycleEngine } from '../utils/tests/engineTestUtils';
import { EntityComponent } from './component';
import { Engine } from './engine';
import { Entity } from './entity';

// 创建一个基础的测试组件
class TestComponent extends EntityComponent {
  value: string;
  initialized: boolean;

  constructor() {
    super();
    this.value = 'test';
    this.initialized = false;
  }

  onStart() {
    this.initialized = true;
  }

  onTick(deltaTime) {
    this.value = `updated-${deltaTime}`;
  }

  onDispose() {
    this.initialized = false;
    this.value = 'disposed';
  }
}

// 创建另一个测试组件用于测试组件间交互
class AnotherComponent extends EntityComponent {
  counter: number;
  constructor() {
    super();
    this.counter = 0;
  }

  onTick(deltaTime) {
    this.counter += deltaTime;
  }
}

describe('组件系统测试', () => {
  let engine: Engine;
  let scene: Scene;
  let entity: Entity;
  let testComponent: TestComponent;
  let anotherComponent: AnotherComponent;

  beforeEach(() => {
    vi.useFakeTimers();
    engine = createTestLifecycleEngine();
    scene = new Scene();
    engine.setRoot(scene);
    entity = new Entity();
    testComponent = new TestComponent();
    anotherComponent = new AnotherComponent();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('基础功能测试', () => {
    it('应该能够创建组件实例', () => {
      expect(testComponent).toBeInstanceOf(EntityComponent);
      expect(testComponent.entity).toBeUndefined();
      expect(testComponent.value).toBe('test');
    });

    it('应该能够将组件添加到实体', () => {
      entity.addComponent(testComponent);

      expect(testComponent.entity).toBe(entity);
      expect(entity.getComponents()).toContain(testComponent);
    });

    it('不应该允许将已有关联实体的组件添加到其他实体', () => {
      entity.addComponent(testComponent);

      const anotherEntity = new Entity();
      expect(() => anotherEntity.addComponent(testComponent)).toThrow(
        'Component already has an entity'
      );
    });
  });

  describe('组件查询测试', () => {
    beforeEach(() => {
      entity.addComponent(testComponent, anotherComponent);
    });

    it('应该能够通过类名获取组件', () => {
      const foundComponent = entity.getComponentByClass(TestComponent);
      expect(foundComponent).toBe(testComponent);
    });

    it('应该能够通过类名获取另一个组件', () => {
      const foundComponent = entity.getComponentByClass(AnotherComponent);
      expect(foundComponent).toBe(anotherComponent);
    });

    it('获取不存在的组件应该返回undefined', () => {
      class NonExistentComponent extends EntityComponent {}
      const foundComponent = entity.getComponentByClass(NonExistentComponent);
      expect(foundComponent).toBeUndefined();
    });

    it('应该能够获取所有组件', () => {
      const components = entity.getComponents();
      expect(components).toHaveLength(2);
      expect(components).toContain(testComponent);
      expect(components).toContain(anotherComponent);
    });

    it('components属性应该返回按类名组织的对象', () => {
      const components = entity.components;
      expect(components.TestComponent).toBe(testComponent);
      expect(components.AnotherComponent).toBe(anotherComponent);
    });
  });

  describe('组件间交互测试', () => {
    beforeEach(() => {
      entity.addComponent(testComponent, anotherComponent);
    });

    it('组件应该能够通过entity访问其他组件', () => {
      // 在TestComponent中通过entity获取AnotherComponent
      const foundComponent = testComponent.entity?.getComponentByClass(AnotherComponent);
      expect(foundComponent).toBe(anotherComponent);
    });

    it('getComponent方法应该返回正确的组件实例', () => {
      const foundComponent = testComponent.entity?.getComponentByClass(AnotherComponent);
      expect(foundComponent).toBe(anotherComponent);
      expect(foundComponent!.counter).toBe(0);
    });

    it('组件更新应该正确工作', () => {
      const deltaTime = 0.1;
      anotherComponent.onTick?.(deltaTime);

      expect(anotherComponent.counter).toBe(deltaTime);

      // 再次更新
      anotherComponent.onTick?.(deltaTime);
      expect(anotherComponent.counter).toBe(deltaTime * 2);
    });
  });

  describe('组件移除测试', () => {
    beforeEach(() => {
      entity.addComponent(testComponent);
    });

    it('removeComponent方法应该调用组件的dispose方法', () => {
      const disposeSpy = vi.spyOn(testComponent, 'onDispose');
      entity.removeComponent(testComponent);

      expect(disposeSpy).toHaveBeenCalled();
    });

    it('移除组件后应该不再存在于实体中', () => {
      entity.removeComponent(testComponent);

      expect(entity.getComponents()).not.toContain(testComponent);
      expect(testComponent.entity).toBeNull();
    });
  });

  describe('错误处理测试', () => {
    it('应该处理没有类名的组件', () => {
      const anonymousComponent = new (class extends EntityComponent {})();
      entity.addComponent(anonymousComponent);

      // components属性应该为匿名组件创建合适的键名
      const components = entity.components;
      expect(Object.keys(components)).toContain('noNameComponent_0');
    });
  });

  describe('生命周期', () => {
    it('生命周期应该被正确调用', async () => {
      let onStartSpy = vi.spyOn(testComponent, 'onStart');
      let onTickSpy = vi.spyOn(testComponent, 'onTick');
      let onDisposeSpy = vi.spyOn(testComponent, 'onDispose');

      entity.addComponent(testComponent, anotherComponent);
      scene.add(entity);

      await engine.start(false);

      vi.advanceTimersByTime(32);
      engine.tick();
      vi.advanceTimersByTime(32);
      engine.dispose();

      expect(onStartSpy).toHaveBeenCalledOnce();
      expect(onTickSpy).toBeCalled();
      expect(onDisposeSpy).toHaveBeenCalledOnce();
    });
  });
});
