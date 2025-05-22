/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-10-23 17:03:06
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2025-04-25 11:18:19
 * @FilePath: \funcity-ide\src\hooks\useFrontToMap.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { watch } from 'vue';
import { useStore } from 'vuex';
import { eventEmit } from '@/funcity/core/eventHandle/eventHandle';

export default () => {
  const store = useStore();

  watch(
    () => store.state.active.layerActiveObj,
    (n) => {
      window.fteEditor.communication('updateLayerProps', n);
    }
  );

  watch(
    () => store.state.active.layerActive,
    (n) => {
      if (n && (n.dataType === 'polygon' || n.dataType === 'point')) {
        eventEmit('getDataProps', n);
      }
      const { fteEditor } = window;
      if (!fteEditor) return;
      if (n) fteEditor.communication('triggerLayerClick', n);
    }
  );
};
