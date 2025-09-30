import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { Entity } from './entity';
import { EntityComponent } from './component';
import { Object3D } from 'three';
import { SceneGraphWalker } from '../utils/sceneWalker';
import { watchSceneDirty as watchTreeDirty } from '../utils/sceneUtils';

// 定义 isTickable 函数（因为 engine.ts 中未导出）
function isTickable(obj: any): obj is { onTick: (deltaTime: number) => void } {
  return typeof obj?.onTick === 'function';
}

// 定义 isEntity 函数，避免循环依赖
function isEntity(obj: any): obj is Entity {
  return obj instanceof Entity;
}

// MockTickable class
class MockTickable extends EntityComponent {
  tickCount = 0;
  onTick(deltaTime: number): void {
    // 轻量级操作
    this.tickCount += deltaTime * 1.0001; // 简单计算
  }
}

// MockEntity class - 直接使用 Entity
type MockEntity = Entity;

// 辅助函数：构建场景树
function buildSceneTree(totalNodes: number, tickableRatio: number): MockEntity {
  const root = new Entity();
  const nodes: MockEntity[] = [root];

  while (nodes.length < totalNodes) {
    const parentIndex = Math.floor(Math.random() * nodes.length);
    const parent = nodes[parentIndex];
    const child = new Entity();

    // 以给定比例添加MockTickable组件
    if (Math.random() < tickableRatio) {
      child.addComponent(new MockTickable());
    }

    parent.add(child);
    nodes.push(child);

    // 限制深度，避免无限深度
    if (parent.children.length > 10) continue;
  }

  return root;
}

// 辅助函数：从场景树中收集所有 tickable
function collectAllTickables(root: Object3D): Set<any> {
  const tickables = new Set<any>();
  SceneGraphWalker.traversePreOrder(root, (obj) => {
    if (isEntity(obj)) {
      if (isTickable(obj)) tickables.add(obj);
      obj.getComponents().forEach((component) => {
        if (isTickable(component)) tickables.add(component);
      });
    }
  });
  return tickables;
}

// 树广播函数
function treeBroadcast(root: Object3D, deltaTime: number): number {
  const start = performance.now();
  SceneGraphWalker.traversePreOrder(root, (obj) => {
    if (isEntity(obj)) {
      if (isTickable(obj)) obj.onTick?.(deltaTime);
      obj.getComponents().forEach((component) => {
        if (isTickable(component)) component.onTick?.(deltaTime);
      });
    }
  });
  return performance.now() - start;
}

// 收集tick函数 (模拟 Engine 的 _tickables)
function collectTick(tickables: Set<any>, deltaTime: number): number {
  const start = performance.now();
  tickables.forEach((tickable) => {
    tickable.onTick?.(deltaTime);
  });
  return performance.now() - start;
}

// 性能测试辅助函数
function measurePerformance(fn: () => number, iterations: number = 100): number {
  let totalTime = 0;
  for (let i = 0; i < iterations; i++) {
    totalTime += fn();
  }
  return totalTime / iterations;
}

describe('Engine Tick Performance Tests', () => {
  const deltaTime = 16.67; // ~60fps
  const totalNodes = 10000; // 测试总节点数
  const ratios = [0.01, 0.1, 0.5, 1.0]; // tickable占比
  const iterations = 100; // 测量迭代次数

  ratios.forEach((ratio) => {
    it(`比较树广播 vs 收集tick (tickable占比: ${ratio * 100}%)`, () => {
      // 构建场景树
      const root = buildSceneTree(totalNodes, ratio);

      // 树广播测试
      const treeTime = measurePerformance(() => treeBroadcast(root, deltaTime), iterations);

      // 收集tick测试 - 手动收集 tickables
      const tickables = collectAllTickables(root);
      const collectTime = measurePerformance(() => collectTick(tickables, deltaTime), iterations);

      console.log(`Tickable占比 ${ratio * 100}%:`);
      console.log(`  树广播平均时间: ${treeTime.toFixed(2)}ms`);
      console.log(`  收集tick平均时间: ${collectTime.toFixed(2)}ms`);
      console.log(`  性能差异: ${(treeTime - collectTime).toFixed(2)}ms (${((collectTime / treeTime - 1) * 100).toFixed(2)}% 更快)`);

      // 可以添加断言，例如收集tick应该更快或相等
      expect(collectTime).toBeLessThanOrEqual(treeTime * 1.5); // 收集tick不应慢太多
    });
  });
});