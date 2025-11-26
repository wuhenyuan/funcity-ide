import { resourceLoader } from '../../resource/resourceLoader';
import { defineEnginePlugin, useEngine } from '../../engine';
import { SceneContext } from '../../sceneContext';
import { useLoadingTrackerService } from './loadingProgressTracker';

export const loadingTrackerPlugin = defineEnginePlugin((baseUrl = '') => {
  resourceLoader.setBaseUrl(baseUrl);

  return {
    name: 'loadingTrackerPlugin',
    install(engine) {
      SceneContext.provide(engine.root, 'load:service', useLoadingTrackerService());
    }
  };
});

export function getLoadingPorcess(entity?): any {
  return SceneContext.get(useEngine(entity).root, 'load:service').getTotalProgress();
}
