import 'reflect-metadata';
import { Object3D } from 'three';
import { watchSceneDirty as watchTreeDirty } from '../utils/sceneUtils';
import { SceneGraphWalker } from '../utils/sceneWalker';
import { getClassName } from './classDB';
import { dispose, ownAction } from './disposable';
import { Entity } from './entity';
import { EntityComponent } from './component';
import { createDefineFactory, Plugin, PluginManager } from './plugin';
import { SceneContext } from './sceneContext';
import { Service } from './service';
import { Signal } from './signal';
import { Ticker, setTickGroup } from './ticker';

function isEntity(obj) {
  return Entity.isEntity(obj);
}

export const defineEnginePlugin = createDefineFactory<Engine>();

function isTickable(obj: any): obj is import('./ticker').Tickable {
  return typeof obj?.onTick === 'function';
}

export class Engine {
  static current: Engine | null = null;

  static onCotextEngineReady = new Signal(Engine);
  static setContextEngine(engine: Engine) {
    if (Engine.current == engine) return;
    if (!engine) return;

    Engine.current = engine;
    Engine.onCotextEngineReady.emit(engine);
  }

  private _lastTime = 0;
  private _currentTime = 0;
  private _services = new Map<string, Service>();
  private _isRunning = false;
  // private _tickables: Set<Tickable> = new Set(); // 移除旧的 tickables 集合
  private _root: Object3D = new Object3D();
  private _watchTreeDirtHandler;
  private _frameCount = 0;
  private _needActivateList: Object3D[] = [];
  private _componentSignalHandlers = new Map<
    Entity,
    { addedHandler: (c: EntityComponent) => void; removedHandler: (c: EntityComponent) => void }
  >();

  private _pluginManager = new PluginManager<Engine>();

  // 添加 ticker 实例
  public readonly ticker: Ticker;

  public timeScale = 1;

  public userData = {} as Record<string, any>;

  public readonly onReadySignal = new Signal();
  public readonly onPreTickSignal = new Signal<number>();
  public readonly onTickSignal = new Signal<number>();
  public readonly onPostTickSignal = new Signal<number>();
  public readonly onEntityInitedSignal = new Signal<Entity>();
  public readonly onEntityStartedSignal = new Signal<Entity>();
  public readonly onEntityEnterTree = new Signal<Entity>();
  public readonly onEntityLeaveTree = new Signal<Entity>();
  public readonly onDisposeSignal = new Signal();

  get currentTime() {
    return this._currentTime;
  }

  get root() {
    return this._root;
  }

  get frameId() {
    return this._frameCount;
  }

  constructor(root?: Object3D) {
    if (!root) {
      root = new Object3D();
    }
    // 初始化 ticker
    this.ticker = new Ticker();
    // 在构造函数中连接信号，避免每帧添加
    this.ticker.onPreTickSignal.add((dt) => this.onPreTickSignal.emit(dt));
    this.ticker.onPostTickSignal.add((dt) => this.onPostTickSignal.emit(dt));
    this._setRoot(root);

    Engine.setContextEngine(this);
  }

  use(plugin: Plugin<Engine>) {
    return this._pluginManager.use(plugin);
  }

  get pluginsManager() {
    return this._pluginManager;
  }

  /**
   * @deprecated 或许应该通过构造参数传入, 减少时序依赖风险
   */
  _setRoot(root) {
    // TODO 考虑真的有root变更需求的时候迁移依赖, 而不只是移除旧的
    if (this._root) {
      SceneContext.remove(this._root, 'engine');
    }
    this._root = root;

    SceneContext.provide(root, 'engine', this);

    if (this._watchTreeDirtHandler) {
      this._watchTreeDirtHandler();
    }

    this._watchTreeDirtHandler = watchTreeDirty(root, (obj, type) => {
      this._onSceneDirty(obj, type);
    });
    ownAction(this, this._watchTreeDirtHandler);
  }

  private _onSceneDirty(entity: Object3D, type: 'enter' | 'leave') {
    if (type === 'enter') {
      SceneGraphWalker.traversePreOrder(entity, (obj) => {
        if (!isEntity(obj)) return;

        obj._engine = this;
        this.onEntityEnterTree.emit(obj);

        // 收集 tickable
        if (isTickable(obj)) this.ticker.add(obj);
        for (let component of obj.getComponents()) {
          if (isTickable(component)) this.ticker.add(component);
        }

        // 订阅组件添加/移除信号
        const addedHandler = (component: EntityComponent) => {
          if (isTickable(component)) this.ticker.add(component);
        };
        const removedHandler = (component: EntityComponent) => {
          if (isTickable(component)) this.ticker.remove(component);
        };
        obj.onComponentAdded.add(addedHandler);
        obj.onComponentRemoved.add(removedHandler);
        this._componentSignalHandlers.set(obj, { addedHandler, removedHandler });
      });

      if (isEntity(entity) && this._isRunning) {
        // 动态添加的 Entity 会在下一帧的 tick 开始时激活 (onInit 和 onStart)
        this._needActivateList.push(entity);
      }
    } else if (type === 'leave') {
      if (isEntity(entity)) this.onEntityLeaveTree.emit(entity);

      SceneGraphWalker.traversePreOrder(entity, (obj) => {
        if (!isEntity(obj)) return;

        // 取消订阅组件添加/移除信号
        const handlers = this._componentSignalHandlers.get(obj);
        if (handlers) {
          obj.onComponentAdded.remove(handlers.addedHandler);
          obj.onComponentRemoved.remove(handlers.removedHandler);
          this._componentSignalHandlers.delete(obj);
        }

        if (isTickable(obj)) this.ticker.remove(obj);
        for (let component of obj.getComponents()) {
          if (isTickable(component)) this.ticker.remove(component);
        }
      });
    }
  }

  start(autoTick = false) {
    if (this._isRunning) throw new Error('Engine is already running');
    this._isRunning = true;
    Engine.setContextEngine(this);

    this._pluginManager.installAll(this);

    if (autoTick) {
      const animation = () => {
        this.tick();
        if (this._isRunning) {
          requestAnimationFrame(animation);
        }
      };
      animation();
    }

    this._lastTime = performance.now();
    this._services.forEach((service) => {
      service.onStart?.(this);
    });

    this._activateEntityTree(this.root);

    this.onReadySignal.emit();
  }

  tick(mockDeltaTime?) {
    // 设置上下文
    Engine.setContextEngine(this);

    //- 初始化值
    let now = performance.now();
    let deltaTime = now - this._lastTime;
    if (mockDeltaTime) {
      deltaTime = mockDeltaTime;
    }

    //- 更新状态
    this._frameCount++;
    this._lastTime = now;
    this._currentTime += deltaTime;

    // 处理动态添加的 Entity 的激活 (onInit 和 onStart)
    // 这些 Entity 在上一帧被添加到场景树中，现在在帧循环的固定时间点激活
    this._needActivateList.forEach((entity) => {
      this._activateEntityTree(entity);
    });
    this._needActivateList.length = 0;

    //- 广播tick
    this.onPreTickSignal.emit(deltaTime);

    this._services.forEach((service) => {
      service.onTick?.(deltaTime, this);
    });

    this.onTickSignal.emit(deltaTime);
    // 移除旧的 _tickables.forEach 调用，因为 ticker 会处理
    this.ticker.tick(deltaTime);
    // onPostTickSignal 现在由 ticker 的 onPostTickSignal 转发，这里不需要再手动触发
  }

  dispose() {
    // 清理组件信号订阅
    this._componentSignalHandlers.forEach((handlers, entity) => {
      entity.onComponentAdded.remove(handlers.addedHandler);
      entity.onComponentRemoved.remove(handlers.removedHandler);
    });
    this._componentSignalHandlers.clear();

    this._pluginManager.uninstallAll(this);
    this._services.forEach((service) => {
      dispose(service);
    });
    this._services.clear();
    // this._tickables.clear(); // 移除旧的 clear 调用
    // 清理 ticker 实例
    this.ticker.onPreTickSignal.removeAll();
    this.ticker.onPostTickSignal.removeAll();
    SceneGraphWalker.traversePostOrder(this.root, (entity) => {
      // @ts-ignore
      dispose(entity);
    });
  }

  registerService(name, service, options?: { tickGroup?: number }) {
    if (this._services.has(name)) {
      throw new Error(`Service <<${name}>> already exists`);
    }
    this._services.set(name, service);

    // 如果 service 是 Tickable，将其添加到 ticker 并设置 group
    if (isTickable(service)) {
      if (options?.tickGroup !== undefined) {
        setTickGroup(service, options.tickGroup);
      }
      this.ticker.add(service);
    }

    if (this._isRunning) {
      service.onStart?.(this);
    }
  }

  getService(name) {
    if (!this._services.has(name)) {
      console.warn(`Service <<${name}>> not found`);
    }
    return this._services.get(name);
  }

  getOrCreateService<T extends typeof Service>(cls: T) {
    let name = getClassName(cls);
    if (!this.getService(name)) {
      // @ts-ignore
      this.registerService(name, new cls());
    }
    return this.getService(name) as InstanceType<T>;
  }

  getServiceByClass<T extends typeof Service>(cls: T) {
    for (let [name, service] of this._services) {
      if (service instanceof cls) {
        return service as InstanceType<T>;
      }
    }
    return null;
  }

  hasService<T extends typeof Service>(cls: T) {
    return !!this.getServiceByClass(cls);
  }

  hasServiceByName(name) {
    return !!this._services.has(name);
  }

  /**
   * 从目标节点开始唤醒树上所有Entity
   */
  private _activateEntityTree(root: Object3D) {
    Engine.setContextEngine(this);

    // 收集所有 Entity
    const entityList = [root];
    SceneGraphWalker.traversePreOrder(root, (obj) => {
      if (!isEntity(obj)) return;
      // @ts-ignore
      entityList.push(obj as Entity);
    });

    // 广播 init
    entityList.forEach((entity) => {
      if (!isEntity(entity)) return;
      if (entity._inited) return;

      entity.onInit?.(entity.userData?.__initData__);
      entity.getComponents().forEach((component) => {
        component.onInit?.();
      });

      entity._inited = true;
      this.onEntityInitedSignal.emit(entity);
    });

    // 广播 start
    entityList.forEach((entity) => {
      if (!isEntity(entity)) return;
      if (entity._started) return;

      entity.onStart?.();
      entity.getComponents().forEach((component) => {
        component.onStart?.();
      });

      entity._started = true;
      this.onEntityStartedSignal.emit(entity);
      entity.onStarted.emit();
    });
  }
}

export function getEngine(entity?) {
  return entity ? entity.getEngine() : Engine.current;
}
