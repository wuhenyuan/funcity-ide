import { getClassName, setClassName } from './classDB';
import { Engine } from './engine';
import { Entity } from './entity';

export class Service {
  onStart?(engine: Engine);
  onTick?(deltaTime: number, engine: Engine);
  onDispose?(engine: Engine);
}

export function defineServiceHook<T extends typeof Service>(service: T) {
  return (entity: Entity) => {
    return entity.getEngine()?.getServiceByClass(service) as InstanceType<T>;
  };
}
