import { defineCommand } from '../../../core/command/defineCommand';
import { CommandDefinition } from '../../../core/command/types';
import { Engine } from '../../../core/engine';
import { HdrService } from '../../service/hdrService';
import { Color } from 'three';

export const lightServiceCommands: CommandDefinition[] = [
  defineCommand({
    name: 'updateLightOption',
    description: '更新灯光属性',
    parameters: [
      { name: 'key', required: true, description: '属性名称' },
      { name: 'value', required: true, description: '属性值' }
    ],
    execute: async (engine: Engine, key: string, value: any) => {
      const service = engine.getService('lights');
      if (!service) {
        throw new Error(`服务 'lights' 未找到`);
      }
      service.update(key, value);
      return `灯光服务 property: '${key}' 更新为 '${value}'`;
    }
  }),
  defineCommand({
    name: 'resetLights',
    description: '重置灯光',
    parameters: [
      { name: 'value', required: true, description: 'LightConfig值' }
    ],
    execute: async (engine: Engine, value: any) => {
      const service = engine.getService('lights');
      if (!service) {
        throw new Error(`服务 'lights' 未找到`);
      }
      service.resetLights(value);
      return `重置灯光服务完成`;
    }
  }),
  defineCommand({
    name: 'updateSkyLightIntensity',
    description: '更新天空光强度',
    parameters: [
      { name: 'intensity', required: true, description: '天空光强度值' }
    ],
    execute: async (engine: Engine, intensity: number) => {
      const service = engine.getService('atmoisphere');
      if (!service) {
        throw new Error(`服务 'atmoisphere' 未找到`);
      }
      if (!service.lightingService) {
        throw new Error(`光照服务未初始化`);
      }
      service.lightingService.skyLight.intensity = intensity;
      return `天空光强度更新为 '${intensity}'`;
    }
  }),
  defineCommand({
    name: 'updateSunLightIntensity',
    description: '更新太阳光强度',
    parameters: [
      { name: 'intensity', required: true, description: '太阳光强度值，同时会同步更新HDR环境贴图强度为相同值' }
    ],
    execute: async (engine: Engine, intensity: number) => {
      const service = engine.getService('atmoisphere');
      if (!service) {
        throw new Error(`服务 'atmoisphere' 未找到`);
      }
      if (!service.lightingService) {
        throw new Error(`光照服务未初始化`);
      }

      // 更新太阳光强度
      service.lightingService.sunLight.intensity = intensity;

      // 同步更新HDR环境贴图强度（使用相同的值）
      const hdrService = engine.getService<HdrService>('hdr');
      if (hdrService) {
        hdrService.setBuildingHdrIntensity(intensity);
      }

      return `太阳光强度更新为 '${intensity}'，HDR环境贴图强度已同步更新为 '${intensity}'`;
    }
  }),
  defineCommand({
    name: 'updateSunLightColor',
    description: '更新太阳光颜色',
    parameters: [
      { name: 'color', required: true, description: '太阳光颜色值，可以是十六进制字符串(如"#ffffff")、颜色名称(如"white")或RGB对象(如{r:1,g:1,b:1})，会根据颜色亮度自动同步更新HDR环境贴图强度' }
    ],
    execute: async (engine: Engine, color: string | number | { r: number; g: number; b: number }) => {
      const service = engine.getService('atmoisphere');
      if (!service) {
        throw new Error(`服务 'atmoisphere' 未找到`);
      }
      if (!service.lightingService) {
        throw new Error(`光照服务未初始化`);
      }

      // 解析颜色
      let colorObj: Color;
      if (typeof color === 'string' || typeof color === 'number') {
        colorObj = new Color(color);
      } else if (typeof color === 'object' && color.r !== undefined && color.g !== undefined && color.b !== undefined) {
        colorObj = new Color(color.r, color.g, color.b);
      } else {
        throw new Error(`无效的颜色值: ${color}`);
      }

      // 更新太阳光颜色
      service.lightingService.sunLight.color.copy(colorObj);

      // 根据颜色亮度计算环境贴图强度
      // 使用标准的亮度公式：luminance = r * 0.2126 + g * 0.7152 + b * 0.0722
      const luminance = colorObj.r * 0.2126 + colorObj.g * 0.7152 + colorObj.b * 0.0722;

      // 同步更新HDR环境贴图强度（使用亮度值）
      const hdrService = engine.getService<HdrService>('hdr');
      if (hdrService) {
        hdrService.setBuildingHdrIntensity(luminance);
      }

      return `太阳光颜色更新为 r:${colorObj.r.toFixed(2)}, g:${colorObj.g.toFixed(2)}, b:${colorObj.b.toFixed(2)}，HDR环境贴图强度已同步更新为 ${luminance.toFixed(2)}`;
    }
  }),
];
