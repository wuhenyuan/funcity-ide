import { Engine } from './engine';
import { Entity } from './entity';

export abstract class EntityComponent {
  entity: Entity;
  engine: Engine;
  isDisposed = false;

  onStart?(): void;
  onTick?(deltaTime: number): void;
  onDispose?(): void;

  dispose(): void {
    this.onDispose?.();
  }
}
