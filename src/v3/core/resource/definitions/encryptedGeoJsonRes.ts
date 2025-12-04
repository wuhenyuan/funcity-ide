/*
 * @Author: hebaodan 2936408361@qq.com
 * @Date: 2025-11-04 15:09:31
 * @LastEditors: hebaodan 2936408361@qq.com
 * @LastEditTime: 2025-12-03 17:49:02
 * @FilePath: \funcity-ide\src\v3\core\resource\definitions\EncryptedGeoJsonRes.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */

import { defineResource } from './common';
import GeoJsonDecryptor from '@/v3/utils/GeoJsonDecryptor';


export const EncryptedGeoJsonRes = defineResource<'arraybuffer', any>({
  responseType: 'arraybuffer',
  async parse(arrayBuffer: ArrayBuffer) {
    const decryptor = new GeoJsonDecryptor();
    const res = await decryptor.decryptAndConvertToGeoJSON(arrayBuffer);
    if (!res) {
      console.error('解密后的数据无效');
    }
    return res;
  }
});