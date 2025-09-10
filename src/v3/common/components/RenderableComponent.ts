import { EntityComponent } from '@/v3/core/component'

export class RenderableComponent extends EntityComponent {
  constructor() {
    super();
  }

  onStart(): void {}

  onTick(deltaTime: number): void {}
}
