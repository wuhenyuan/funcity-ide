import { Engine } from '@/v3/core/engine';
import { Object3D, Scene } from 'three';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Tags } from './tagSystemPlugin';

// 测试辅助函数
function createTaggedObject(tag: string): Object3D {
  const obj = new Object3D();
  Tags.add(obj, tag);
  return obj;
}

function createObjectHierarchy(depth: number, tags: string[]): Object3D {
  const root = new Object3D();
  let current = root;

  for (let i = 0; i < depth; i++) {
    const child = new Object3D();
    current.add(child);
    if (tags[i]) Tags.add(child, tags[i]);
    current = child;
  }

  return root;
}

describe('Tags 基础操作', () => {
  it('应该能添加和检查标签', () => {
    const obj = new Object3D();
    Tags.add(obj, 'test');
    expect(Tags.has(obj, 'test')).toBe(true);
  });

  it('应该能移除标签', () => {
    const obj = new Object3D();
    Tags.add(obj, 'test');
    Tags.remove(obj, 'test');
    expect(Tags.has(obj, 'test')).toBe(false);
  });

  it('应该支持多个标签', () => {
    const obj = new Object3D();
    Tags.add(obj, 'tag1');
    Tags.add(obj, 'tag2');
    expect(Tags.has(obj, 'tag1')).toBe(true);
    expect(Tags.has(obj, 'tag2')).toBe(true);
  });

  it('应该正确处理重复添加标签', () => {
    const obj = new Object3D();
    Tags.add(obj, 'test');
    Tags.add(obj, 'test'); // 重复添加
    expect(Tags.has(obj, 'test')).toBe(true);
    Tags.remove(obj, 'test');
    expect(Tags.has(obj, 'test')).toBe(false);
  });

  it('应该正确处理不存在的标签', () => {
    const obj = new Object3D();
    expect(Tags.has(obj, 'nonexistent')).toBe(false);
    Tags.remove(obj, 'nonexistent'); // 不应该抛出错误
  });

  it('add 应该正确更新缓存', () => {
    const engine = new Engine();
    engine.userData.tagCache = new Map<string, Set<Object3D>>();
    Engine.current = engine;

    const obj = new Object3D();
    Tags.add(obj, 'test');

    const cacheSet = engine.userData.tagCache.get('test');
    expect(cacheSet).toBeDefined();
    expect(cacheSet?.has(obj)).toBe(true);

    Engine.current = null;
  });

  it('remove 应该正确更新缓存', () => {
    const engine = new Engine();
    engine.userData.tagCache = new Map<string, Set<Object3D>>();
    Engine.current = engine;

    const obj = new Object3D();
    Tags.add(obj, 'test');

    Tags.remove(obj, 'test');
    // 当标签集合为空时，缓存条目会被完全删除
    expect(engine.userData.tagCache.has('test')).toBe(false);

    Engine.current = null;
  });

  it('removeAll 应该正确清理缓存', () => {
    const engine = new Engine();
    engine.userData.tagCache = new Map<string, Set<Object3D>>();
    Engine.current = engine;

    const obj = new Object3D();
    Tags.add(obj, 'tag1');
    Tags.add(obj, 'tag2');

    Tags.removeAll(obj);

    expect(engine.userData.tagCache.has('tag1')).toBe(false);
    expect(engine.userData.tagCache.has('tag2')).toBe(false);

    Engine.current = null;
  });
});

describe('Tags 查询功能', () => {
  let engine: Engine;
  let scene: Scene;

  beforeEach(() => {
    scene = new Scene();
    engine = new Engine();
    engine._setRoot(scene);
    Engine.current = engine;
    // 初始化缓存
    engine.userData.tagCache = new Map<string, Set<Object3D>>();
  });

  afterEach(() => {
    Engine.current = null;
  });

  it('find 应该返回第一个匹配对象', () => {
    const obj1 = createTaggedObject('test');
    const obj2 = createTaggedObject('test');
    scene.add(obj1, obj2);

    const result = Tags.find('test');
    expect(result).toBe(obj1);
  });

  it('findAll 应该返回所有匹配对象', () => {
    const obj1 = createTaggedObject('test');
    const obj2 = createTaggedObject('test');
    const obj3 = createTaggedObject('other');
    scene.add(obj1, obj2, obj3);

    const results = Tags.findAll('test');
    expect(results).toHaveLength(2);
    expect(results).toContain(obj1);
    expect(results).toContain(obj2);
    expect(results).not.toContain(obj3);
  });

  it('find 应该在没有匹配时返回 null', () => {
    const result = Tags.find('nonexistent');
    expect(result).toBeNull();
  });

  it('findAll 应该在没有匹配时返回空数组', () => {
    const results = Tags.findAll('nonexistent');
    expect(results).toEqual([]);
  });

  it('应该在没有引擎时抛出警告', () => {
    Engine.current = null;
    const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

    const result = Tags.find('test');
    expect(result).toBeNull();
    expect(consoleSpy).toHaveBeenCalledWith('Please install engine first');

    consoleSpy.mockRestore();
  });
});

describe('Tags 树查询功能', () => {
  it('treeFind 应该在指定根下查找', () => {
    const root = new Object3D();
    const child1 = createTaggedObject('test');
    const child2 = createTaggedObject('test');
    const external = createTaggedObject('test');

    root.add(child1, child2);
    // external 不在 root 下

    const result = Tags.treeFind(root, 'test');
    expect(result).toBe(child1);
  });

  it('treeFindAll 应该在指定根下查找所有', () => {
    const root = new Object3D();
    const child1 = createTaggedObject('test');
    const child2 = createTaggedObject('test');
    const external = createTaggedObject('test');

    root.add(child1, child2);

    const results = Tags.treeFindAll(root, 'test');
    expect(results).toHaveLength(2);
    expect(results).toContain(child1);
    expect(results).toContain(child2);
    expect(results).not.toContain(external);
  });
});

describe('Tags 缓存构建', () => {
  it('buildCache 应该构建完整缓存', () => {
    const engine = new Engine();
    const scene = new Scene();
    engine._setRoot(scene);
    // 初始化缓存
    engine.userData.tagCache = new Map<string, Set<Object3D>>();

    const obj1 = createTaggedObject('tag1');
    const obj2 = createTaggedObject('tag2');
    const obj3 = createTaggedObject('tag1'); // 同一个标签

    scene.add(obj1, obj2, obj3);

    Tags.buildCache(scene, engine);

    const tag1Set = engine.userData.tagCache.get('tag1');
    const tag2Set = engine.userData.tagCache.get('tag2');

    expect(tag1Set?.size).toBe(2);
    expect(tag1Set?.has(obj1)).toBe(true);
    expect(tag1Set?.has(obj3)).toBe(true);
    expect(tag2Set?.size).toBe(1);
    expect(tag2Set?.has(obj2)).toBe(true);
  });

  it('buildCache 应该清空现有缓存', () => {
    const engine = new Engine();
    const scene = new Scene();
    engine._setRoot(scene);

    // 先添加一些缓存
    engine.userData.tagCache = new Map([['old', new Set([new Object3D()])]]);

    const obj = createTaggedObject('new');
    scene.add(obj);

    Tags.buildCache(scene, engine);

    expect(engine.userData.tagCache.has('old')).toBe(false);
    expect(engine.userData.tagCache.has('new')).toBe(true);
  });
});
