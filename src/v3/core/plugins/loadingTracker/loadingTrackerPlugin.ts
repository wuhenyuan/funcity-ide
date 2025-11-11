import { resourceLoader } from '../../resource/resourceLoader';
import { defineEnginePlugin } from '../../engine';

export const loadingTrackerPlugin = defineEnginePlugin((baseUrl = '') => {
  resourceLoader.setBaseUrl(baseUrl);
  return {
    name: 'loadingTrackerPlugin',
    install(engine) {}
  };
});
