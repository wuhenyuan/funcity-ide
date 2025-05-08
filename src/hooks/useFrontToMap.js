/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-10-23 17:03:06
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2025-04-25 11:18:19
 * @FilePath: \funcity-ide\src\hooks\useFrontToMap.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { cloneDeep } from 'lodash';
import { watch } from 'vue';
import { useStore } from 'vuex';
import { eventEmit } from '@/funcity/core/eventHandle/eventHandle';

export default () => {
  const store = useStore();
  let timer = null;

  watch(
    () => store.state.active.layerActiveObj,
    (n) => {
      const curLayer = cloneDeep(n.config);

      if (!curLayer) return;
      if (curLayer.type === 'geojson' || curLayer.type === 'GaussianSplatsLayer') {
        const labor = window.funcity.layerHandler.getLaborByType(curLayer);

        labor.update(curLayer.id, n.name, n.value);
        return;
      }
      if (
        curLayer.type === 'TileLayer' ||
        curLayer.type === '3DTilesLayer' ||
        curLayer.type === 'BimLayer' ||
        curLayer.type === 'pointcloudlayer'
      ) {
        const labor = window.funcity.layerHandler.labor.tilelayers.find(
          (v) => v.options.id === curLayer.id
        );
        if (
          (labor && labor.options.layerType === 'geo3dTiles') ||
          labor.options.layerType === 'BimTiles' ||
          labor.options.layerType === 'PointCloudTiles'
        ) {
          if (timer) clearTimeout(timer);
          timer = setTimeout(() => labor.update(n.name, n.value), 500);
        } else {
          labor.update(n.name, n.value);
        }
        return;
      }
      if (['ModelLayer', 'Weather', 'spaceEffects', 'TerrainService'].includes(curLayer.type)) {
        const labor = window.funcity.layerHandler.getLaborByType(curLayer);
        labor.update(curLayer.id, n.name, n.value);
      }
    }
  );

  watch(
    () => store.state.active.layerActive,
    (n) => {
      if (n && (n.dataType === 'polygon' || n.dataType === 'point')) {
        eventEmit('getDataProps', n);
      }
      const { funcity } = window;
      if (!funcity) return;
      window.funcity.layerClickHandle.triggerLayerClick(n);
    }
  );
};
