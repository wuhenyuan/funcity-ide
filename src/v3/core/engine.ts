import 'reflect-metadata';
import { Object3D } from 'three';
import { isEntity } from '../utils/entityUtils';
import { watchSceneDirty as watchTreeDirty } from '../utils/sceneUtils';
import { SceneGraphWalker } from '../utils/sceneWalker';
import { getClassName } from './classDB';
import { dispose, ownAction } from './disposable';
import { Entity } from './entity';
import { createDefineFactory, Plugin, PluginManager } from './plugin';
import { SceneContext } from './sceneContext';
import { Service } from './service';
import { Signal } from './signal';

type Tickable = { onTick(any) };

export const defineEnginePlugin = createDefineFactory<Engine>();

function isTickable(obj: any): obj is Tickable {
  return typeof obj?.onTick === 'function';
}

export class Engine {
  static current: Engine | null = null;

  private _lastTime = 0;
  private _currentTime = 0;
  private _services = new Map<string, Service>();
  private _isRunning = false;
  private _startedEntity = new WeakSet();
  private _initedEntity = new WeakSet();
  private _tickables: Set<Tickable> = new Set();
  private _root: Object3D = new Object3D();
  private _needUpdateTickable = true;
  private _watchTreeDirtHandler;
  private _frameCount = 0;

  private _pluginMnager = new PluginManager<Engine>();

  public timeScale = 1;

  public userData = {} as Record<string, any>;

  public readonly onTickSignal = new Signal<number>();
  public readonly onReadySignal = new Signal();
  public readonly onPreTickSignal = new Signal<number>();
  public readonly onPostTickSignal = new Signal<number>();
  public readonly onEntityActivateSignal = new Signal<Entity>();
  public readonly onEntityStartedSignal = new Signal<Entity>();
  public readonly onDisposeSignal = new Signal();

  get currentTime() {
    return this._currentTime;
  }

  get root() {
    return this._root;
  }

  get tickables() {
    return this._tickables;
  }

  get frameId() {
    return this._frameCount;
  }

  constructor(root?: Object3D) {
    if (!root) {
      root = new Object3D();
    }
    this._setRoot(root);
  }

  use(plugin: Plugin<Engine>) {
    return this._pluginMnager.use(plugin);
  }

  get pluginsManager() {
    return this._pluginMnager;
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

    this._watchTreeDirtHandler = watchTreeDirty(root, (obj) => {
      this._onObjectEnterTree(obj);
    });
    ownAction(this, this._watchTreeDirtHandler);
  }

  private _onObjectEnterTree(entity: Object3D) {
    this._needUpdateTickable = true;

    SceneGraphWalker.traversePreOrder(entity, (obj) => {
      if (!isEntity(obj)) return;
      obj._engine = this;
    });

    if (isEntity(entity) && this._isRunning) {
      // @ts-ignore
      this._activateEntityTree(entity);
    }
  }

  start(autoTick = false) {
    if (this._isRunning) throw new Error('Engine is already running');
    this._isRunning = true;
    Engine.current = this;

    this._pluginMnager.installAll(this);

    this._activateEntityTree(this.root);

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

    this.onReadySignal.emit();
  }

  tick(mockDeltaTime?) {
    // 设置上下文
    Engine.current = this;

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

    //- 广播tick
    this.onPreTickSignal.emit(deltaTime);

    this._services.forEach((service) => {
      service.onTick?.(deltaTime, this);
    });
    if (this._needUpdateTickable) {
      this._needUpdateTickable = false;
      this._tickables = scanTickabes(this.root);
    }

    this.onTickSignal.emit(deltaTime);
    this._tickables.forEach((e) => e.onTick?.(deltaTime));
    this.onPostTickSignal.emit(deltaTime);
  }

  dispose() {
    this._pluginMnager.uninstallAll(this);
    this._services.forEach((service) => {
      dispose(service);
    });
    this._services.clear();
    SceneGraphWalker.traversePostOrder(this.root, (entity) => {
      // @ts-ignore
      dispose(entity);
    });
  }

  registerService(name, service) {
    if (this._services.has(name)) {
      throw new Error(`Service <<${name}>> already exists`);
    }
    this._services.set(name, service);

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
    return this.getServiceByClass(cls) !== null;
  }

  /**
   * 从目标节点开始唤醒树上所有Entity
   */
  private _activateEntityTree(root: Object3D) {
    Engine.current = this;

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
      if (this._initedEntity.has(entity)) return;

      this._initedEntity.add(entity);
      entity.onInit?.(entity.userData?.initData);
    });

    // 广播 start
    entityList.forEach((entity) => {
      if (!isEntity(entity)) return;
      if (this._startedEntity.has(entity)) return;

      this._startedEntity.add(entity);
      entity.onStart?.();
      entity.getComponents().forEach((component) => {
        component.onStart?.();
      });
      entity._started = true;

      this.onEntityActivateSignal.emit(entity);
    });
  }
}

/**
 * 遍历场景树收集可执行对象
 * */
function scanTickabes(root: Object3D) {
  let result = new Set<Tickable>();

  SceneGraphWalker.traversePreOrder(root, (item) => {
    if (isEntity(item)) {
      let entity = item as Entity;
      if (isTickable(entity)) {
        result.add(entity);
      }
      for (let component of entity.getComponents()) {
        if (isTickable(component)) {
          result.add(component);
        }
      }
    }
  });
  return result;
}
