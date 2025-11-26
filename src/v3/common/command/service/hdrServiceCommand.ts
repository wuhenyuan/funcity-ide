/*
 * @Author: hebaodan 2936408361@qq.com
 * @Date: 2025-11-26 15:57:34
 * @LastEditors: hebaodan 2936408361@qq.com
 * @LastEditTime: 2025-11-26 16:32:03
 * @FilePath: \funcity-ide\src\v3\common\command\service\hdrServiceCommand.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { defineCommand } from '../../../core/command/defineCommand';
import { CommandDefinition } from '../../../core/command/types';
import { Engine } from '../../../core/engine';


export const hdrServiceCommand: CommandDefinition[] = [
  defineCommand({
    name: 'setThreeHdr',
    description: '添加HDR',
    parameters: [{ name: 'url', required: true, description: 'hdr地址' }],
    execute: async (engine: Engine, url: any) => {
      const service = engine.getService('hdr');
      if (!service) {
        throw new Error(`服务 'hdr' 未找到`);
      }
      const HDR = { HDR: url };
      service.setThreeHdr(HDR);
      return `hdr已经添加完成`;
    }
  })
];
