import { Object3D } from 'three';
import { watchSceneDirty as watchTreeDirty } from '../utils/sceneUtils';
import { SceneGraphWalker } from '../utils/sceneWalker';
import { EntityComponent } from './component';
import { dispose, ownAction, ownBy } from './disposable';
import { Entity } from './entity';
import { Signal } from './signal';

export type EntitysObserver = {
  filter?: (entity: Entity) => boolean;
  added?: (entity: Entity) => void;
  removed?: (entity: Entity) => void;
};

const COMPONENT_ADDED_HANDLER = 'EnittyComponentObserver:entityComopnentAdded';
const COMPONENT_REMOVED_HANDLER = 'EnittyComponentObserver:entityComopnentRemoved';

/**
 * EntityComponentObserver 类用于观察场景中实体组件的变化。
 * 它可以监听实体的进入和离开事件，以及实体上组件的添加和移除事件。
 * 
 * @class EntityComponentObserver
 */
export class EntityComponentObserver {
  public readonly onEntityEnter = new Signal<Entity>();
  public readonly onEntityLeave = new Signal<Entity>();
  public readonly onComponentEnter = new Signal<[Entity, EntityComponent]>();
  public readonly onComponentLeave = new Signal<[Entity, EntityComponent]>();

  private _watchTreeDirtHandler: (() => void) | null = null;
  private _root: Object3D;

  constructor(root: Object3D) {
    this._root = root;

    // 追踪所有信号，在销毁时进行清理
    const traceOwn = ownBy(this);
    traceOwn(this.onEntityEnter);
    traceOwn(this.onEntityLeave);
    traceOwn(this.onComponentEnter);
    traceOwn(this.onComponentLeave);

    this.setRoot(root);
  }

  setRoot(root: Object3D) {
    // 如果存在旧的监听器，先清理
    if (this._watchTreeDirtHandler) {
      this._watchTreeDirtHandler();
      this._watchTreeDirtHandler = null;
    }

    this._root = root;

    // 创建新的监听器
    this._watchTreeDirtHandler = watchTreeDirty(root, (obj, type) => {
      this._handleSceneDirty(obj, type);
    });

    // 将清理函数与观察者生命周期绑定
    ownAction(this, this._watchTreeDirtHandler);
  }

  private _handleSceneDirty(changedRoot: Object3D, type: 'enter' | 'leave') {
    if (type === 'enter') {
      // 遍历新进入的子树
      SceneGraphWalker.traversePreOrder(changedRoot, (obj) => {
        if (!Entity.isEntity(obj)) return;

        // 监听实体组件的添加和移除事件
        const entity = obj as Entity;
        entity.userData[COMPONENT_ADDED_HANDLER] = entity.onComponentAdded.add((component) => {
          this.onComponentEnter.emit([entity, component]);
        });
        entity.userData[COMPONENT_REMOVED_HANDLER] = entity.onComponentRemoved.add((component) => {
          this.onComponentLeave.emit([entity, component]);
        });

        // 触发实体进入事件
        this.onEntityEnter.emit(entity);

        // 遍历该实体上已有的所有组件
        for (let component of entity.getComponents()) {
          this.onComponentEnter.emit([entity, component]);
        }
      });
    } else if (type === 'leave') {
      // 遍历要离开的子树
      SceneGraphWalker.traversePreOrder(changedRoot, (obj) => {
        if (!Entity.isEntity(obj)) return;

        const entity = obj as Entity;
        dispose(entity.userData[COMPONENT_ADDED_HANDLER]);
        dispose(entity.userData[COMPONENT_REMOVED_HANDLER]);

        // #TODO 我们应该在实体离开树的时候触发组件离开的事件吗? 这个还待商榷......
        // 先遍历该实体上的所有组件，触发组件离开事件(目前ticker在用,但是我有点倾向于不应该触发,语义有点不清晰)
        for (let component of entity.getComponents()) {
          this.onComponentLeave.emit([entity, component]);
        }

        // 然后触发实体离开事件
        this.onEntityLeave.emit(entity);
      });
    }
  }

  /**
   * 遍历当前场景树中的所有实体
   */
  forEachEntity(callback: (entity: Entity) => void): void {
    SceneGraphWalker.traversePreOrder(this._root, (obj) => {
      if (Entity.isEntity(obj)) {
        callback(obj as Entity);
      }
    });
  }

  observeEntitys(observer: EntitysObserver) {
    const { filter, added, removed } = observer;

    // 遍历当前所有实体
    this.forEachEntity((entity) => {
      if (filter && !filter(entity)) return;
      added?.(entity);
    });

    // 监听实体进入事件
    const enterHandler = this.onEntityEnter.add((entity) => {
      if (!Entity.isEntity(entity)) return;
      if (filter && !filter(entity)) return;
      added?.(entity);
    });

    // 监听实体离开事件
    const leaveHandler = this.onEntityLeave.add((entity) => {
      if (!Entity.isEntity(entity)) return;
      if (filter && !filter(entity)) return;
      removed?.(entity);
    });

    return {
      dispose() {
        enterHandler.dispose();
        leaveHandler.dispose();
      }
    };
  }

  dispose() {
    // 清理场景树监听
    if (this._watchTreeDirtHandler) {
      this._watchTreeDirtHandler();
      this._watchTreeDirtHandler = null;
    }
  }
}
