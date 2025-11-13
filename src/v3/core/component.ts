import { Engine } from './engine';
import { Entity } from './entity';
import { ILifeCycle } from './lifeCycle';

export abstract class EntityComponent implements ILifeCycle {
  entity?: Entity;
  engine?: Engine;
  isDisposed = false;

  onInit?(): void;
  onStart?(): void;
  onTick?(deltaTime: number): void;
  onDispose?(): void;

  dispose(): void {
    this.onDispose?.();
  }
}
