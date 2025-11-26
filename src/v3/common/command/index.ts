import { defineCommand } from '../../core/command/defineCommand';
import { CommandDefinition } from '../../core/command/types';
import { Engine } from '../../core/engine';
import { entityCommands } from './entity';
import { serviceCommands } from './service';
import { getView } from '../../core/plugins/earthViewPlugin';

export const commonCommands: CommandDefinition[] = [
  defineCommand({
    name: 'getMapView',
    description: '获取视角',
    parameters: [],
    execute: (engine: Engine) => {
      return getView();
    }
  }),
  ...entityCommands,
  ...serviceCommands
];
