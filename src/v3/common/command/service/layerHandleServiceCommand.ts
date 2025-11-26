import { defineCommand } from '../../../core/command/defineCommand';
import { CommandDefinition } from '../../../core/command/types';
import { Engine } from '../../../core/engine';
import { LayerHandleService } from '../../service';

export const layerHandleServiceCommands: CommandDefinition[] = [
  defineCommand({
    name: 'addCityLayers',
    description: '新增城市图层',
    parameters: [{ name: 'cityLayers', required: true, description: '图层配置' }],
    execute: async (engine: Engine, cityLayers: any) => {
      const service = engine.getService('layerhandler');
      if (!service) {
        throw new Error(`服务 'layerhandler' 未找到`);
      }
      service.addLayers(cityLayers);
      return `图层已经添加完成`;
    }
  }),

  defineCommand({
    name: 'addLayer',
    description: '新增图层',
    parameters: [{ name: 'lyrcfg', required: true, description: '图层配置' }],
    execute: async (engine: Engine, lyrcfg: any) => {
      const service = engine.getService('layerhandler');
      if (!service) {
        throw new Error(`服务 'layerhandler' 未找到`);
      }
      service.addEntityByCfg(lyrcfg);
      return `图层已经添加完成`;
    }
  })
];
