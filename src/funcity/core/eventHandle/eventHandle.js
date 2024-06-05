import { EventEmitter } from 'events';

const event = new EventEmitter();

export const addEventListener = (eventName, callBack) => event.on(eventName, callBack);

export const eventEmit = (eventName, payload) => event.emit(eventName, payload);
