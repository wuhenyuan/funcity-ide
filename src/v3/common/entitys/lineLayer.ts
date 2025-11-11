/*
 * @Author: hebaodan 2936408361@qq.com
 * @Date: 2025-11-11 14:32:46
 * @LastEditors: hebaodan 2936408361@qq.com
 * @LastEditTime: 2025-11-11 16:41:52
 * @FilePath: \funcity-ide\src\v3\common\entitys\polygonLayer.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { Entity } from '../../core/entity';
import { setClassName } from '../../core/classDB';
import { getClassnameByType } from '../../utils/index';
import { resourceLoader } from '../../core/resource/resourceLoader.ts';
import { JsonRes } from '../../core/resource/definitions/builtinResources';
import { EncryptedGeoJsonRes } from '../../core/resource/definitions/encryptedGeoJsonRes.ts';

export class lineLayer extends Entity {
  ;
  constructor() {
    super();
  }
  /** 外部通过 _setInitData 传进来的原始配置 */
  private _cfg?: { url?: string; data?: any;[k: string]: any };
  private _geojson: any | null = null;
  private _sub?: { dispose: () => void };
  static {
    setClassName(this, getClassnameByType('geojsonLayer', 'line'));
  }

  async onInit(jsonData: any) {
    console.log("log ~ lineLayer.ts:30 ~ lineLayer ~ onInit ~ jsonData:", jsonData)
    this._cfg = jsonData;

    try {
      const url = jsonData.url?.trim();
      if (!url) return
      const sourceType = url?.toLowerCase().endsWith('.ftg') ? 'minio' : 'origin';
      // 根据加密情况选择解析器类型
      const ResourceCtor = sourceType === 'minio' ? EncryptedGeoJsonRes : JsonRes;
      const encRes = resourceLoader.load(url, ResourceCtor);
      const geojson = await encRes.instance();
      this._geojson = geojson;
    } catch (error) {
      console.error('处理文件时发生错误:', error);
      this._geojson = null; // 失败时清空
      return;
    }
  }


  onStart() { }

  onTick(deltaTime: number) { }

  onSave() {
    // return;
  }
}

// TileLayer.registerClass();
