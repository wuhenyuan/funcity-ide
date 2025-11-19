import { CommandDefinition, ParameterDefinition } from './types';
import { Engine } from '../engine';

export function defineCommand(config: {
  name: string;
  description: string;
  parameters?: ParameterDefinition[];
  execute: (engine: Engine, ...args: any[]) => Promise<any> | any;
}): CommandDefinition {
  return config;
}

// 类型提示辅助函数
export function command<T extends any[] = []>(
  config: {
    name: string;
    description: string;
    parameters?: ParameterDefinition[];
    execute: (engine: Engine, ...args: T) => Promise<any> | any;
  }
): CommandDefinition {
  return config;
}
