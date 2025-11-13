import { TextureLoader, Texture } from 'three';
import { defineResource } from './common';

// 正确的GLTF资源定义
export const TextureRes = defineResource({
  responseType: 'url',
  parse(data: string, sourceUrl: string) {
    return new Promise<Texture>((resolve, reject) => {
      new TextureLoader().load(data, resolve, reject);
    });
  }
});
