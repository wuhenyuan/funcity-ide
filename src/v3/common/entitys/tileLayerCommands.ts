import { Engine } from '../../core/engine';
import { command } from '../../core/command/defineCommand';
import { TileLayer } from './tileLayer';
import { getObjClassName } from '../../core/classDB';
import { getClassnameByType } from '../../utils/index';

// Helper function to create commands for TileLayer properties
function createTileLayerPropertyCommand<T>(
  commandName: string,
  paramName: string,
  paramDescription: string,
  paramType: 'string' | 'number' | 'boolean',
  executeLogic: (id: string, tileLayerInstance: TileLayer, value: T) => string | Promise<string | any>
) {
  return command<[string, T]>({
    name: commandName,
    description: `设置瓦片图层-${paramDescription}`,
    parameters: [
      { name: 'id', required: true, description: '瓦片图层ID', type: 'string' },
      { name: paramName, required: true, description: paramDescription, type: paramType }
    ],
    execute: async (engine: Engine, id: string, value: T) => {
      const entity = engine.getEntityById(id);
      if (!entity || getObjClassName(entity) !== getClassnameByType('TileLayer', 'wmts')) {
        throw new Error(`TileLayer with ID '${id}' not found or is not a TileLayer instance.`);
      }
      const tileLayerEntity = entity as TileLayer;
      if (!tileLayerEntity.tileLayer) {
        throw new Error(`TileLayer instance not found on entity with ID '${id}'.`);
      }
      return executeLogic(id, tileLayerEntity, value);
    }
  });
}

export const tileLayerCommands = [
  createTileLayerPropertyCommand(
    'setTileLayerVisibility',
    'visible',
    '是否可见',
    'boolean',
    (id, tileLayerEntity, visible) => {
      tileLayerEntity.tileLayer!.group.visible = visible;
      return `TileLayer '${id}' visibility set to ${visible}`;
    }
  ),
  createTileLayerPropertyCommand(
    'setTileLayerZIndex',
    'zIndex',
    '层级数值',
    'number',
    (id, tileLayerEntity, zIndex) => {
      // ThreeTileLayer 本身没有直接的 zIndex 属性，它的层级通常由添加到 GroupLayer 的顺序决定
      // 或者通过 Three.js 的渲染顺序控制。这里我们假设 group layer 可以通过某种方式进行 zIndex 的设置。
      // 如果 maptalks-three-proxy 支持，可以这样设置：
      // tileLayerEntity.tileLayer.setZIndex(zIndex);
      // 或者通过 Three.js group 的 position.z 来模拟，但这会影响渲染位置
      // tileLayerEntity.tileLayer.group.position.z = zIndex;

      console.warn(`Setting zIndex for ThreeTileLayer is not directly supported via its API. ID: ${id}, ZIndex: ${zIndex}`);
      return `Attempted to set TileLayer '${id}' zIndex to ${zIndex}. (Note: Direct zIndex setting might not be fully supported by maptalks-three-proxy)`;
    }
  )
];
