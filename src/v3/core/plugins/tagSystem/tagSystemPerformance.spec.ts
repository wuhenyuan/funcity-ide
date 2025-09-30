import { Engine } from '@/v3/core/engine';
import { Object3D, Scene } from 'three';
import { describe, expect, it } from 'vitest';
import { Tags, tagSystemPlugin } from './tagSystemPlugin';

// =================================================================
// 测试辅助函数
// =================================================================

/**
 * 创建一个带有预设标签的 Object3D 对象。
 */
function createTaggedObject(tag: string): Object3D {
  const obj = new Object3D();
  Tags.add(obj, tag);
  return obj;
}

/**
 * 创建一个包含大量带标签对象的大型场景，用于模拟真实世界的复杂情况。
 */
function createLargeScene(
  objectCount: number,
  tagCount: number
): { scene: Scene; objects: Object3D[] } {
  const scene = new Scene();
  const objects: Object3D[] = [];

  console.time(`创建 ${objectCount} 个对象的场景`);
  for (let i = 0; i < objectCount; i++) {
    const obj = new Object3D();
    const tag = `tag${i % tagCount}`;
    Tags.add(obj, tag);
    scene.add(obj);
    objects.push(obj);
  }
  console.timeEnd(`创建 ${objectCount} 个对象的场景`);

  return { scene, objects };
}

/**
 * 宏观性能测量：用于测量耗时较长（通常 > 1ms）的、一次性的操作，如初始化、全量构建等。
 * 对于这类操作，单次测量的系统噪音影响可以忽略不计。
 */
function measurePerformance(fn: () => void): number {
  const start = performance.now();
  fn();
  return performance.now() - start;
}

/**
 * 微观性能测量 (基准测试)：用于精确测量耗时极短（微秒级）的操作。
 * 通过大量重复执行并取平均值，来消除 JIT 预热、CPU 缓存、系统调度等噪音的干扰。
 */
function benchmark(fn: () => void, iterations: number): number {
  const start = performance.now();
  for (let i = 0; i < iterations; i++) {
    fn();
  }
  const totalTime = performance.now() - start;
  return totalTime / iterations; // 返回单次操作的平均时间 (ms)
}

// =================================================================
// 性能测试套件
// =================================================================

describe('Tag System 性能测试', () => {
  it('增量更新应该比全量重建快一个数量级以上', () => {
    const engine = new Engine();
    const { scene, objects } = createLargeScene(10000, 100);
    engine._setRoot(scene);

    const plugin = tagSystemPlugin();
    plugin.install(engine); // 这会触发一次全量构建

    const testObj = objects[0];
    const testTag = 'tag0';

    // 预热：确保增量更新函数被JIT编译
    Tags.remove(testObj, testTag);
    Tags.add(testObj, testTag);

    // 测量增量更新：这是一个微观操作，使用 benchmark
    const incrementalAvgTime = benchmark(() => {
      Tags.remove(testObj, testTag);
      Tags.add(testObj, testTag);
    }, 5000); // 重复5000次取平均

    // 测量全量重建：这是一个宏观操作，使用 measurePerformance
    const fullRebuildTime = measurePerformance(() => {
      Tags.buildCache(scene, engine);
    });

    console.log(`平均增量更新时间: ${incrementalAvgTime.toFixed(6)}ms`);
    console.log(`全量重建时间: ${fullRebuildTime.toFixed(3)}ms`);

    // 断言：增量更新应该显著快于全量重建，至少快100倍
    expect(incrementalAvgTime).toBeLessThan(fullRebuildTime / 100);
  });

  it('增量更新时间应该是常数时间 O(1)，与对象树的深度无关', () => {
    const engine = new Engine();
    const scene = new Scene();
    engine._setRoot(scene);

    const plugin = tagSystemPlugin();
    plugin.install(engine);

    const createNestedObjects = (depth: number): Object3D => {
      const root = new Object3D();
      let current = root;
      for (let i = 0; i < depth; i++) {
        const child = new Object3D();
        current.add(child);
        current = child;
      }
      return root;
    };

    const smallTree = createNestedObjects(5);
    const largeTree = createNestedObjects(2000);
    scene.add(smallTree, largeTree);

    // 预热
    Tags.add(smallTree, 'warmup');
    Tags.remove(smallTree, 'warmup');
    Tags.add(largeTree, 'warmup');
    Tags.remove(largeTree, 'warmup');

    // 批量测量
    const ITERATIONS = 10000;
    const smallAvgTime = benchmark(() => {
      Tags.add(smallTree, 'testTag');
      Tags.remove(smallTree, 'testTag');
    }, ITERATIONS);

    const largeAvgTime = benchmark(() => {
      Tags.add(largeTree, 'testTag');
      Tags.remove(largeTree, 'testTag');
    }, ITERATIONS);

    console.log(`小树(depth=5)平均更新时间: ${smallAvgTime.toFixed(6)}ms`);
    console.log(`大树(depth=2000)平均更新时间: ${largeAvgTime.toFixed(6)}ms`);

    // 断言：O(1) 意味着两者耗时应该在同一数量级。允许一些系统噪音带来的波动。
    expect(largeAvgTime / smallAvgTime).toBeLessThan(2);
  });

  it('缓存查询时间应该是常数时间 O(1)，与场景规模无关', () => {
    const engine = new Engine();
    const { scene } = createLargeScene(20000, 200);
    engine._setRoot(scene);

    const plugin = tagSystemPlugin();
    plugin.install(engine);

    // 预热阶段
    console.log('开始预热查询...');
    for (let i = 0; i < 100; i++) {
      Tags.find('tag0');
      Tags.find('non_existent_tag');
    }
    console.log('预热完成.');

    // 测量阶段：在不同时间点（模拟不同系统状态）进行测量
    const avgQueryTimes: number[] = [];
    const ITERATIONS_PER_SAMPLE = 10000;

    for (let i = 0; i < 5; i++) {
      const testTag = `tag${Math.floor(Math.random() * 200)}`;
      const avgTime = benchmark(() => {
        Tags.find(testTag);
      }, ITERATIONS_PER_SAMPLE);
      avgQueryTimes.push(avgTime);
    }

    console.log(
      '不同阶段的平均查询时间 (ms):',
      avgQueryTimes.map((t) => t.toFixed(6))
    );

    // 断言：验证查询时间的稳定性
    const firstTime = avgQueryTimes[0];
    const lastTime = avgQueryTimes[avgQueryTimes.length - 1];

    console.log(`初始平均耗时: ${firstTime.toFixed(6)}ms`);
    console.log(`最终平均耗时: ${lastTime.toFixed(6)}ms`);

    // 断言：对于 O(1) 操作，多次测量的结果应该非常接近。
    expect(lastTime / firstTime).toBeLessThan(1.5);
  });

  /**
   * 这个测试专注于验证在拥有海量标签的场景下，查询大量不同标签的原始性能。
   * 这有助于发现哈希冲突等可能导致性能下降的边缘情况。
   */
  it('在海量标签下进行大量不同查询时，应保持极高性能', () => {
    const engine = new Engine();
    const OBJECT_COUNT = 50000;
    const TAG_COUNT = 1000; // 模拟大量不同种类的标签
    const { scene } = createLargeScene(OBJECT_COUNT, TAG_COUNT);
    engine._setRoot(scene);

    const plugin = tagSystemPlugin();
    plugin.install(engine);

    // 准备要查询的标签数组
    const tagsToQuery = Array.from({ length: TAG_COUNT }, (_, i) => `tag${i}`);

    // 预热
    for (let i = 0; i < 10; i++) {
      for (const tag of tagsToQuery) {
        Tags.find(tag);
      }
    }

    // 测量：重复遍历查询所有已知的标签
    const ITERATIONS = 10; // 10次完整遍历
    const start = performance.now();
    for (let i = 0; i < ITERATIONS; i++) {
      for (const tag of tagsToQuery) {
        Tags.find(tag);
      }
    }
    const totalTime = performance.now() - start;
    const totalQueries = ITERATIONS * TAG_COUNT;
    const avgTimePerQuery = totalTime / totalQueries;

    console.log(`执行了 ${totalQueries} 次不同标签的查询`);
    console.log(
      `单次查询的平均耗时: ${avgTimePerQuery.toFixed(6)}ms (约 ${(avgTimePerQuery * 1000).toFixed(
        3
      )} ns)`
    );

    // 断言：Map/Set 的查找速度是纳秒级的。期望单次查询平均耗时低于 0.001ms (1微秒)。
    expect(avgTimePerQuery).toBeLessThan(0.001);
  });

  it('频繁的增量更新应该保持稳定且高效的性能', () => {
    const engine = new Engine();
    const scene = new Scene();
    engine._setRoot(scene);

    const plugin = tagSystemPlugin();
    plugin.install(engine);

    const obj = new Object3D();
    scene.add(obj);

    // 预热阶段
    for (let i = 0; i < 100; i++) {
      Tags.add(obj, 'test');
      Tags.remove(obj, 'test');
    }

    // 测量：使用 benchmark 一次性完成批量测量
    const updateCount = 20000;
    const avgTime = benchmark(() => {
      Tags.add(obj, 'test');
      Tags.remove(obj, 'test');
    }, updateCount);

    console.log(`执行 ${updateCount} 次增量更新的平均时间: ${avgTime.toFixed(6)}ms`);

    // 断言：增量更新的成本极低，期望平均时间远低于1ms，例如低于0.005ms (5微秒)
    expect(avgTime).toBeLessThan(0.005);
  });

  it('大规模场景的初始化性能应该在可接受范围内', () => {
    const objectCount = 10000;
    const tagCount = 100;

    // 测量整个初始化过程：这是一个宏观操作
    const initTime = measurePerformance(() => {
      const engine = new Engine();
      const { scene } = createLargeScene(objectCount, tagCount);
      engine._setRoot(scene);
      const plugin = tagSystemPlugin();
      plugin.install(engine);
    });

    console.log(`大规模场景(10k对象)初始化总时间: ${initTime.toFixed(3)}ms`);

    // 断言：初始化时间应该合理，例如对于1万个对象，应在100ms以内完成。
    // (这个阈值需要根据你的实际机器性能和项目要求来调整)
    expect(initTime).toBeLessThan(100);
  });

  // 内存测试是状态检查，不是性能测试，保持原样即可
  it('内存使用应该可控，标签移除后缓存应相应减少', () => {
    const engine = new Engine();
    const scene = new Scene();
    engine._setRoot(scene);

    const plugin = tagSystemPlugin();
    plugin.install(engine);

    const objectCount = 5000;
    const objects: Object3D[] = [];
    for (let i = 0; i < objectCount; i++) {
      const obj = createTaggedObject(`tag${i % 100}`);
      scene.add(obj);
      objects.push(obj);
    }

    const getCacheSize = () => {
      let size = 0;
      const cache = engine.userData.tagCache as Map<string, Set<Object3D>> | undefined;
      if (!cache) return 0;
      for (const set of cache.values()) {
        size += set.size;
      }
      return size;
    };

    const initialSize = getCacheSize();
    console.log(`初始缓存总大小: ${initialSize}`);
    expect(initialSize).toBe(objectCount);

    // 移除一半对象的标签
    const removeCount = objectCount / 2;
    for (let i = 0; i < removeCount; i++) {
      const tag = `tag${i % 100}`;
      Tags.remove(objects[i], tag);
    }

    const finalSize = getCacheSize();
    console.log(`移除 ${removeCount} 个标签后缓存大小: ${finalSize}`);
    expect(finalSize).toBe(objectCount - removeCount);
  });
});
