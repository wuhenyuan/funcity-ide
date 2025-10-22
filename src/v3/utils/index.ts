export function deferred<T = void>() {
  const _defer = {} as {
    resolve: (value: T | PromiseLike<T>) => void;
    reject: (reason?: any) => void;
    promise: Promise<T>;
  };

  let promise = new Promise<T>((res, rej) => {
    _defer.resolve = res;
    _defer.reject = rej;
  });
  _defer.promise = promise;
  return _defer;
}

export function waitCondition(condition: () => boolean, interval = 200, timeout = 30000) {
  return new Promise((resolve, reject) => {
    let intervalTimer = setInterval(() => {
      if (condition()) {
        clearInterval(intervalTimer);
        resolve(true);
      }
    }, interval);

    setTimeout(() => {
      clearInterval(intervalTimer);
      reject(new Error('timeout'));
    }, timeout);
  });
}
