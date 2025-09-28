import { Object3D, Scene } from 'three';
import { Engine } from '@/v3/core/engine';
import { tagSystemPlugin } from './tagSystemPlugin';
import { Tags } from './tagSystemPlugin';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';

// 测试辅助函数
function createTaggedObject(tag: string): Object3D {
  const obj = new Object3D();
  Tags.add(obj, tag);
  return obj;
}

describe('tagSystemPlugin 安装', () => {
  let engine: Engine;
  let scene: Scene;

  beforeEach(() => {
    scene = new Scene();
    engine = new Engine();
    engine._setRoot(scene);
  });

  afterEach(() => {
    Engine.current = null;
  });

  it('应该正确初始化缓存', () => {
    const plugin = tagSystemPlugin();
    plugin.install(engine);

    expect(engine.userData.tagCache).toBeInstanceOf(Map);
  });

  it('应该在安装时构建初始缓存', () => {
    const obj = createTaggedObject('test');
    scene.add(obj);

    const plugin = tagSystemPlugin();
    plugin.install(engine);

    const cacheSet = engine.userData.tagCache.get('test');
    expect(cacheSet?.has(obj)).toBe(true);
  });

  it('应该正确卸载插件', () => {
    const plugin = tagSystemPlugin();
    plugin.install(engine);

    expect(engine.userData.tagCache).toBeDefined();

    plugin.uninstall(engine);

    expect(engine.userData.tagCache).toBeUndefined();
  });
});

describe('Tags 基础操作', () => {
  let engine: Engine;
  let scene: Scene;

  beforeEach(() => {
    scene = new Scene();
    engine = new Engine();
    engine._setRoot(scene);

    const plugin = tagSystemPlugin();
    plugin.install(engine);
  });

  afterEach(() => {
    Engine.current = null;
  });

  it('add 应该添加标签并更新缓存', () => {
    const obj = new Object3D();
    scene.add(obj);

    Tags.add(obj, 'test');

    expect(Tags.has(obj, 'test')).toBe(true);
    const cacheSet = engine.userData.tagCache.get('test');
    expect(cacheSet?.has(obj)).toBe(true);
  });

  it('remove 应该移除标签并更新缓存', () => {
    const obj = new Object3D();
    scene.add(obj);
    Tags.add(obj, 'test');

    Tags.remove(obj, 'test');

    expect(Tags.has(obj, 'test')).toBe(false);
    expect(engine.userData.tagCache.has('test')).toBe(false);
  });

  it('removeAll 应该移除所有标签并更新缓存', () => {
    const obj = new Object3D();
    scene.add(obj);
    Tags.add(obj, 'tag1');
    Tags.add(obj, 'tag2');

    Tags.removeAll(obj);

    expect(Tags.has(obj, 'tag1')).toBe(false);
    expect(Tags.has(obj, 'tag2')).toBe(false);
    expect(engine.userData.tagCache.has('tag1')).toBe(false);
    expect(engine.userData.tagCache.has('tag2')).toBe(false);
  });

  it('has 应该正确检查标签存在性', () => {
    const obj = new Object3D();
    scene.add(obj);

    expect(Tags.has(obj, 'test')).toBe(false);

    Tags.add(obj, 'test');
    expect(Tags.has(obj, 'test')).toBe(true);

    Tags.remove(obj, 'test');
    expect(Tags.has(obj, 'test')).toBe(false);
  });
});

describe('缓存管理', () => {
  let engine: Engine;
  let scene: Scene;

  beforeEach(() => {
    scene = new Scene();
    engine = new Engine();
    engine._setRoot(scene);

    const plugin = tagSystemPlugin();
    plugin.install(engine);
  });

  afterEach(() => {
    Engine.current = null;
  });

  it('应该在标签集合为空时清理缓存条目', () => {
    const obj1 = createTaggedObject('test');
    const obj2 = createTaggedObject('test');
    scene.add(obj1, obj2);

    expect(engine.userData.tagCache.get('test')?.size).toBe(2);

    Tags.remove(obj1, 'test');

    expect(engine.userData.tagCache.get('test')?.size).toBe(1);
    expect(engine.userData.tagCache.get('test')?.has(obj2)).toBe(true);

    Tags.remove(obj2, 'test');

    expect(engine.userData.tagCache.has('test')).toBe(false);
  });

  it('应该正确处理多个标签', () => {
    const obj = new Object3D();
    scene.add(obj);
    Tags.add(obj, 'tag1');
    Tags.add(obj, 'tag2');

    expect(engine.userData.tagCache.get('tag1')?.has(obj)).toBe(true);
    expect(engine.userData.tagCache.get('tag2')?.has(obj)).toBe(true);

    Tags.remove(obj, 'tag1');
    Tags.remove(obj, 'tag2');

    expect(engine.userData.tagCache.has('tag1')).toBe(false);
    expect(engine.userData.tagCache.has('tag2')).toBe(false);
  });
});

describe('查询方法', () => {
  let engine: Engine;
  let scene: Scene;

  beforeEach(() => {
    scene = new Scene();
    engine = new Engine();
    engine._setRoot(scene);

    const plugin = tagSystemPlugin();
    plugin.install(engine);
  });

  afterEach(() => {
    Engine.current = null;
  });

  it('find 应该使用缓存查找第一个对象', () => {
    const obj = createTaggedObject('test');
    scene.add(obj);

    const result = Tags.find('test');
    expect(result).toBe(obj);
  });

  it('findAll 应该使用缓存查找所有对象', () => {
    const obj1 = createTaggedObject('test');
    const obj2 = createTaggedObject('test');
    scene.add(obj1, obj2);

    const results = Tags.findAll('test');
    expect(results).toHaveLength(2);
    expect(results).toContain(obj1);
    expect(results).toContain(obj2);
  });

  it('treeFind 应该在指定根节点下查找第一个对象', () => {
    const root = new Object3D();
    const child = createTaggedObject('test');
    root.add(child);
    scene.add(root);

    const result = Tags.treeFind(root, 'test');
    expect(result).toBe(child);
  });

  it('treeFindAll 应该在指定根节点下查找所有对象', () => {
    const root = new Object3D();
    const child1 = createTaggedObject('test');
    const child2 = createTaggedObject('test');
    root.add(child1, child2);
    scene.add(root);

    const results = Tags.treeFindAll(root, 'test');
    expect(results).toHaveLength(2);
    expect(results).toContain(child1);
    expect(results).toContain(child2);
  });
});

describe('边界情况处理', () => {
  let engine: Engine;
  let scene: Scene;

  beforeEach(() => {
    scene = new Scene();
    engine = new Engine();
    engine._setRoot(scene);

    const plugin = tagSystemPlugin();
    plugin.install(engine);
  });

  afterEach(() => {
    Engine.current = null;
  });

  it('应该处理重复的 add 操作', () => {
    const obj = new Object3D();
    scene.add(obj);

    Tags.add(obj, 'test');
    Tags.add(obj, 'test'); // 重复添加

    expect(Tags.has(obj, 'test')).toBe(true);
    const cacheSet = engine.userData.tagCache.get('test');
    expect(cacheSet?.size).toBe(1); // 只添加一次
  });

  it('应该处理重复的 remove 操作', () => {
    const obj = new Object3D();
    scene.add(obj);
    Tags.add(obj, 'test');

    Tags.remove(obj, 'test');
    Tags.remove(obj, 'test'); // 重复移除

    expect(Tags.has(obj, 'test')).toBe(false);
    expect(engine.userData.tagCache.has('test')).toBe(false);
  });

  it('应该处理无引擎上下文时的操作', () => {
    Engine.current = null; // 模拟无引擎

    const obj = new Object3D();
    const consoleWarnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

    Tags.add(obj, 'test');
    expect(Tags.has(obj, 'test')).toBe(true); // 但标签仍添加到对象

    consoleWarnSpy.mockRestore();
  });

  it('应该处理空标签字符串', () => {
    const obj = new Object3D();
    scene.add(obj);

    Tags.add(obj, '');
    expect(Tags.has(obj, '')).toBe(true);

    const cacheSet = engine.userData.tagCache.get('');
    expect(cacheSet?.has(obj)).toBe(true);
  });
});
