import { Map } from 'maptalks-gl';
import { defineEnginePlugin, Engine, getEngine } from '../engine';
import { SceneContext } from '../sceneContext';

export const maptalksPlugin = defineEnginePlugin(({ map }) => {
  return {
    install(engine) {
      SceneContext.provide(engine.root, 'maptalks:map', map);
    }
  };
});

export function useMaptalks(entity?) {
  return SceneContext.get(getEngine(entity).root, 'maptalks:map') as Map;
}
