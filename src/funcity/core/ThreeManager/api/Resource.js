/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2024-04-11 18:39:37
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-04-11 19:42:54
 * @FilePath: \funcity-ide\src\funcity\core\ThreeManager\api\Resource.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import * as THREE144 from '../../../lib/three144';

class ResourceTool {
  static getHeatMapMaterial(options) {
    return new THREE144.MeshBasicMaterial(options);
  }
}

export default ResourceTool;
