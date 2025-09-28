import { Object3D } from 'three';
import { SceneGraphWalker } from './sceneWalker';

export function makeSceneDirty(entity: Object3D, type: 'enter' | 'leave') {
  if (!type) throw new Error('type is required');
  
  SceneGraphWalker.bubble(entity, (obj) => {
    // @ts-ignore
    obj.dispatchEvent({ type: '_sceneDirty', entity: entity, dirtyType: type });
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
