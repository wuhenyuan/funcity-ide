/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2025-11-19 18:07:18
 * @LastEditors: hebaodan 2936408361@qq.com
 * @LastEditTime: 2025-11-26 15:58:24
 * @FilePath: \funcity-ide\src\v3\common\command\service\index.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { defineCommand } from '../../../core/command/defineCommand';
import { CommandDefinition } from '../../../core/command/types';
import { Engine } from '../../../core/engine';
import { atmosphereServiceCommands } from './atmosphereServiceCommand';
import { lightServiceCommands } from './lightServiceCommand';
import { viewControlServiceCommands } from './viewControlServiceCommand';
import { layerHandleServiceCommands } from './layerHandleServiceCommand';
import { hdrServiceCommand } from './hdrServiceCommand';
export const serviceCommands: CommandDefinition[] = [
  ...atmosphereServiceCommands,
  ...lightServiceCommands,
  ...viewControlServiceCommands,
  ...layerHandleServiceCommands,
  ...hdrServiceCommand
];
