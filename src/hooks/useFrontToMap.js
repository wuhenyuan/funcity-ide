/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-10-23 17:03:06
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2023-12-04 16:37:55
 * @FilePath: \funcity-ide\src\hooks\use3dRender.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { watch } from 'vue';
import { useStore } from 'vuex';

export default () => {
  const store = useStore();

  watch(
    () => store.state.active.layerActiveObj,
    (n) => {
      console.log('%c [ n ]-418', 'font-size:13px; background:#16cba8; color:#5affec;', n);
      const curLayer = store.state.active.layerActive;
      console.log('curLayer', curLayer);
      if (!curLayer) return;
      if (curLayer.type === 'geojson') {
        const labor = window.funcity.layerHandler.getLaborByType(curLayer);
        if (curLayer.dataType === 'polygon') {
          labor.update(curLayer, n);
        } else {
          labor.update(curLayer.id, n.name, n.value);
        }
      }
    }
  );
};
