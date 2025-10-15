import { Map } from 'maptalks-gl';
import { defineEnginePlugin, useEngine } from '../engine';
import { SceneContext } from '../sceneContext';

export const maptalksPlugin = defineEnginePlugin(({ map }) => {
  return {
    name: 'maptalksPlugin',
    install(engine) {
      SceneContext.provide(engine.root, 'maptalks:map', map);
    }
  };
});

export function useMaptalks(entity?) {
  return SceneContext.get(useEngine(entity).root, 'maptalks:map') as Map;
}
