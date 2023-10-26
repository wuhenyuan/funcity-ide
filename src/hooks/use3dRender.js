/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-10-23 17:03:06
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2023-10-25 14:55:26
 * @FilePath: \funcity-ide\src\hooks\use3dRender.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import VtLayerManager from '@/funcity/core/vtLayer';
import { nextTick, watch } from 'vue';
import { useStore } from 'vuex';

export default (state, props) => {
  let vtManager = null;
  const store = useStore();

  const initVtManager = () => {
    const currentChecked = store.state.active.layerChecked;
    // if (currentChecked.parent && currentChecked.parent.slice(0, 2) !== 'vt') return;
    // console.log(store.state.active.layerChecked);
    if (vtManager) vtManager = null;
    vtManager = new VtLayerManager.VtLayer3DManager(
      window.map.getLayer('group').getLayer(currentChecked.parent)
    );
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
      const currentChecked = store.state.active.layerChecked;
      if (
        !currentChecked.parent ||
        (currentChecked.parent && currentChecked.parent.slice(0, 2) !== 'vt')
      )
        return;
      initVtManager().then(() => {
        vtManager.fromMapToGui(props.name, state);
        console.log(state);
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
