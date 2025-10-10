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
