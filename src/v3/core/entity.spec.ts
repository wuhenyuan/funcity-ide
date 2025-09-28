import { Engine } from '@v3/core/engine';
import { createTestLifecycleEngine } from '@/v3/utils/tests/engineTestUtils';
import { Scene } from 'three';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { Entity } from './entity';

class TestEntity extends Entity {
  constructor() {
    super();
  }

  onStart() {}
  onTick(deltaTime: number) {}
  onDispose() {}
}

class MiniEntity extends Entity {}

describe('实体测试', () => {
  let scene: Scene;
  let engine: Engine;
  let testEntity: TestEntity;
  let miniEntity: MiniEntity;

  beforeEach(() => {
    vi.useFakeTimers();
    scene = new Scene();
    engine = createTestLifecycleEngine();
    engine._setRoot(scene);
    testEntity = new TestEntity();
    miniEntity = new MiniEntity();

    engine.start(false);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('实体的生命周期应该被触发', () => {
    let onStartSpy = vi.spyOn(testEntity, 'onStart');
    let onTickSpy = vi.spyOn(testEntity, 'onTick');
    let onDisposeSpy = vi.spyOn(testEntity, 'onDispose');

    scene.add(testEntity);

    vi.advanceTimersByTime(2000);

    expect(onStartSpy).toHaveBeenCalled();

    expect(onTickSpy.mock.calls.length).greaterThan(5);
    expect(onTickSpy).toHaveBeenCalled();

    engine.dispose();
    expect(onDisposeSpy).toHaveBeenCalled();
  });

  it('entity加入到场景后可以获取到上下文', () => {
    scene.add(testEntity);

    let e = testEntity.getEngine();
    expect(e).equal(engine);
  });

  it('实体重复添加的时候, 生命周期不会重复触发', () => {
    let startSpy = vi.spyOn(testEntity, 'onStart');

    scene.add(testEntity);
    scene.add(testEntity);

    vi.advanceTimersByTime(500);

    expect(startSpy).toHaveBeenCalledOnce();
  });
});
