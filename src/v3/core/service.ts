import { Engine } from './engine';

export class Service {
  onStart?(engine: Engine);
  onTick?(deltaTime: number, engine: Engine);

  dispose?();
}

export function defineServiceHook<T extends typeof Service>(service: T) {
  return () => {
    if (!Engine.current) {
      throw new Error('Engine not initialized');
    }
    return Engine.current?.getServiceByClass(service) as InstanceType<T>;
  };
}
