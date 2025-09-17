import { GLTF, GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { defineResource } from './common';

// 正确的GLTF资源定义
export const GltfRes = defineResource({
  responseType: 'arraybuffer',
  parse(data: ArrayBuffer, sourceUrl: string) {
    return new Promise<GLTF>((resolve, reject) => {
      new GLTFLoader().parse(data, sourceUrl, resolve, reject);
    });
  }
});
