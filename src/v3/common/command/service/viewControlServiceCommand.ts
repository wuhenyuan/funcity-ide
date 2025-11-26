/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2025-11-19 20:37:30
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2025-11-25 16:59:38
 * @FilePath: \funcity-ide\src\v3\common\command\service\atmosphereServiceCommand.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { defineCommand } from '../../../core/command/defineCommand';
import { CommandDefinition } from '../../../core/command/types';
import { Engine } from '../../../core/engine';

export const viewControlServiceCommands: CommandDefinition[] = [
  defineCommand({
    name: 'updateViewControlOption',
    description: '更新视角选项',
    parameters: [
        { name: 'key', required: true, description: '属性名称' },
        { name: 'value', required: true, description: '属性值' }
    ],
    execute: async (engine: Engine, key: string, value: any) => {
      const service = engine.getService('viewControlService');
      if (!service) {
        throw new Error(`服务 'viewControlService' 未找到`);
      }
      service[key] = value;
      return `viewControl服务 property: '${key}' 更新为 '${value}'`;
    }
  }),
  defineCommand({
    name: 'flyViews',
    description: '播放视角动画',
    parameters: [
        { name: 'views', required: true, description: 'view数组' }
    ],
    execute: async (engine: Engine, views: any) => {
      const service = engine.getService('viewControlService');
      if (!service) {
        throw new Error(`服务 'viewControlService' 未找到`);
      }
      service.flyViews(views);
      return `播放视角动画完成`;
    }
  }),
];
