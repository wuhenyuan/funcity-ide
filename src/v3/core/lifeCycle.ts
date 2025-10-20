export interface ILifeCycle {
  onInit?(jsonData?: any): void;
  onStart?(): void;
  onTick?(deltaTime: number): void;
  onDispose?(): void;
}
