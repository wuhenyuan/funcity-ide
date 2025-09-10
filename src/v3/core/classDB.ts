import 'reflect-metadata';

type AllClass = new (...args: any[]) => any;

class ClassDB {
  private _db = new Map<string, AllClass>();

  set(name: string, cls: AllClass) {
    this._db.set(name, cls);
  }

  get(name: string) {
    return this._db.get(name);
  }
}

export const classDB = new ClassDB();

export function setClassName(targetClass, name: string) {
  Reflect.defineMetadata('className', name, targetClass);
  classDB.set(name, targetClass);
}

export function getClassName(targetClass) {
  return Reflect.getMetadata('className', targetClass);
}

export function getObjClassName(obj) {
  return getClassName(obj.constructor) || obj.constructor.name;
}

export function getClass(name) {
  return classDB.get(name);
}
