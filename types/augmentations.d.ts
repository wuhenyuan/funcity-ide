import 'maptalks-gl';
declare module 'maptalks-gl' {
  namespace maptalks {
    interface Map {
      cameraNear?: number;
      cameraFar?: number;
    }
  }
}

declare module '*.bin' {
  const content: ArrayBuffer;
  export default content;
}
