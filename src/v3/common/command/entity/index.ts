import { useMaptalks, useThreeLayer } from '../../../core/plugins';
import { defineCommand } from '../../../core/command/defineCommand';
import { CommandDefinition } from '../../../core/command/types';
import { Engine } from '../../../core/engine';
import * as maptalks from 'maptalks-gl';

export const entityCommands: CommandDefinition[] = [
  defineCommand({
    name: 'setEntityVisitable',
    description: '显示指定实体',
    parameters: [
      { name: 'entityId', required: true, description: '实体ID' },
      { name: 'visible', required: true, description: '是否可见' }
    ],
    execute: async (engine: Engine, entityId: string, visible: boolean) => {
      const entity = engine.getEntityById(entityId);
      console.log('[ setEntityVisitable ] >', entity)
      if (!entity) {
        throw new Error(`实体'${entityId}'未找到`);
      }
      
      // 设置 Entity 的 visible 属性
      if (entity.setVisible) {
        entity.setVisible(visible);
      } else {
        entity.visible = visible;
      }
      
      // 尝试调用组件的 toggle 方法（如果组件支持）
      // 这样可以确保 maptalks 图层也能正确响应可见性变化
      const components = entity.getComponents();
      for (const component of components) {
        if (component && typeof (component as any).toggle === 'function') {
          (component as any).toggle(visible);
        }
      }
      
      return `Entity '${entityId}' setVisible to '${visible}'`;
    }
  }),
  defineCommand({
    name: 'setEntityProperty',
    description: '修改实体属性',
    parameters: [
      { name: 'entityId', required: true, description: '实体ID' },
      { name: 'key', required: true, description: '属性名称' },
      { name: 'value', required: true, description: '属性值' }
    ],
    execute: async (engine: Engine, entityId: string, key: string, value: any) => {
      const entity = engine.getEntityById(entityId);
      if (!entity) {
        throw new Error(`实体'${entityId}'未找到`);
      }
      (entity as any)[key] = value; // 设置实体属性
      return `Entity '${entityId}' property '${key}' set to '${value}'`;
    }
  }),

  defineCommand({
    name: 'fitEntityExtent',
    description: '视角缩放到所选实体范围',
    parameters: [{ name: 'entityId', required: true, description: '实体ID' }],
    execute: async (engine: Engine, entityId: string) => {
      const entity = engine.getEntityById(entityId);
      if (!entity) {
        throw new Error(`实体'${entityId}'未找到`);
      }
      const extent = entity.getExtent();
      if (extent === null) {
        throw new Error(`实体id为'${entityId}'的extent为空`);
      }
      const threelayer = useThreeLayer(entity);
      if (extent?.isBox3) {
        const minCoord = threelayer.vector3ToCoordinate([extent.min.x, extent.min.y, extent.min.z]);
        const maxCoord = threelayer.vector3ToCoordinate([extent.max.x, extent.max.y, extent.max.z]);
        const mapextent = new maptalks.Extent({
          xmin: minCoord.x,
          ymin: minCoord.y,
          xmax: maxCoord.x,
          ymax: maxCoord.y
        });
        engine.getService('earthService')?.fitEntityExtent(mapextent, 0);
      } else {
        engine.getService('earthService')?.fitEntityExtent(extent, 0);
      }
      return `实体 '${entityId}' 已缩放'`;
    }
  }),

  defineCommand({
    name: 'getConfigByEntityId',
    description: '根据实体ID获取配置',
    parameters: [{ name: 'entityId', required: true, description: '实体ID' }],
    execute: async (engine: Engine, entityId: string, key: string, value: any) => {
      const entity = engine.getEntityById(entityId);
      if (!entity) {
        throw new Error(`实体'${entityId}'未找到`);
      }

      return entity.userData.__initData__;
    }
  })
];
