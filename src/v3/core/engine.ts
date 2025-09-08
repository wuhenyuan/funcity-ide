import 'reflect-metadata';
import { Mesh, Object3D, Scene } from 'three';
import { SceneGraphWalker } from '../utils/sceneWalker';
import { Entity } from './entity';
import { watchSceneDirty } from '../utils/sceneUtils';
import { SceneContext } from './sceneContext';
import { Service } from './service';
import { isEntity } from '../utils/entityUtils';
import { getClassName } from './classDB';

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
  private _tickables: Set<Tickable> = new Set();
  private _scene: Scene | null = null;
  private _needUpdateTickable = true;

  get currentTime() {
    return this._currentTime;
  }

  timeScale = 1;

  attachToScene(scene, { autoTickFromScene = true } = {}) {
    this._scene = scene;

    if (autoTickFromScene) {
      let tickProxyMesh = new Mesh();
      tickProxyMesh.onBeforeRender = () => {
        if (this._isRunning) {
          this.tick();
        }
      };
    }

    this._setupEntity(scene);
    SceneContext.provide(scene, 'engine', this);
    watchSceneDirty(scene, (obj) => {
      this._onObjectAdded(obj);
      this._needUpdateTickable = true;
    });
  }

  private _onObjectAdded(entity: Object3D) {
    if (isEntity(entity)) {
      // @ts-ignore
      this._setupEntity(entity);
    }
  }

  start() {
    if (this._isRunning) throw new Error('Engine is already running');
    this._lastTime = performance.now();

    this._services.forEach((service) => {
      service.onStart?.(this);
    });
    this._isRunning = true;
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

  tick(mockDeltaTime?) {
    let now = performance.now();
    let deltaTime = performance.now() - this._lastTime;

    if (mockDeltaTime) {
      deltaTime = mockDeltaTime;
    }

    this._lastTime = now;
    this._currentTime += deltaTime;

    this._services.forEach((service) => {
      service.onTick?.(deltaTime, this);
    });

    if (this._scene && this._needUpdateTickable) {
      this._tickables = scanTickabes(this._scene);
    }

    this._tickables.forEach((e) => e.onTick?.(deltaTime));
  }

  dispose() {
    this._services.forEach((service) => {
      service.onDispose?.(this);
    });
    this._services.clear();
    if (this._scene) {
      SceneGraphWalker.traversePostOrder(this._scene, (node) => {
        // @ts-ignore
        node.dispose?.();
      });
    }
  }

  private _setupEntity(entity: Entity) {
    SceneGraphWalker.traversePreOrder(entity, (e) => {
      if (!entity.isEntity) return;
      entity._engine = this;
    });

    SceneGraphWalker.traversePreOrder(entity, (e) => {
      if (!entity.isEntity) return;
      if (this._startedEntity.has(entity)) return false; // 返回false则停止遍历该分支

      this._startedEntity.add(entity);
      entity.onStart?.();
      entity.getComponents().forEach((com) => {
        com.onStart?.();
      });
    });
  }
}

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

