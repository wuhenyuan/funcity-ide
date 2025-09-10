import 'reflect-metadata';
import { BufferGeometry, Mesh, MeshBasicMaterial, Object3D } from 'three';
import { isEntity } from '../utils/entityUtils';
import { watchSceneDirty } from '../utils/sceneUtils';
import { SceneGraphWalker } from '../utils/sceneWalker';
import { getClassName } from './classDB';
import { Entity } from './entity';
import { SceneContext } from './sceneContext';
import { Service } from './service';
import { Signal } from './signal';
import { own } from './disposable';

type Tickable = { onTick(any) };

function isTickable(obj: any): obj is Tickable {
  return typeof obj?.onTick === 'function';
}

export class Engine {
  private _lastTime = 0;
  private _currentTime = 0;
  private _services = new Map<string, Service>();
  private _isRunning = false;
  private _startedEntity = new WeakSet();
  private _initedEntity = new WeakSet();
  private _tickables: Set<Tickable> = new Set();
  private _world: Object3D = new Object3D();
  private _needUpdateTickable = true;

  public timeScale = 1;
  public readonly onTickSignal = new Signal<number>();

  get currentTime() {
    return this._currentTime;
  }

  get world() {
    return this._world;
  }

  get root() {
    return this._world.parent ?? this._world;
  }

  addToScene(scene) {
    scene.add(this.world);

    this._setupEntity(scene);
    SceneContext.provide(scene, 'engine', this);

    const unwatch = watchSceneDirty(scene, (obj) => {
      this._onObjectEnterTree(obj);
      this._needUpdateTickable = true;
    });

    own(this, unwatch);
  }

  private _onObjectEnterTree(entity: Object3D) {
    // 注意, 这个函数只是在树中添加entity的时候调用, 本质是 makeSceneDirty(entity)
    if (isEntity(entity)) {
      // @ts-ignore
      this._setupEntity(entity);
    }
  }

  start(autoTick = false) {
    if (this._isRunning) throw new Error('Engine is already running');
    this._isRunning = true;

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
  }

  tick(mockDeltaTime?) {
    let now = performance.now();
    let deltaTime = performance.now() - this._lastTime;

    if (mockDeltaTime) {
      deltaTime = mockDeltaTime;
    }

    this._lastTime = now;
    this._currentTime += deltaTime;

    this.onTickSignal.emit(deltaTime);
    this._services.forEach((service) => {
      service.onTick?.(deltaTime, this);
    });

    if (this._needUpdateTickable) {
      this._needUpdateTickable = false;
      this._tickables = scanTickabes(this.root);
    }

    this._tickables.forEach((e) => e.onTick?.(deltaTime));
  }

  dispose() {
    this._services.forEach((service) => {
      service.onDispose?.(this);
    });
    this._services.clear();
    SceneGraphWalker.traversePostOrder(this.root, (entity) => {
      // @ts-ignore
      entity.dispose?.();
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

  private _setupEntity(root: Entity) {
    const entityList = [root];

    SceneGraphWalker.traversePreOrder(root, (obj) => {
      if (!isEntity(obj)) return;
      // @ts-ignore
      obj._engine = this;
      entityList.push(obj as Entity);
    });

    entityList.forEach((entity) => {
      if (!isEntity(entity)) return;
      if (this._initedEntity.has(entity)) return;

      this._initedEntity.add(entity);
      entity.onInit?.(entity.userData?.initData);
    });

    entityList.forEach((entity) => {
      if (!isEntity(entity)) return;
      if (this._startedEntity.has(entity)) return;

      this._startedEntity.add(entity);
      entity.onStart?.();
      entity.getComponents().forEach((component) => {
        component.onStart?.();
      });
    });

    // SceneGraphWalker.traversePreOrder(root, (obj) => {
    //   if (!isEntity(obj)) return;
    //   if (this._startedEntity.has(obj)) return false; // 返回false则停止遍历该分支
    //   let current = obj as Entity;

    //   this._startedEntity.add(current);
    //   current.onStart?.();
    //   current.getComponents().forEach((component) => {
    //     component.onStart?.();
    //   });
    // });
  }
}

function scanTickabes(root: Object3D) {
  let result = new Set<Tickable>();

  // 遍历场景树收集可执行对象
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
