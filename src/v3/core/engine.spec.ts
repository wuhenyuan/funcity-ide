import { Scene } from 'three';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { EntityComponent } from './component';
import { Engine } from './engine';
import { Entity } from './entity';
import { SceneContext } from './sceneContext';
import { Service } from './service';
import { setTickGroup } from './ticker';

// 创建一个测试服务类
class TestService extends Service {
  name: string;

  constructor(name: string) {
    super();
    this.name = name;
  }
  onStart() {
    console.log('服务已启动');
  }
  onTick() {
    console.log('服务正在运行');
  }
  dispose() {
    console.log('服务已销毁');
  }
}

describe('服务管理测试', () => {
  let engine: Engine;

  beforeEach(() => {
    vi.useFakeTimers();
    engine = new Engine();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('应该能够注册服务', () => {
    const service = new TestService('testService');
    engine.registerService('testService', service);

    // 验证服务已注册
    const retrievedService = engine.getService('testService');
    expect(retrievedService).toBe(service);
  });

  it('应该能够获取已注册的服务', () => {
    const service = new TestService('testService');
    console.log(engine.getService('testService'));
    engine.registerService('testService', service);

    const retrievedService = engine.getService('testService') as TestService;
    expect(retrievedService).toBe(service);
    expect(retrievedService.name).toBe('testService');
  });

  it('获取不存在的服务应该返回空, 并抛出警告', () => {
    const warnSpy = vi.spyOn(console, 'warn');

    expect(engine.getService('nonExistentService')).toBeUndefined();
    expect(warnSpy).toHaveBeenCalled();
  });

  it('重复注册同名服务应该抛出错误', () => {
    const service1 = new TestService('testService');
    const service2 = new TestService('testService');

    engine.registerService('testService', service1);

    expect(() => {
      engine.registerService('testService', service2);
    }).toThrow('Service <<testService>> already exists');
  });

  it('引擎已经启动的时候, 新注册服务应该也被调用onStart方法', () => {
    vi.useFakeTimers();
    engine.start(false);

    vi.advanceTimersByTime(32);
    engine.tick();
    vi.advanceTimersByTime(32);

    const service = new TestService('testService');
    const onStartSpy = vi.spyOn(service, 'onStart');
    engine.registerService('testService', service);

    vi.advanceTimersByTime(32);
    engine.tick();

    expect(onStartSpy).toHaveBeenCalled();
  });

  it('应该能够使用tickGroup选项注册服务', () => {
    const service = new TestService('testService');
    engine.registerService('testService', service, { tickGroup: 5 });

    // 验证服务已注册
    const retrievedService = engine.getService('testService');
    expect(retrievedService).toBe(service);

    // 验证tickGroup已设置
    expect(engine.ticker['_tickGroups'].has(5)).toBe(true);
    expect(engine.ticker['_tickGroups'].get(5)?.has(service)).toBe(true);
  });

  it('上下文，应该能够将引擎注入到场景上下文中', () => {
    const scene = new Scene();
    engine._setRoot(scene);

    let entity = new Entity();
    scene.add(entity);

    let engineContext = SceneContext.get(entity, 'engine');
    expect(engineContext).toBe(engine);
  });
});

describe('Tickable 收集策略测试', () => {
  let engine: Engine;
  let testEntity: Entity;
  let testComponent: any;

  beforeEach(() => {
    vi.useFakeTimers();
    engine = new Engine();
    testEntity = new Entity();
    engine.root.add(testEntity);
    // 触发 enter 事件
    testEntity.dispatchEvent({ type: 'added' });
  });

  afterEach(() => {
    vi.useRealTimers();
    engine.dispose();
  });

  it('应该在实体进入树时收集初始 tickable 组件', () => {
    // 创建一个 Tickable 组件
    class TickableComponent extends EntityComponent {
      onTick() {}
    }
    testComponent = new TickableComponent();
    testEntity.addComponent(testComponent);

    expect(engine.ticker['_tickGroups'].get(0)?.has(testComponent)).toBe(true);
  });

  it('应该在实体进入树后动态添加 tickable 组件时收集它', () => {
    // 先添加实体到树
    expect(engine.ticker['_tickGroups'].size).toBe(0);

    // 然后添加 Tickable 组件
    class TickableComponent extends EntityComponent {
      onTick() {}
    }
    testComponent = new TickableComponent();
    testEntity.addComponent(testComponent);

    expect(engine.ticker['_tickGroups'].get(0)?.has(testComponent)).toBe(true);
  });

  it('应该在移除 tickable 组件时从 tickables 中移除它', () => {
    class TickableComponent extends EntityComponent {
      onTick() {}
    }
    testComponent = new TickableComponent();
    testEntity.addComponent(testComponent);

    expect(engine.ticker['_tickGroups'].get(0)?.has(testComponent)).toBe(true);

    testEntity.removeComponent(testComponent);

    // 组件被移除后，对应的tick组可能不存在了，所以has方法应该返回false或undefined
    const group = engine.ticker['_tickGroups'].get(0);
    expect(group ? group.has(testComponent) : false).toBe(false);
  });

  it('应该在实体离开树时正确清理 tickables 和信号订阅', () => {
    class TickableComponent extends EntityComponent {
      onTick() {}
    }
    testComponent = new TickableComponent();
    testEntity.addComponent(testComponent);

    expect(engine.ticker['_tickGroups'].get(0)?.has(testComponent)).toBe(true);

    // 移除实体从树
    // testEntity.dispatchEvent({ type: 'removed' });
    engine.root.remove(testEntity);

    // 实体被移除后，对应的tick组可能不存在了，所以has方法应该返回false或undefined
    const group = engine.ticker['_tickGroups'].get(0);
    expect(group ? group.has(testComponent) : false).toBe(false);
  });
});

describe('Tick分组功能测试', () => {
  let engine: Engine;
  let testEntity: Entity;

  beforeEach(() => {
    vi.useFakeTimers();
    engine = new Engine();
    testEntity = new Entity();
    engine.root.add(testEntity);
    testEntity.dispatchEvent({ type: 'added' });
  });

  afterEach(() => {
    vi.useRealTimers();
    engine.dispose();
  });

  it('应该能够设置和获取tick分组', () => {
    class TickableComponent extends EntityComponent {
      onTick() {}
    }
    const component = new TickableComponent();

    // 设置tick分组
    setTickGroup(component, 3);
    testEntity.addComponent(component);

    // 验证分组设置正确
    expect(engine.ticker['_tickGroups'].has(3)).toBe(true);
    expect(engine.ticker['_tickGroups'].get(3)?.has(component)).toBe(true);
  });

  it('应该按照分组顺序执行tick', () => {
    const tickOrder: number[] = [];

    class TickableComponent extends EntityComponent {
      constructor(private groupId: number) {
        super();
      }
      onTick() {
        tickOrder.push(this.groupId);
      }
    }

    const component1 = new TickableComponent(1);
    const component2 = new TickableComponent(2);
    const component3 = new TickableComponent(3);

    setTickGroup(component1, 3); // 最后执行
    setTickGroup(component2, 1); // 最先执行
    setTickGroup(component3, 2); // 中间执行

    testEntity.addComponent(component1);
    testEntity.addComponent(component2);
    testEntity.addComponent(component3);

    // 执行一次tick
    engine.tick(16);

    // 验证执行顺序：1, 2, 3 (按group升序)
    expect(tickOrder).toEqual([2, 3, 1]);
  });

  it('服务注册时应该支持tickGroup选项', () => {
    class TestTickableService extends Service {
      onTick() {}
    }

    const service1 = new TestTickableService();
    const service2 = new TestTickableService();

    engine.registerService('service1', service1, { tickGroup: 1 });
    engine.registerService('service2', service2, { tickGroup: 2 });

    expect(engine.ticker['_tickGroups'].has(1)).toBe(true);
    expect(engine.ticker['_tickGroups'].has(2)).toBe(true);
    expect(engine.ticker['_tickGroups'].get(1)?.has(service1)).toBe(true);
    expect(engine.ticker['_tickGroups'].get(2)?.has(service2)).toBe(true);
  });

  it('tick过程中修改分组应该在下帧生效', () => {
    let tickCount = 0;
    let currentGroup = 0;

    class DynamicGroupComponent extends EntityComponent {
      onTick() {
        tickCount++;
        // 第一次tick后修改分组
        if (tickCount === 1) {
          setTickGroup(this, 5);
        }
        // 记录当前tick时的分组
        currentGroup = engine.ticker['_tickGroups'].keys().next().value;
      }
    }

    const component = new DynamicGroupComponent();
    testEntity.addComponent(component);

    // 第一次tick，分组修改为5
    engine.tick(16);
    expect(tickCount).toBe(1);

    // 验证第一次tick时的分组（应该是默认的0）
    expect(currentGroup).toBe(0);

    // 第二次tick，分组变更生效，组件被标记为脏对象
    engine.tick(16);
    expect(tickCount).toBe(2);

    // 第三次tick，脏对象被处理，分组真正变更
    engine.tick(16);
    expect(tickCount).toBe(3);

    // 验证组件最终在新的分组中
    expect(engine.ticker['_tickGroups'].has(5)).toBe(true);
    expect(engine.ticker['_tickGroups'].get(5)?.has(component)).toBe(true);
  });
});
