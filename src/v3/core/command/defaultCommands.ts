import { defineCommand } from './defineCommand';
import { CommandDefinition } from './types';
import { Engine } from '../engine';
import { tileLayerCommands } from '../../common/entitys/tileLayerCommands';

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
  ...tileLayerCommands
];
