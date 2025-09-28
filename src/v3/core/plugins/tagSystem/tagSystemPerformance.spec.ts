import { Engine } from '@/v3/core/engine'
import { Object3D, Scene } from 'three'
import { describe, expect, it } from 'vitest'
import { Tags, tagSystemPlugin } from './tagSystemPlugin'

// 测试辅助函数
function createTaggedObject(tag: string): Object3D {
  const obj = new Object3D();
  Tags.add(obj, tag);
  return obj;
}

function createLargeScene(
  objectCount: number,
  tagCount: number
): { scene: Scene; objects: Object3D[] } {
  const scene = new Scene();
  const objects: Object3D[] = [];

  console.time('创建场景')
  for (let i = 0; i < objectCount; i++) {
    const obj = new Object3D();
    const tag = `tag${i % tagCount}`;
    Tags.add(obj, tag);
    scene.add(obj);
    objects.push(obj);
  }
  console.timeEnd('创建场景')

  return { scene, objects };
}

function measurePerformance(fn: () => void): number {
  const start = performance.now();
  fn();
  return performance.now() - start;
}

describe('性能测试', () => {
  it('增量更新应该比全量重建更快', () => {
    const engine = new Engine();
    const { scene, objects } = createLargeScene(10000, 100);
    engine._setRoot(scene);

    // 安装插件并构建初始缓存
    const plugin = tagSystemPlugin();
    plugin.install(engine);

    // 选择一个对象进行增量更新测试
    const testObj = objects[0];
    const testTag = 'tag0'; // testObj的标签

    // 测量增量更新时间（通过add/remove触发缓存更新）
    const incrementalTime = measurePerformance(() => {
      Tags.remove(testObj, testTag);
      Tags.add(testObj, testTag);
    });

    // 测量全量重建时间
    const fullRebuildTime = measurePerformance(() => {
      Tags.buildCache(scene, engine);
    });

    console.log(`增量更新时间: ${incrementalTime}ms`);
    console.log(`全量重建时间: ${fullRebuildTime}ms`);

    // 增量更新应该显著快于全量重建
    expect(incrementalTime).toBeLessThan(fullRebuildTime * 0.1); // 至少快10倍
  });

  it('增量更新时间应该是常数时间，与对象复杂度无关', () => {
    const engine = new Engine();
    const scene = new Scene();
    engine._setRoot(scene);

    const plugin = tagSystemPlugin();
    plugin.install(engine);

    // 创建不同深度的对象层次结构
    const createNestedObjects = (depth: number): Object3D => {
      const root = new Object3D();
      let current = root;

      for (let i = 0; i < depth; i++) {
        const child = createTaggedObject(`level${i}`);
        current.add(child);
        current = child;
      }

      return root;
    };

    const smallTree = createNestedObjects(5);
    const largeTree = createNestedObjects(20);

    // 添加到场景以触发缓存更新
    scene.add(smallTree);
    scene.add(largeTree);

    // 测量增量更新时间（添加新标签）
    const smallTime = measurePerformance(() => {
      Tags.add(smallTree, 'testTag');
    });

    const largeTime = measurePerformance(() => {
      Tags.add(largeTree, 'testTag');
    });

    console.log(`小树更新时间: ${smallTime}ms`);
    console.log(`大树更新时间: ${largeTime}ms`);

    // 增量更新只处理单个对象，时间应该是常数
    expect(largeTime - smallTime).toBeLessThan(1); // 时间差异应该很小
  });

  it('缓存查询应该保持恒定时间复杂度', () => {
    const engine = new Engine();
    const { scene, objects } = createLargeScene(10000, 100);
    engine._setRoot(scene);

    const plugin = tagSystemPlugin();
    plugin.install(engine);

    // 测量不同规模下的查询时间
    const queryTimes: number[] = [];

    for (let i = 1000; i <= 10000; i += 1000) {
      const testTag = `tag${i % 100}`;
      const queryTime = measurePerformance(() => {
        Tags.find(testTag);
      });
      queryTimes.push(queryTime);
    }

    console.log('查询时间:', queryTimes);

    // 查询时间应该相对稳定（Map查找是O(1)）
    const avgTime = queryTimes.reduce((a, b) => a + b) / queryTimes.length;
    const maxTime = Math.max(...queryTimes);
    const minTime = Math.min(...queryTimes);

    // 最大时间不应该超过平均时间的10倍（允许一些波动）
    expect(maxTime / avgTime).toBeLessThan(10);
  });

  it('内存使用应该可控', () => {
    const engine = new Engine();
    const scene = new Scene();
    engine._setRoot(scene);

    const plugin = tagSystemPlugin();
    plugin.install(engine);

    // 添加大量对象
    const objectCount = 5000;
    const objects: Object3D[] = [];

    for (let i = 0; i < objectCount; i++) {
      const obj = createTaggedObject(`tag${i % 100}`);
      scene.add(obj);
      objects.push(obj);
    }

    // 检查缓存大小
    let totalCacheSize = 0;
    for (const [tag, set] of engine.userData.tagCache) {
      totalCacheSize += set.size;
    }

    console.log(`缓存总大小: ${totalCacheSize}`);

    // 缓存大小应该等于对象总数
    expect(totalCacheSize).toBe(objectCount);

    // 移除一半对象的标签，模拟内存清理
    for (let i = 0; i < objectCount / 2; i++) {
      const obj = objects[i];
      const tag = `tag${i % 100}`;
      Tags.remove(obj, tag);
    }

    totalCacheSize = 0;
    for (const [tag, set] of engine.userData.tagCache) {
      totalCacheSize += set.size;
    }

    console.log(`清理后缓存大小: ${totalCacheSize}`);

    // 缓存大小应该减半，因为移除了标签
    expect(totalCacheSize).toBe(objectCount / 2);
  });

  it('频繁的增量更新应该保持性能', () => {
    const engine = new Engine();
    const scene = new Scene();
    engine._setRoot(scene);

    const plugin = tagSystemPlugin();
    plugin.install(engine);

    const obj = createTaggedObject('test');
    scene.add(obj);

    // 执行多次增量更新
    const updateCount = 1000;
    const times: number[] = [];

    // 预热阶段，避免冷启动影响
    for (let i = 0; i < 100; i++) {
      Tags.remove(obj, 'test');
      Tags.add(obj, 'test');
    }

    for (let i = 0; i < updateCount; i++) {
      const time = measurePerformance(() => {
        Tags.remove(obj, 'test');
        Tags.add(obj, 'test');
      });
      times.push(time);
    }

    const avgTime = times.reduce((a, b) => a + b) / times.length;
    const sortedTimes = [...times].sort((a, b) => a - b);
    const percentile95 = sortedTimes[Math.floor(times.length * 0.95)];

    console.log(`平均更新时间: ${avgTime}ms`);
    console.log(`95%分位数更新时间: ${percentile95}ms`);
    // 性能应该稳定，不应该有显著的性能退化
    expect(percentile95 / avgTime).toBeLessThan(10); // 95%分位数时间不应该超过平均时间的10倍
    expect(avgTime).toBeLessThan(10); // 每次更新应该在10ms以内
  });

  it('大规模场景的初始化性能', () => {
    const objectCount = 10000;

    const initTime = measurePerformance(() => {
      const engine = new Engine();
      const { scene } = createLargeScene(objectCount, 100);
      engine._setRoot(scene);

      const plugin = tagSystemPlugin();
      plugin.install(engine);
    });

    console.log(`大规模场景初始化时间: ${initTime}ms`);

    // 初始化时间应该合理（对于10000个对象）
    expect(initTime).toBeLessThan(500); // 应该在500ms以内
  });
});
