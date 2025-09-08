import { Engine } from '@/v3/core/engine';
import { Service } from '@/v3/core/service';
import { afterAll, vi } from 'vitest';

// 定义一个选项接口，让函数更具灵活性
export interface TestEngineSetupOptions {
  tickInterval?: number;
  disposeTimeout?: number;
}
export function createTestLifecycleEngine<T extends Service>(options: TestEngineSetupOptions = {}) {
  const { tickInterval = 16, disposeTimeout = 1000 } = options;

  // 创建实例
  const engine = new Engine();

  setInterval(() => {
    engine.tick();
  }, tickInterval);

  return engine;
}

export function mockEngineTick(engine, count = 1, deltaTime = 16) {
  for (let i = 0; i < count; i++) {
    vi.advanceTimersByTime(deltaTime);
    engine.tick(deltaTime);
  }
}
