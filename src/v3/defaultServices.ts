import { LoadingTrackerService } from './core/loader/loadingProgressTracker';
import { Service } from './core/service';

export function createEngineDefaultServices(viewer) {
  return [new LoadingTrackerService()];
}
