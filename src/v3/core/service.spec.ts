import { beforeEach, describe, it, vi, expect, afterAll, afterEach } from 'vitest';
import { Engine } from './engine';
import { Service } from './service';
import 'reflect-metadata';
import { createTestLifecycleEngine } from '../utils/tests/engineTestUtils';

class TestService extends Service {
  totalTime = 0;

  onStart(engine: Engine) {}
  onTick(deltaTime: number, engine: Engine) {
    this.totalTime += deltaTime;
  }
  onDispose(engine: Engine) {}
}

describe('服务测试', () => {
  let engine: Engine;
  let service: TestService;

  beforeEach(() => {
    vi.useFakeTimers();
    engine = createTestLifecycleEngine();
    service = new TestService();

    engine.registerService('test', service);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('服务生命周期', () => {
    it('应该在引擎开始时调用 onStart', () => {
      service = new TestService();
      engine.registerService('test2', service);
      const onStartSpy = vi.spyOn(service, 'onStart');

      engine.start(false);

      vi.advanceTimersByTime(100);
      expect(onStartSpy).toHaveBeenCalled();
    });

    it('onTick应该被调用', () => {
      engine.start(false)
      let time = 0;
      service.onTick = (deltaTime) => {
        time += deltaTime;
      };

      const onTickSpy = vi.spyOn(service, 'onTick');

      vi.advanceTimersByTime(500);

      expect(engine.currentTime - 500).toBeLessThan(16); // 总体调用时间
      expect(onTickSpy).toHaveBeenCalled(); // 保证 onTick 被调用
      expect(onTickSpy.mock.calls.length).toBeGreaterThan(500 / 16 - 1); // 保证 onTick 调用次数
    });

    it('引擎销毁的时候, 服务应该被销毁', () => {
      const onDisposeSpy = vi.spyOn(service, 'onDispose');

      engine.dispose();

      expect(onDisposeSpy).toHaveBeenCalledWith(engine);
      expect(engine.getService('test')).toBeUndefined();
    });

    it('生命周期未定义的时候不应该报错', () => {
      class MinimalService extends Service {}

      const minimalService = new MinimalService();
      engine.registerService('minimal', minimalService);

      // 没定义生命周期方法应该获取到 undefined
      expect(minimalService.onStart).toBeUndefined();
      expect(minimalService.onTick).toBeUndefined();
      expect(minimalService.onDispose).toBeUndefined();

      expect(() => {
        vi.advanceTimersByTime(2000);
        engine.dispose();
      }).not.throw();
    });
  });
});
