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

export function getClassnameByType(layerType: string, subType?: string): string {
  // 去除首尾空格并转小写
  const base = layerType?.trim().toLowerCase();
  const sub = subType?.trim().toLowerCase();

  // 如果 subType 存在且非空，再拼接
  return sub ? `${base}-${sub}` : base;
}

export function generateRandom(): string {
  return Math.random().toString(16).slice(2);
}

export function deepMerge(target: any, source: any) {
  for (const key in source) {
    const srcVal = source[key];
    const tgtVal = target[key];

    // ------------ 数组合并逻辑 ------------
    if (Array.isArray(srcVal) && Array.isArray(tgtVal)) {
      const mergedArray = [...tgtVal];

      srcVal.forEach((srcItem) => {
        if (typeof srcItem === 'object' && srcItem !== null) {
          // 匹配规则：id -> name -> 无法匹配则 always new
          const matchIndex = mergedArray.findIndex(
            (tgtItem) =>
              tgtItem &&
              typeof tgtItem === 'object' &&
              ((srcItem.id !== undefined && tgtItem.id === srcItem.id) ||
                (srcItem.name !== undefined && tgtItem.name === srcItem.name))
          );

          if (matchIndex !== -1) {
            // 找到 → 合并
            mergedArray[matchIndex] = deepMerge({ ...mergedArray[matchIndex] }, srcItem);
          } else {
            // 未找到 → 追加
            mergedArray.push(srcItem);
          }
        } else {
          // 基本类型 → 不重复添加
          if (!mergedArray.includes(srcItem)) {
            mergedArray.push(srcItem);
          }
        }
      });

      target[key] = mergedArray;
      continue;
    }

    // ------------ 对象递归逻辑 ------------
    if (
      srcVal &&
      typeof srcVal === 'object' &&
      !Array.isArray(srcVal) &&
      typeof tgtVal === 'object' &&
      tgtVal !== null &&
      !Array.isArray(tgtVal)
    ) {
      deepMerge(tgtVal, srcVal);
    } else {
      // ------------ 基本类型直接覆盖 / 添加 ------------
      target[key] = srcVal;
    }
  }

  return target;
}
