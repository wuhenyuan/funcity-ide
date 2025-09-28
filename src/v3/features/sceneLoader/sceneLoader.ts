import { classDB } from '@/v3/core/classDB';
import { Signal } from '@/v3/core/signal';

// TODO
export class SceneLoader {
  onEntityParserSignal = new Signal();
  onSceneParserSignal = new Signal();

  loadScene(jsonData) {}

  formatConfig(jsonData) {}

  _parseScene(jsonData) {}

  _parseEntity(entityData) {
    const { type, options } = entityData;
    const cls = classDB.get(type);
    if (!cls) {
      return null;
    }
    const instance = new cls();
    instance.userData ??= {};
    instance.userData.__initData__ = options;

    return instance;
  }

  static register(options) {
    const { type, cls } = options;
    classDB.set(type, cls);
  }
}

SceneLoader.register({
  type: '',
  cls: {}
});
