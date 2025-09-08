export class LoadingMonitor {
  getProgress() {
    return 1;
  }

  reportProgress(id, progress, info = {}) {
    console.log(`${id} progress: ${progress}`);
  }
}
