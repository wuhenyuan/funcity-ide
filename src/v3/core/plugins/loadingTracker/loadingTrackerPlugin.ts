import { defineEnginePlugin } from '../../engine'
import { LoadingTrackerService } from './loadingProgressTracker'

export const loadingTrackerPlugin = defineEnginePlugin(() => {
  return {
    install(engine) {
      engine.registerService('loadingTracker', LoadingTrackerService.instance);
    }
  };
});
