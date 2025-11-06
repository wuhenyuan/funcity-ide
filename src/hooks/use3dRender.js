/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-10-23 17:03:06
 * @LastEditors: hebaodan 2936408361@qq.com
 * @LastEditTime: 2025-11-06 16:39:46
 * @FilePath: \funcity-ide\src\hooks\use3dRender.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
/* eslint-disable */
import { VtLayer3DManager, GeoVt3DManager } from '@/funcity/core/vtLayer';
import { nextTick, watch } from 'vue';
import { useStore } from 'vuex';
import Tools from '../funcity/utils/Tools';

export default (state, props) => {
  let vtManager = null;
  const store = useStore();

  const initVtManager = () => {
    const currentChecked = store.state.active.layerActive;

    if (vtManager) vtManager = null;
    const curLayer = window.map.getLayer('group').getLayer(currentChecked.parent);
    if (curLayer._jsonType === 'VectorTileLayer') {
      vtManager = new VtLayer3DManager(curLayer);
    } else {
      vtManager = new GeoVt3DManager(curLayer);
      const coord = Tools.getFCoordinate(curLayer.getData());
      if (coord) {
        window.map.setView({ center: coord });
      }
    }
    // 高亮
    vtManager.outLine(props.name);
    return new Promise((resolve) => {
      setTimeout(() => {
        vtManager.cancelOutLine();
        vtManager.trans23D(currentChecked.label, 3);
        resolve(true);
      }, 800);
    });
  };

  const computeType = () => {
    if (!state.renderSetting.isAddSurface) return 'all';
    if (state.texture === '顶面材质') {
      return 'top';
    }
    return 'side';
  };

  watch(
    () => props.name,
    () => {
      const currentChecked = store.state.active.layerActive;
      if (
        !currentChecked.parent ||
        (currentChecked.parent &&
          window.map
            .getLayer('group')
            .getLayer(currentChecked.parent)
            ._jsonType.indexOf('VectorTileLayer') === -1)
      )
        return;
      initVtManager().then(() => {
        vtManager.fromMapToGui(props.name, state);
      });
    },
    { immediate: true }
  );

  // 切换侧面/顶面材质
  const handleSurface = () => {
    nextTick(() => {
      vtManager.mapToGui({
        name: props.name,
        type: computeType(),
        refObject: state
      });
    });
  };
  // 三维渲染
  const handleChange = (name, item, model) => {
    const target = props.name;
    const type = computeType();
    const updateForm = { [item]: model };
    switch (name) {
      case 'renderSetting':
        if (item === 'isAddSurface') {
          vtManager.addSurface(target, model);
        }
        break;
      case '基础色':
        vtManager.updateMaterial(target, type, updateForm);
        break;
      case '后处理开关':
        vtManager.updateMaterial(target, type, updateForm);
        break;
      case '动画':
        vtManager.updateSceneConfig(target, updateForm);
        break;
      case '数据高度':
        vtManager.updateDataConfig(target, updateForm);
        break;
      default:
        break;
    }
  };
  return { handleChange, handleSurface };
};
