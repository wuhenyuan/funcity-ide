import { setClassName } from '../classDB';
import { defineServiceHook, Service } from '../service';

export class LoadingTrackerService extends Service {
  getProgress() {
    return 1;
  }
  reportProgress(id, progress, info = {}) {
    console.log(`${id} progress: ${progress}`);
  }
}
setClassName(LoadingTrackerService, 'LoadingTrackerService');

export const useLoadingTracker = defineServiceHook(LoadingTrackerService);
