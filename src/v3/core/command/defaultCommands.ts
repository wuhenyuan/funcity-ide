import { defineCommand } from './defineCommand';
import { CommandDefinition } from './types';
import { Engine } from '../engine';

export const defaultCommands: CommandDefinition[] = [
  defineCommand({
    name: 'list',
    description: '列出所有可用命令',
    execute: async (engine: Engine) => {
      const commands = engine._commandManager.list();
      return commands.map(cmd => `${cmd.name}: ${cmd.description}`).join('\n');
    }
  }),

  defineCommand({
    name: 'showEntity',
    description: '显示指定实体',
    parameters: [
      { name: 'entityId', required: true, description: '实体ID' }
    ],
    execute: async (engine: Engine, entityId: string) => {
      const entity = engine.getEntityById(entityId);
      if (!entity) {
        throw new Error(`Entity '${entityId}' not found`);
      }
      // entity.setVisible(true);
      return `Entity '${entityId}' shown`;
    }
  }),
  defineCommand({
    name: 'setEntityProperty',
    description: '显示指定实体',
    parameters: [
      { name: 'entityId', required: true, description: '实体ID' },
      { name: 'key', required: true, description: '属性名称' },
      { name: 'value', required: true, description: '属性值' },
    ],
    execute: async (engine: Engine, entityId: string, key: string, value: any) => {
      const entity = engine.getEntityById(entityId);
      if (!entity) {
        throw new Error(`Entity '${entityId}' not found`);
      }
      (entity as any).jsonData[key] = value; // 设置实体属性
      return `Entity '${entityId}' property '${key}' set to '${value}'`;
    }
  }),
];
