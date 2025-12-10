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
      const service = engine.getService<LayerHandleService>('layerhandler');
      if (!service) {
        throw new Error(`服务 'layerhandler' 未找到`);
      }
      return service.addLayers(cityLayers);
    }
  }),

  defineCommand({
    name: 'addLayer',
    description: '新增图层',
    parameters: [{ name: 'lyrcfg', required: true, description: '图层配置' }],
    execute: async (engine: Engine, lyrcfg: any) => {
      const service = engine.getService<LayerHandleService>('layerhandler');
      if (!service) {
        throw new Error(`服务 'layerhandler' 未找到`);
      }
      service.addLayer(lyrcfg);
      return `图层已经添加完成`;
    }
  }),

  defineCommand({
    name: 'removeLayers',
    description: '删除图层',
    parameters: [{ name: 'layers', required: true, description: '图层列表' }],
    execute: async (engine: Engine, layers: any) => {
      const service = engine.getService<LayerHandleService>('layerhandler');
      if (!service) {
        throw new Error(`服务 'layerhandler' 未找到`);
      }
      service.removeLayers(layers);
      return `图层已经删除完成`;
    }
  }),

  defineCommand({
    name: 'fitExtentToLayers',
    description: '定位到图层文件',
    parameters: [{ name: 'layers', required: true, description: '图层列表' }],
    execute: async (engine: Engine, layers: any) => {
      let id = null;
      if (layers.layers) {
        id = layers.layers[0].id;
      } else {
        id = layers.id;
      }
      if (!id) {
        throw new Error(`图层未找到`);
      }
      if (id) {
        engine.command.fitEntityExtent.execute(id);
      }
      return `图层已经缩放完成`;
    }
  })
];
