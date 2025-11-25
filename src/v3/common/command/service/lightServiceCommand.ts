import { defineCommand } from '../../../core/command/defineCommand';
import { CommandDefinition } from '../../../core/command/types';
import { Engine } from '../../../core/engine';

export const lightServiceCommands: CommandDefinition[] = [
  defineCommand({
    name: 'updateLightOption',
    description: '更新灯光属性',
    parameters: [
        { name: 'key', required: true, description: '属性名称' },
        { name: 'value', required: true, description: '属性值' }
    ],
    execute: async (engine: Engine, key: string, value: any) => {
      const service = engine.getService('lights');
      if (!service) {
        throw new Error(`服务 'lights' 未找到`);
      }
      service.update(key, value);
      return `灯光服务 property: '${key}' 更新为 '${value}'`;
    }
  }),
  defineCommand({
    name: 'resetLights',
    description: '重置灯光',
    parameters: [
        { name: 'value', required: true, description: 'LightConfig值' }
    ],
    execute: async (engine: Engine, key: string, value: any) => {
      const service = engine.getService('lights');
      if (!service) {
        throw new Error(`服务 'atmoisphere' 未找到`);
      }
      service.resetLights(value);
      return `重置灯光服务完成`;
    }
  }),
];
