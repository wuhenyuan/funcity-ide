import { defineResource } from './common'

// JSON资源示例
export const JsonRes = defineResource({
  responseType: 'json',
  parse(data: any, sourceUrl: string) {
    return data;
  }
});

// 文本资源示例
export const TextRes = defineResource({
  responseType: 'text',
  parse(data: string, sourceUrl: string) {
    return data;
  }
});

// Blob资源示例
export const BlobRes = defineResource({
  responseType: 'blob',
  parse(data: Blob, sourceUrl: string) {
    return data;
  }
});
