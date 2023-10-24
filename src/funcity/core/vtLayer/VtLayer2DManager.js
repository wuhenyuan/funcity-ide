/* eslint-disable sonarjs/cognitive-complexity */
/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-10-18 11:01:14
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2023-10-20 17:42:27
 * @FilePath: \funcity-ide\src\class\LayerManager\VtLayerManager.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
// import { Default2DStyleConfig, MaptalksMvtTypes } from '../../config';
import VtLayerBase from './vtLayerBase';

class VtLayer2DManager extends VtLayerBase {
  // eslint-disable-next-line no-useless-constructor
  constructor(vtLayer) {
    super(vtLayer);
  }

  /**
   * @description 生成二维文字样式
   */
  // generateTextStyle(name, textObj) {
  //   const styles = this.getStyleByName(name);
  //   // 判断是否Icon样式，如果有则合并到Icon的Symbol
  //   const style = styles.find((v) => v.layer.renderPlugin.type === 'icon');
  //   return;
  // }
}

export default VtLayer2DManager;
