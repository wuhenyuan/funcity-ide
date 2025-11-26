import { ThreeLayer } from 'maptalks.three';

declare module 'maptalks.three' {
  export interface ThreeLayer {
    vector3ToCoordinate?: (
      coordinate: any,
      z: number,
      out: any
    ) => { x: number; y: number; z: number };
  }
}
