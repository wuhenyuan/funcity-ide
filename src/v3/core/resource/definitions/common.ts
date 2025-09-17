import { Resource } from '../resource';
import { GetDataType, ResourceDefineOption } from '../types';
import { ResponseType } from 'axios';

/**
 * 定义资源类型的工厂函数
 */
export function defineResource<R extends ResponseType | undefined = undefined, T = any>(
  options: ResourceDefineOption<R, T>
): typeof Resource<T> {
  const { parse, responseType, dispose } = options;

  // 创建返回类
  const ResourceClass = class extends Resource {
    static responseType = responseType;
    parse(data: GetDataType<R>, sourceUrl: string) {
      return parse.call(this, data, sourceUrl);
    }
    dispose() {
      dispose?.call(this);
    }
  };

  return ResourceClass;
}
