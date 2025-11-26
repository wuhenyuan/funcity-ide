declare module 'three' {
  export interface Object3D {
    isMesh: boolean;
    isLine: boolean;
    isLineSegment: boolean;
  }
}

export {};
