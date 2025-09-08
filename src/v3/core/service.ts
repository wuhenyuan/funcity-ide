import { Engine } from './engine';

export abstract class Service {
  onStart?(engine: Engine);
  onTick?(deltaTime: number, engine: Engine);
  onDispose?(engine: Engine);
}
