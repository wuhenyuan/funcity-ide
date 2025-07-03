import { WorkerPool } from './WorkerPool.js';

class WorkerManager {
  constructor() {
    this.pools = new Map();
    this.weightMap = {}; // 可选：配置任务权重
  }

  register(type, scriptUrl, options = {}) {
    if (this.pools.has(type)) return;

    const cpu = navigator.hardwareConcurrency || 4;
    const weight = this.weightMap[type] || options.weight || 1;
    const totalWeight = [...this.pools.keys()].reduce(
      (sum, k) => sum + (this.weightMap[k] || 1),
      weight
    );

    const defaultSize =
      options.size === 'auto'
        ? Math.max(1, Math.floor(((cpu - 1) * weight) / totalWeight))
        : options.size || 1;

    const pool = new WorkerPool(scriptUrl, defaultSize);
    this.pools.set(type, pool);
  }

  run(type, payload) {
    const pool = this.pools.get(type);
    if (!pool) throw new Error(`Worker type "${type}" not registered`);
    return pool.runTask(payload);
  }

  expand(type, count = 1) {
    const pool = this.pools.get(type);
    if (!pool) throw new Error(`Worker type "${type}" not registered`);
    pool.expand(count);
  }

  terminate(type) {
    const pool = this.pools.get(type);
    if (pool) {
      pool.terminate();
      this.pools.delete(type);
    }
  }

  terminateAll() {
    for (const pool of this.pools.values()) pool.terminate();
    this.pools.clear();
  }

  getStatus() {
    const status = {};
    for (const [type, pool] of this.pools.entries()) {
      status[type] = {
        size: pool.size,
        pending: pool.taskQueue.length
      };
    }
    return status;
  }
}

export const workerManager = new WorkerManager();
