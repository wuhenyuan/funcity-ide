import { Object3D } from 'three';
import { getClassName, getObjClassName, setClassName } from './classDB';
import { EntityComponent } from './component';
import { makeSceneDirty } from '../utils/sceneUtils';
import { Engine } from './engine';

export class Entity extends Object3D {
  private _components = [] as EntityComponent[];
  private _componentsDirty = true;
  private _componentsCache: Record<string, EntityComponent>;
  _engine: Engine | null = null;

  readonly isEntity = true;
  static {
    setClassName(Entity, 'Entity');
  }

  getEngine() {
    return this._engine;
  }
  static?: boolean | undefined;

  tags = new Set<string>();

  constructor() {
    super();
    this.addEventListener('added', this._onAdd);
  }

  // 抽象生命周期函数
  onStart?();
  onTick?(deltaTime: number);
  onDispose?();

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

  getComponents() {
    return this._components;
  }

  getComponentByName(name: string) {
    return this._components.find((e) => getClassName(e) == name);
  }

  getComponentByClass<T extends typeof EntityComponent>(cls: T) {
    return this._components.find((e) => e instanceof cls) as InstanceType<T>;
  }

  addComponent(...components: EntityComponent[]) {
    for (let component of components) {
      if (component.entity) {
        throw new Error('Component already has an entity');
      }

      component.entity = this;
      this._components.push(component);
    }

    if (this._engine) {
      components.forEach((component) => {
        component.onStart?.call(component);
      });
    }
    makeSceneDirty(this);
  }

  removeComponent(component: EntityComponent) {
    this._components = this._components.filter((e) => e != component);
    this._componentsDirty = true;

    component.entity = null;
    component.isDisposed = true;
    component.onDispose?.();
  }

  dispose() {
    this.onDispose?.();
    this._dispose();
  }

  _dispose() {
    this.removeEventListener('added', this._onAdd);
    this._components.forEach((c) => this.removeComponent(c));
    this.removeFromParent();
  }

  _onAdd() {
    makeSceneDirty(this);
  }
}
