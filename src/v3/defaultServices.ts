import { loadingTracker } from './core/loadingTracker/loadingProgressTracker'

export function createEngineDefaultServices(viewer) {
  return [loadingTracker];
}
