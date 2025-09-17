import { LoadingTrackerService } from './core/loader/loadingProgressTracker'

export function createEngineDefaultServices(viewer) {
  return [new LoadingTrackerService()];
}
