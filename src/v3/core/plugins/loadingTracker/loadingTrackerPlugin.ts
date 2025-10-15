import { defineEnginePlugin } from '../../engine';

export const loadingTrackerPlugin = defineEnginePlugin(() => {
  return {
    name: 'loadingTrackerPlugin',
    install(engine) {}
  };
});
