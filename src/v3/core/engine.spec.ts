import { describe, it, expect, beforeEach, vi, beforeAll, afterAll, afterEach } from 'vitest';
import { Engine } from './engine';
import { Service } from './service';
import { Scene } from 'three';
import { Entity } from './entity';
import { SceneContext } from './sceneContext';
import { createTestLifecycleEngine } from '../utils/tests/engineTestUtils';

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

  it('上下文，应该能够将引擎注入到场景上下文中', () => {
    const scene = new Scene();
    engine.addToScene(scene);

    let entity = new Entity();
    scene.add(entity);

    let engineContext = SceneContext.get(entity, 'engine');
    expect(engineContext).toBe(engine);
  });
});
