export class WorkerPool {
  constructor(workerSource, initialSize = 1) {
    this.workerSource = workerSource;
    this.workers = [];
    this.idleWorkers = [];
    this.taskQueue = [];
    this.taskId = 0;
    this.taskCallbacks = new Map();

    this._initWorkers(initialSize);
  }

  _initWorkers(count) {
    for (let i = 0; i < count; i++) {
      this._createWorker();
    }
  }

  _createWorker() {
    let worker;

    if (typeof this.workerSource === 'function') {
      // ✅ rollup-plugin-web-worker-loader 构造函数
      worker = new this.workerSource();
    } else if (this.workerSource instanceof URL || typeof this.workerSource === 'string') {
      // ✅ Vite / Webpack / 静态路径
      worker = new Worker(this.workerSource, { type: 'module' });
    } else {
      throw new Error('Invalid worker source');
    }

    worker.onmessage = (e) => this._handleMessage(worker, e);
    this.workers.push(worker);
    this.idleWorkers.push(worker);
  }

  runTask(payload) {
    return new Promise((resolve, reject) => {
      const id = ++this.taskId;
      this.taskCallbacks.set(id, { resolve, reject });
      const task = { taskId: id, payload };

      if (this.idleWorkers.length > 0) {
        const worker = this.idleWorkers.pop();
        worker._currentTask = id;
        worker.postMessage({ taskId: task.taskId, payload: payload.payload }, payload.transferList);
      } else {
        this.taskQueue.push(task);
      }
    });
  }

  _handleMessage(worker, e) {
    const { taskId, payload, error } = e.data;
    const cb = this.taskCallbacks.get(taskId);
    if (cb) {
      error ? cb.reject(error) : cb.resolve(payload);
      this.taskCallbacks.delete(taskId);
    }

    worker._currentTask = null;
    this.idleWorkers.push(worker);

    if (this.taskQueue.length > 0) {
      const nextTask = this.taskQueue.shift();
      worker._currentTask = nextTask.taskId;
      worker.postMessage(
        { taskId: nextTask.taskId, payload: nextTask.payload.payload },
        nextTask.payload.transferList
      );
    }
  }

  expand(count = 1) {
    this._initWorkers(count);
  }

  terminate() {
    this.workers.forEach((w) => w.terminate());
    this.workers = [];
    this.idleWorkers = [];
    this.taskQueue = [];
    this.taskCallbacks.clear();
  }

  get size() {
    return this.workers.length;
  }
}
