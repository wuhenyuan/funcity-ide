import mitt from 'mitt';

// eslint-disable-next-line new-cap
export const event = new mitt();

export const addEventListener = (eventName, callBack) => event.on(eventName, callBack);

export const eventEmit = (eventName, payload) => event.emit(eventName, payload);
