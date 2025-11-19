import { defineCommand } from './defineCommand';
import { CommandDefinition } from './types';
import { Engine } from '../engine';

export const defaultCommands: CommandDefinition[] = [
  defineCommand({
    name: 'list',
    description: '列出所有可用命令',
    execute: async (engine: Engine) => {
      const commands = engine._commandManager.list();
      return commands.map((cmd) => `${cmd.name}: ${cmd.description}`).join('\n');
    }
  })
];
