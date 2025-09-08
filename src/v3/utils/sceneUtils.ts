import { Object3D } from 'three';
import { SceneGraphWalker } from './sceneWalker';

export function makeSceneDirty(entity: Object3D) {
  SceneGraphWalker.bubble(entity, (obj) => {
    // @ts-ignore
    obj.dispatchEvent({ type: '_sceneDirty', entity: entity });
  });
}

export function watchSceneDirty(entity: Object3D, callback: (entity: Object3D) => void) {
  let handle = (event) => {
    callback(event.entity);
  };

  let cancel = () => {
    // @ts-ignore
    entity.removeEventListener('_sceneDirty', handle);
  };

  // @ts-ignore
  entity.addEventListener('_sceneDirty', handle);

  return cancel;
}
