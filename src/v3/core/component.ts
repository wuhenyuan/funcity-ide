import { Engine } from './engine';
import { Entity } from './entity';

export abstract class EntityComponent {
  entity: Entity | null = null;
  engine: Engine | null = null;
  isDisposed = false;

  onStart?(): void;
  onTick?(deltaTime: number): void;
  onDispose?(): void;
}
