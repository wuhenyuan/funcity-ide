import { Engine } from "../engine";

export interface CommandDefinition {
  name: string;
  description: string;
  parameters?: ParameterDefinition[];
  execute: (engine: Engine, ...args: any[]) => Promise<any> | any;
}

export interface ParameterDefinition {
  name: string;
  type?: string;
  required?: boolean;
  description?: string;
  defaultValue?: any;
}

// 命令代理对象接口
export interface CommandProxy {
  // 参数描述字符串
  parameters: string;
  // 执行函数
  execute: (...args: any[]) => Promise<any>;
  // 命令描述
  description: string;
}
