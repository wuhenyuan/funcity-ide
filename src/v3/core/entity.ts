import { Object3D, Box3 } from 'three';
import { makeSceneDirty } from '../utils/sceneUtils';
import { getClassName, getObjClassName, setClassName } from './classDB';
import { EntityComponent } from './component';
import { Engine } from './engine';
import { Signal } from './signal';
import { ILifeCycle } from './lifeCycle';

type ComponentClass = new (...any) => EntityComponent;

/**
 * Entity 类是场景中所有实体的基类。
 * 它继承自 Object3D，因此具有三维对象的所有特性，
 * 并在此基础上增加了组件系统、标签系统以及生命周期管理等功能。
 *
 * @example
 * const entity = new Entity();
 * entity.addComponent(new MyComponent());
 */
export class Entity extends Object3D implements ILifeCycle {
  // 静态代码块
  static {
    setClassName(Entity, 'Entity');
  }

  // 静态方法
  static isEntity(obj) {
    return obj instanceof Entity;
  }

  // 静态属性
  static?: boolean | undefined;

  // 实体标识
  readonly isEntity = true;

  // 状态管理
  private _components = [] as EntityComponent[];
  private _componentsDirty = true;
  private _componentsCache: Record<string, EntityComponent>;
  _engine: Engine | null = null;
  _started = false;
  _inited = false;

  private _cachedParent: Object3D | null = null;

  // 标签系统
  // 改用 useTags() 来使用标签系统
  // tags = new Set<string>();

  // 事件和Promise
  public readonly onStarted = new Signal();
  public readonly onComponentAdded = new Signal<EntityComponent>();
  public readonly onComponentRemoved = new Signal<EntityComponent>();
  public readonly startedPromise = new Promise((resolve) => {
    if (this.isStarted) {
      resolve(this);
    } else {
      this.onStarted.addOnce(() => resolve(this));
    }
  });

  constructor() {
    super();
    this.addEventListener('added', this._onAdd);
    this.addEventListener('removed', this._onRemove);
  }

  get isStarted() {
    return this._started;
  }

  get components(): Record<string, EntityComponent> {
    if (this._componentsDirty) {
      this._componentsDirty = false;
      this._componentsCache = this._components.reduce((obj, component, index) => {
        const className = getObjClassName(component);
        if (className) {
          obj[className] = component;
        } else {
          console.warn(`这个↓ Component 没有定义类名，请使用 setClassName 方法定义类名`);
          console.warn(component);
          obj['noNameComponent_' + index] = component;
        }
        return obj;
      }, {} as Record<string, EntityComponent>);
    }
    return this._componentsCache;
  }

  // 抽象生命周期函数
  /** 初始化和序列化后调用, 此时engine可用 */
  onInit?(jsonData: any);
  /** 添加到场景后调用 */
  onStart?();
  /** 每帧调用 */
  onTick?(deltaTime: number);
  /** 销毁时调用 */
  onDispose?();
  /** 序列化保存时调用,需要返回一个序列化数据. 反序列化的时候会传入到onInit 中 */
  onSave?();

  getEngine() {
    return this._engine || Engine.current;
  }

  getComponents() {
    return this._components ?? [];
  }

  public getComponent(name: string): EntityComponent | undefined;
  public getComponent<T extends ComponentClass>(componentClass: T): InstanceType<T>;
  getComponent(arg1) {
    if (typeof arg1 == 'string') {
      return this.getComponentByName(arg1);
    } else {
      return this.getComponentByClass(arg1);
    }
  }
  /** getComponent 的别名 */
  $ = this.getComponent;

  getComponentByName(name: string) {
    return this._components.find((e) => getClassName(e) == name);
  }

  getComponentByClass<T extends ComponentClass>(cls: T) {
    return this._components.find((e) => e instanceof cls) as InstanceType<T>;
  }

  /** 推荐 ensure 作为此方法的简写别名 */
  getOrCreateComponent<T extends ComponentClass>(cls: T, ...args) {
    let component = this.getComponentByClass(cls);
    if (!component) {
      // @ts-ignore
      component = new cls(...args);
      this.addComponent(component);
    }
    return component;
  }
  /** getOrCreateComponent 的别名 */
  ensure = this.getOrCreateComponent;

  hasComponent(cls: ComponentClass) {
    return this.getComponentByClass(cls) !== undefined;
  }

  addComponent(...components: EntityComponent[]) {
    for (let component of components) {
      if (component.entity) {
        throw new Error(`Component ${component.constructor.name} already has an entity`);
      }

      component.entity = this;
      this._components.push(component);
    }

    components.forEach((component) => {
      this.onComponentAdded.emit(component);
    });

    if (this._started) {
      components.forEach((component) => {
        component.onStart?.call(component);
      });
    }
  }

  removeComponent(component: EntityComponent) {
    this._components = this._components.filter((e) => e != component);
    this._componentsDirty = true;

    this.onComponentRemoved.emit(component);

    // @ts-ignore
    component.entity = null;
    component.isDisposed = true;
    component.onDispose?.();
  }

  getExtent() {
    const box = new Box3();
    const tempBox = new Box3();
    let hasGeometry = false;

    this.updateMatrixWorld(true);

    this.traverse((obj) => {
      // 跳过没有 geometry 的对象
      if (obj.isMesh && obj.geometry) {
        if (obj.geometry.boundingBox === null) {
          obj.geometry.computeBoundingBox();
        }

        tempBox.copy(obj.geometry.boundingBox).applyMatrix4(obj.matrixWorld);

        if (!hasGeometry) {
          box.copy(tempBox);
          hasGeometry = true;
        } else {
          box.union(tempBox);
        }
      }
    });

    return hasGeometry ? box : null;
  }

  dispose() {
    this.onDispose?.();

    this.removeEventListener('added', this._onAdd);
    this.removeEventListener('removed', this._onRemove);
    this._components.forEach((c) => this.removeComponent(c));
    this.removeFromParent();
  }

  _setInitData(data) {
    this.userData.__initData__ = data;
  }

  _getInitData() {
    return this.userData.__initData__;
  }

  _onAdd() {
    makeSceneDirty(this, 'enter');
    this._cachedParent = this.parent;
  }

  _onRemove() {
    if (this.parent === null && this._cachedParent) {
      makeSceneDirty(this, 'leave', this._cachedParent);
    } else {
      makeSceneDirty(this, 'leave');
    }
    this._cachedParent = null;
  }
}
