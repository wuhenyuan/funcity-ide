import { defineCommand } from '../../core/command/defineCommand';
import { CommandDefinition } from '../../core/command/types';
import { Engine } from '../../core/engine';
import { entityCommands } from './entity';
import { serviceCommands } from './service';

export const commonCommands: CommandDefinition[] = [...entityCommands, ...serviceCommands];
