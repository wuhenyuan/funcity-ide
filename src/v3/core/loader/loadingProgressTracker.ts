import { setClassName } from '../classDB';
import { defineServiceHook, Service } from '../service';

export class LoadingTracker extends Service {
  getProgress() {
    return 1;
  }
  reportProgress(id, progress, info = {}) {
    console.log(`${id} progress: ${progress}`);
  }
}
setClassName(LoadingTracker, 'LoadingTracker');

export const useLoadingTracker = defineServiceHook(LoadingTracker);
