/*
 * @Author: hebaodan 2936408361@qq.com
 * @Date: 2025-11-11 14:32:46
 * @LastEditors: hebaodan 2936408361@qq.com
 * @LastEditTime: 2025-11-11 14:51:30
 * @FilePath: \funcity-ide\src\v3\common\entitys\polygonLayer.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { Entity } from '../../core/entity';
import { setClassName } from '../../core/classDB';
import { useMaptalks, useGroupLayer, useScene, useRenderer } from '../../core/plugins';
import { resourceLoader } from '../../core/resource/resourceLoader.ts';
import { getClassnameByType, generateRandom } from '../../utils/index';
import { JsonRes } from '../../core/resource/definitions/builtinResources';
import { EncryptedGeoJsonRes } from '../../core/resource/definitions/encryptedGeoJsonRes.ts';
import TextureArrayToData3D from '../../utils/TextureArrayToData3D';

export class PolygonLayer extends Entity {
  textureBuilder!: TextureArrayToData3D;
  constructor() {
    super();
  }
  static {
    setClassName(this, getClassnameByType('geojsonLayer', 'polygon'));
  }

  onInit(jsonData: any) {
    this.textureBuilder = new TextureArrayToData3D(useRenderer(), {
      width: 512, // 目标切片宽
      height: 512, // 目标切片高
      fit: 'cover', // cover / containEdge / stretch
      storeSRGB: true // 输出是否保存为 sRGB 编码（颜色贴图时建议 true）
    });
    this._addlayer(jsonData);
    // let handler = this.onClick.addOnce(() => {});
    // handler.dispose(jsonData);
  }

  private async _addlayer(jsonData: any) {
    const url = jsonData.url?.trim();
    const sourceType = url?.toLowerCase().endsWith('.ftg') ? 'minio' : 'origin';
    const ResourceCtor = sourceType === 'minio' ? EncryptedGeoJsonRes : JsonRes;
    const encRes = resourceLoader.load(url, ResourceCtor);
    const geojson = await encRes.instance();
    console.log(geojson);
  }

  onStart() { }

  onTick(deltaTime: number) { }

  onSave() {
    // return;
  }
}

// TileLayer.registerClass();
