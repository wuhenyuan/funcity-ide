import { Engine } from './engine';

interface ServiceOptions {
  preLoad?: boolean;
}

/**
 * 服务基类
 */
export class Service {
  onInit?(engine: Engine): void | Promise<void>;
  onStart?(engine: Engine): void;
  onTick?(deltaTime: number, engine: Engine): void;
  dispose?(): void;
}

export type ServiceLike = Service | (() => Service);

/**
 * 验证服务名称和工厂函数
 */
function _validateNameAndFactory(name: any, serviceFactory: any): void {
  if (!name || typeof name !== 'string') {
    throw new Error(`服务名称必须是非空字符串`);
  }
  if (typeof serviceFactory !== 'function') {
    throw new Error(`服务工厂必须是一个函数`);
  }
}

/**
 * 创建并注册服务
 */
function _createAndRegisterService<T extends Service>(
  engine: Engine,
  name: string,
  serviceFactory: (engine: Engine) => T
): T {
  const service = serviceFactory(engine);
  if (!service) {
    throw new Error(`服务工厂 '${name}' 返回了 null 或 undefined`);
  }
  engine.registerService(name, service);
  return service;
}

/**
 * 确保服务已准备好
 */
function _ensureServiceIsReady<T extends Service>(
  engine: Engine,
  name: string,
  serviceFactory: (engine: Engine) => T
): T {
  if (!engine.hasServiceByName(name)) {
    return _createAndRegisterService(engine, name, serviceFactory);
  }
  return engine.getService(name) as T;
}

/**
 * 定义服务
 */
export function defineService<T extends Service | {}>(
  name: string,
  serviceFactory: (engine: Engine) => T,
  options: ServiceOptions = {}
): () => T {
  _validateNameAndFactory(name, serviceFactory);
  const { preLoad = false } = options;

  // 提前加载服务
  if (preLoad) {
    const handlePreLoad = (engine: Engine) => {
      if (!engine.hasServiceByName(name)) {
        _createAndRegisterService(engine, name, serviceFactory);
      }
    };

    if (Engine.current) {
      handlePreLoad(Engine.current);
    } else {
      Engine.onContextEngineReady.addOnce(handlePreLoad);
    }
  }

  // 返回 useService 钩子
  return function useService(): T {
    if (!Engine.current) {
      throw new Error(`引擎未初始化。必须在引擎上下文中调用 useService。`);
    }
    return _ensureServiceIsReady(Engine.current, name, serviceFactory);
  };
}
