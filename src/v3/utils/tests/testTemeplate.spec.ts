import { Service } from '@/v3/core/service';
import { mockEngineTick } from '@/v3/utils/tests/engineTestUtils';
import { Engine } from '@v3/core/engine';
import { Scene } from 'three';
import { afterAll, beforeAll, describe, it, vi } from 'vitest';

describe('测试模版', () => {
  let scene: Scene;
  let engine: Engine;

  beforeAll(() => {
    // 设置虚拟定时器
    vi.useFakeTimers();
    scene = new Scene();
    engine = new Engine();
    engine.addToScene(scene);

    engine.start();
    // engine.tick();
    // engine.dispose();
  });

  afterAll(() => {
    vi.useRealTimers();
  });

  it('测试模版', () => {
    let service = new (class extends Service {
      onTick(deltaTime: number, engine: Engine) {
        console.log('tick', deltaTime);
      }
    })();

    engine.registerService('service', service);
    mockEngineTick(engine, 3);
    engine.dispose();
  });
});
