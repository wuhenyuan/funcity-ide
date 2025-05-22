import mitt from 'mitt';

// eslint-disable-next-line new-cap
export const eventEmitter = new mitt();

export const addEventListener = (eventName, callBack) => eventEmitter.on(eventName, callBack);

export const eventEmit = (eventName, payload) => eventEmitter.emit(eventName, payload);

export const removeEventListener = (eventName, callBack) => eventEmitter.off(eventName, callBack);
