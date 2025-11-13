import { ResponseType } from 'axios';

// 泛型接口，R表示ResponseType
export interface ResourceDefineOption<R extends ResponseType | undefined | 'url', T = any> {
  parse: (data: GetDataType<R>, sourceUrl: string) => Promise<T> | T;
  responseType?: R;
  dispose?();
}

// 根据ResponseType获取对应的Data类型
export type GetDataType<T extends ResponseType | undefined | 'url'> =
  T extends keyof ResponseTypeMap ? ResponseTypeMap[T] : ArrayBuffer; // 默认类型

// 定义ResponseType到实际数据类型的映射
export type ResponseTypeMap = {
  arraybuffer: ArrayBuffer;
  blob: Blob;
  document: Document;
  json: any;
  text: string;
  stream: any;
  url: string;
};
