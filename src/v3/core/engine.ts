/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2025-11-26 20:38:48
 * @LastEditors: hebaodan 2936408361@qq.com
 * @LastEditTime: 2025-12-10 11:05:33
 * @FilePath: \funcity-ide\src\v3\core\engine.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import 'reflect-metadata';
import { Object3D } from 'three';
import { getClassName } from './classDB';
import { EntityComponent } from './component';
import { dispose, own, ownBy } from './disposable';
import { Entity } from './entity';
import { EntityComponentObserver, EntitysObserver } from './entityComponentObserver';
import { Plugin, PluginManager } from './plugin';
import { definePluginFactory } from './plugin';
import { SceneContext } from './sceneContext';
import { Service } from './service';
import { Signal } from './signal';
import { setTickGroup, Ticker } from './ticker';
import { CommandManager } from './command/CommandManager';
import { defaultCommands } from './command/defaultCommands';
import { CommandDefinition } from './command/types';
import { resourceLoader } from './resource/resourceLoader';
import { useLoadingTrackerService } from './plugins';

function isEntity(obj) {
  return Entity.isEntity(obj);
}

export const defineEnginePlugin = definePluginFactory<Engine>();

function isTickable(obj: any): obj is import('./ticker').Tickable {
  return typeof obj?.onTick === 'function';
}

export class Engine {
  static current: Engine | null = null;
  static onContextEngineReady = new Signal(Engine);

  static setContextEngine(engine: Engine) {
    if (Engine.current == engine) return;
    if (!engine) return;

    Engine.current = engine;
    Engine.onContextEngineReady.emit(engine);
  }

  private _isStarted = false;
  private _lastTime = 0;
  private _currentTime = 0;
  private _services = new Map<string, Service>();
  private _isRunning = false;
  private _root: Object3D = new Object3D();
  private _frameCount = 0;
  private _needActivateList: Entity[] = [];
  private _sceneObserver: EntityComponentObserver;
  private _pluginManager = new PluginManager<Engine>();
  public _commandManager: CommandManager;

  // 添加 ticker 实例
  public timeScale = 1;
  public userData = {} as Record<string, any>;
  public readonly ticker = new Ticker();

  // #region 信号
  /** 引擎就绪信号 - 当引擎启动完成时触发 */
  public readonly onStartedSignal = new Signal();

  /** 预更新信号 - 在每帧更新前触发，参数为时间间隔(毫秒) */
  public readonly onReadySignal = new Signal();
  public readonly onPreTickSignal = new Signal<number>();

  /** 后更新信号 - 在每帧更新后触发，参数为时间间隔(毫秒) */
  public readonly onPostTickSignal = new Signal<number>();

  /** 实体初始化信号 - 当实体初始化完成时触发 */
  public readonly onEntityInitedSignal = new Signal<Entity>();

  /** 实体启动信号 - 当实体启动完成时触发 */
  public readonly onEntityStartedSignal = new Signal<Entity>();

  /** 实体添加信号 - 当实体被添加到场景时触发 */
  public readonly onEntityAddedSignal = new Signal<Entity>();

  /** 实体移除信号 - 当实体从场景中移除时触发 */
  public readonly onEntityRemovedSignal = new Signal<Entity>();

  /** 组件添加信号 - 当组件被添加到实体时触发，参数为[实体, 组件] */
  public readonly onComponentAdded = new Signal<[Entity, EntityComponent]>();

  /** 组件移除信号 - 当组件从实体移除时触发，参数为[实体, 组件] */
  public readonly onComponentRemoved = new Signal<[Entity, EntityComponent]>();

  /** 引擎销毁信号 - 当引擎被销毁时触发 */
  public readonly onDisposeSignal = new Signal();

  /** 服务添加信号 - 当服务被添加时触发 */
  public readonly onServiceAddedSignal = new Signal<Service>();

  _initSignals() {
    const traceOwn = ownBy(this);
    traceOwn(this.onStartedSignal);
    traceOwn(this.onPreTickSignal);
    traceOwn(this.onPostTickSignal);
    traceOwn(this.onEntityInitedSignal);
    traceOwn(this.onEntityStartedSignal);
    traceOwn(this.onEntityAddedSignal);
    traceOwn(this.onEntityRemovedSignal);
    traceOwn(this.onComponentAdded);
    traceOwn(this.onDisposeSignal);
  }
  // #endregion

  get currentTime() {
    return this._currentTime;
  }

  get root() {
    return this._root;
  }

  get frameId() {
    return this._frameCount;
  }

  get isStarted() {
    return this._isStarted;
  }

  constructor(root?: Object3D) {
    if (!root) {
      root = new Object3D();
    }

    // 追踪所有信号,在销毁的时期进行清理
    this._initSignals();
    this._initTicker();
    this._initEntityComponentObserver(root);

    this.setRoot(root);
    Engine.setContextEngine(this);
    this._commandManager = new CommandManager(this); // Initialize command manager
  }

  private _initTicker() {
    this.ticker.onPreTickSignal.add((dt) => this.onPreTickSignal.emit(dt));
    this.ticker.onPostTickSignal.add((dt) => this.onPostTickSignal.emit(dt));
    own(this, this.ticker);
  }

  private _initEntityComponentObserver(root) {
    this._sceneObserver = new EntityComponentObserver(root);
    this._sceneObserver.onEntityEnter.add((entity) => this._handleEntityEnter(entity));
    this._sceneObserver.onEntityLeave.add((entity) => this._handleEntityLeave(entity));
    this._sceneObserver.onComponentEnter.add(([e, c]) => this._handleComponentEnter(e, c));
    this._sceneObserver.onComponentLeave.add(([e, c]) => this._handleComponentLeave(e, c));
  }

  use(plugin: Plugin<Engine>) {
    return this._pluginManager.use(plugin);
  }

  get pluginsManager() {
    return this._pluginManager;
  }

  get context() {
    // @ts-ignore
    return this.root.metadata.__Context__;
  }

  async start(autoTick = true) {
    if (this._isRunning) throw new Error('Engine is already running');

    this._isRunning = true;

    Engine.setContextEngine(this);

    await this._pluginManager.installAll(this);

    // 安装插件后注册默认命令
    this._commandManager.registerBatch(defaultCommands);

    this._lastTime = performance.now(); // 初始化时间, 用于第一次tick
    let initPromises: Promise<any>[] = [];
    this._services.forEach((service) => {
      if (service.onInit) {
        initPromises.push(service.onInit(this) || Promise.resolve());
      }
    });
    await Promise.all(initPromises);

    // 激活场景中所有已存在的实体
    // const existingEntities: Entity[] = [];
    // this._sceneObserver.forEachEntity((entity) => existingEntities.push(entity));
    const existingEntities = this._needActivateList;
    this._needActivateList = [];
    await this._activateEntityListAsync(existingEntities);

    this._services.forEach((service) => {
      service.onStart?.(this);
      if (isTickable(service)) {
        this.ticker.add(service);
      }
    });

    if (autoTick) {
      const animation = () => {
        this.tick();
        if (this._isRunning) {
          requestAnimationFrame(animation);
        }
      };
      animation();
    }

    this._isStarted = true;
    this.onStartedSignal.emit();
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
    if (this._needActivateList.length > 0) {
      this._activateEntityList(this._needActivateList);
      this._needActivateList.length = 0;
    }

    // Ticker 会自动触发 onPreTickSignal 和 onPostTickSignal
    this.ticker.tick(deltaTime);
  }

  // #region dispose
  dispose() {
    // 销毁观察者
    this._sceneObserver.dispose();
    this._pluginManager.uninstallAll(this);
    dispose(this._commandManager); // Dispose command manager

    this._disposeServices();
    this._disposeEntities(); // 应该销毁吗?
    if (Engine.current == this) Engine.setContextEngine(null);
  }

  registerCommand(command: CommandDefinition[] | CommandDefinition) {
    if (Array.isArray(command)) {
      return this._commandManager.registerBatch(command);
    } else {
      this._commandManager.register(command);
    }
  }

  _disposeServices() {
    this._services.forEach((service) => {
      dispose(service);
    });
    this._services.clear();
  }

  _disposeEntities() {
    this._sceneObserver.forEachEntity((entity) => {
      dispose(entity);
    });
  }
  // #endregion

  // #region service
  registerService(name: string, service: Service) {
    if (this._services.has(name)) {
      throw new Error(`Service <<${name}>> already exists`);
    }
    this._services.set(name, service);

    const setupService = async () => {
      await service.onInit?.(this);
      service.onStart?.(this);
      if (isTickable(service)) {
        this.ticker.add(service);
      }
    };

    if (this._isStarted) {
      setupService().then(() => {
        this.onServiceAddedSignal.emit(service);
      });
    }
  }

  getService<T extends Service>(name: string) {
    if (!this._services.has(name)) {
      console.warn(`Service <<${name}>> not found`);
    }
    return this._services.get(name) as T;
  }

  getOrCreateService<T extends typeof Service>(cls: T) {
    const name = getClassName(cls);
    if (!this.getService(name)) {
      // @ts-ignore
      this.registerService(name, new cls());
    }
    return this.getService(name) as InstanceType<T>;
  }

  getServiceByClass<T extends typeof Service>(cls: T) {
    for (const [name, service] of this._services) {
      if (service instanceof cls) {
        return service as InstanceType<T>;
      }
    }
    return null;
  }

  hasService<T extends typeof Service>(cls: T) {
    return !!this.getServiceByClass(cls);
  }

  hasServiceByName(name: string) {
    return !!this._services.has(name);
  }
  // #endregion

  observeEntitys(observer: EntitysObserver) {
    // 转发到 EntityComponentObserver 实现
    return this._sceneObserver.observeEntitys(observer);
  }

  /**
   * 遍历当前场景树中的所有实体
   */
  forEachEntity(callback: (entity: Entity) => void): void {
    this._sceneObserver.forEachEntity(callback);
  }

  /**
   * 重设引擎的根节点 (root)。
   *
   * 默认情况下，此方法会将旧根节点的所有子对象迁移到新根节点，
   * 以防止因延迟设置根节点导致的实体丢失问题。
   *
   * @param root 新的根节点对象
   * @param options 配置选项
   * @param options.migrateChildren 是否迁移旧根节点的子对象，默认为 true
   */
  public setRoot(root: Object3D, options?: { migrateChildren?: boolean }) {
    const migrateChildren = options?.migrateChildren ?? true;

    // 如果需要迁移子节点，且旧根节点存在且不是新根节点
    if (migrateChildren && this._root && this._root !== root) {
      // 复制 children 数组以避免在遍历过程中修改
      const childrenToMove = [...this._root.children];
      childrenToMove.forEach((child) => root.add(child));
    }

    // 移动旧 root 的所有上下文到新 root
    if (this._root) {
      SceneContext.move(this._root, root);
    }
    this._root = root;

    SceneContext.provide(root, 'engine', this);

    // 通知观察者更新根节点
    this._sceneObserver.setRoot(root);
  }

  private _handleEntityEnter(obj: Entity) {
    obj._engine = this;
    this.onEntityAddedSignal.emit(obj);

    // 收集 tickable
    if (isTickable(obj)) this.ticker.add(obj);

    // 处理动态添加的 Entity 的激活 (onInit 和 onStart)
    this._needActivateList.push(obj);
  }

  private _handleComponentEnter(entity: Entity, component: EntityComponent) {
    // 确保组件的 engine 属性被设置
    component.engine = this;

    // 添加到 ticker
    if (isTickable(component)) {
      this.ticker.add(component);
    }

    // 发送组件进入信号
    this.onComponentAdded.emit([entity, component]);
  }

  private _handleComponentLeave(entity: Entity, component: EntityComponent) {
    // 从 ticker 移除
    if (isTickable(component)) {
      this.ticker.remove(component);
    }
  }

  private _handleEntityLeave(obj: Entity) {
    if (isTickable(obj)) this.ticker.remove(obj);
    obj.getComponents();

    this.onEntityRemovedSignal.emit(obj);
  }

  /**
   * 批量激活实体列表，先统一调用 onInit，再统一调用 onStart
   * @param entities 需要激活的实体列表
   */
  private _activateEntityList(entities: Entity[]) {
    Engine.setContextEngine(this);

    // 广播 init
    entities.forEach((entity) => {
      if (entity._inited) return;

      entity.onInit?.(entity.userData?.__initData__);
      entity.getComponents().forEach((component) => {
        component.onInit?.();
      });

      entity._inited = true;
      this.onEntityInitedSignal.emit(entity);
    });

    // 广播 start
    entities.forEach((entity) => {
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
  private async _activateEntityListAsync(entities: Entity[]) {
    Engine.setContextEngine(this);

    // 第一阶段：批量执行所有实体的 onInit 方法
    const initPromises = entities.map(async (entity) => {
      if (entity._inited) return;

      // 执行实体的 onInit
      if (entity.onInit) {
        await entity.onInit(entity.userData?.__initData__);
      }

      // 执行所有组件的 onInit
      const componentInitPromises = entity.getComponents().map(async (component) => {
        if (component.onInit) {
          await component.onInit();
        }
      });
      await Promise.all(componentInitPromises);

      // 标记为已初始化并发送信号
      entity._inited = true;
      this.onEntityInitedSignal.emit(entity);
    });

    // 等待所有 onInit 完成
    await Promise.all(initPromises);

    // 第二阶段：批量执行所有实体的 onStart 方法
    const startPromises = entities.map(async (entity) => {
      if (entity._started) return;

      // 执行实体的 onStart
      if (entity.onStart) {
        await entity.onStart();
      }

      // 执行所有组件的 onStart
      const componentStartPromises = entity.getComponents().map(async (component) => {
        if (component.onStart) {
          await component.onStart();
        }
      });
      await Promise.all(componentStartPromises);

      // 标记为已启动并发送信号
      entity._started = true;
      this.onEntityStartedSignal.emit(entity);
      entity.onStarted.emit();
    });

    // 等待所有 onStart 完成
    await Promise.all(startPromises);
  }

  get command() {
    return this._commandManager.getProxy();
  }

  getEntityById(entityId: string | number): Entity | undefined {
    let foundEntity: Entity | undefined = undefined;
    this.forEachEntity((entity) => {
      if (entity.userData.id === Number(entityId)) {
        foundEntity = entity;
        return false;
      }
    });
    return foundEntity;
  }
}

export function useEngine(entity?: Entity) {
  return entity ? entity.getEngine()! : Engine.current!;
}
