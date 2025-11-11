/*
 * @Author: hebaodan 2936408361@qq.com
 * @Date: 2025-11-11 14:32:46
 * @LastEditors: hebaodan 2936408361@qq.com
 * @LastEditTime: 2025-11-11 16:10:53
 * @FilePath: \funcity-ide\src\v3\common\entitys\polygonLayer.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { Entity } from '../../core/entity';
import { setClassName } from '../../core/classDB';
import { getClassnameByType, generateRandom } from '../../utils/index';

export class lineLayer extends Entity {
  ;
  constructor() {
    super();
  }
  static {
    setClassName(this, getClassnameByType('geojsonLayer', 'line'));
  }

  onInit(jsonData: any) {
  }


  onStart() { }

  onTick(deltaTime: number) { }

  onSave() {
    // return;
  }
}

// TileLayer.registerClass();
