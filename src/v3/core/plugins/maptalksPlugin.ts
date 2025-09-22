import { Map } from 'maptalks-gl';
import { defineEnginePlugin, Engine } from '../engine';
import { SceneContext } from '../sceneContext';

export const maptalksPlugin = defineEnginePlugin(({ map }) => {
  return {
    install(engine) {
      SceneContext.provide(engine.root, 'maptalks:map', map);

      // engine.registerService()
    }
  };
});

export function useMaptalks() {
  return SceneContext.get(Engine.current?.root, 'maptalks:map') as Map;
}
