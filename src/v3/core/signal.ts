import mitt, { Emitter, EventType } from 'mitt';

export class Signal<T> {
  emitter: Emitter<Record<EventType, unknown>>;
  constructor() {
    this.emitter = mitt();
  }

  add() {}
  remove() {}
  addOnce(){}

}
