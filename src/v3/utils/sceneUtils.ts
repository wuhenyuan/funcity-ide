import { Object3D } from 'three';
import { SceneGraphWalker } from './sceneWalker';

export function makeSceneDirty(
  changedEntity: Object3D,
  type: 'enter' | 'leave',
  startNode?: Object3D
) {
  if (!type) throw new Error('type is required');
  const bubbleStartNode = startNode || changedEntity;

  SceneGraphWalker.bubble(bubbleStartNode, (obj) => {
    // @ts-ignore
    obj.dispatchEvent({ type: '_sceneDirty', entity: changedEntity, dirtyType: type });
  });
}

export function watchSceneDirty(
  entity: Object3D,
  callback: (entity: Object3D, type: 'enter' | 'leave') => void
) {
  let handle = (event) => {
    callback(event.entity, event.dirtyType || 'enter');
  };

  let cancel = () => {
    // @ts-ignore
    entity.removeEventListener('_sceneDirty', handle);
  };

  // @ts-ignore
  entity.addEventListener('_sceneDirty', handle);

  return cancel;
}
