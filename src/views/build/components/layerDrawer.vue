<!--
 * @Author: Su
 * @Date: 2023-10-16 11:22:40
 * @LastEditTime: 2023-11-07 16:59:24
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\views\build\components\layerDrawer.vue
-->
<template>
  <div class="layer-drawer">
    <el-tabs type="border-card" class="tabs-container">
      <el-tab-pane label="图层">
        <div class="drawer-header flex flex-justify-evenly flex-align-center">
          <i
            v-for="item in state.footer"
            :key="item.id"
            :class="`iconfont fs-14 iconfont-${item.icon}`"
            :title="item.title"
            @click="handleClickBtn(item)"
            :disabled="item.disabled"
          ></i>
        </div>
        <layerListCom :list="state.layerList"></layerListCom>
      </el-tab-pane>
      <el-tab-pane label="历史记录"></el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { defineEmits, onMounted, reactive, watch } from 'vue';
import layerListCom from '@/views/build/components/layerList.vue';
import store from '../../../store';

const emits = defineEmits(['handleBtn']);
const state = reactive({
  footer: [
    { id: 1, title: '添加', icon: 'tianjia', disabled: false },
    { id: 2, title: '上移', icon: 'zhiding', disabled: false },
    { id: 3, title: '下移', icon: 'zhidi', disabled: false },
    { id: 4, title: '复制', icon: 'copy', disabled: false },
    { id: 5, title: '删除图层', icon: 'shanchu1', disabled: false }
  ],
  defaultLayer: [
    {
      id: 'layer-0',
      visible: true,
      label: '地面',
      // content: [
      //   { id: '0-1', label: '地面1' },
      //   { id: '0-2', label: '地面2' },
      //   { id: '0-3', label: '地面3' },
      //   { id: '0-4', label: '地面4' },
      //   { id: '0-5', label: '地面5' }
      // ],
      renderPlugin: {
        type: 'fill'
      },
      symbol: {
        polygonFill: [0.54, 0.54, 0.54, 1],
        polygonOpacity: 1
      },
      extras: {
        currentMaterial: ''
      },
      zIndex: 0
    }
  ],
  layerList: []
});
// 底部按钮点击
const handleClickBtn = (params) => {
  if (!params.disabled) emits('handleBtn', params);
};

watch(
  () => store.state.active.layerList,
  (n) => {
    state.layerList = [];
    if (n) {
      /**
       * 在深度监听关闭的情况下，只能通过赋值的形式进行传值
       * 这样子组件才能监听到数据。
       * 由于子组件也进行深度监听，双重深度监听会导致vue出现一个报错
       */
      // state.layerList = n;
      state.layerList = n;
      state.layerList.push(...state.defaultLayer);
    }
  },
  { immediate: true, deep: false }
);
watch(
  () => store.state.active.layerChecked,
  (n) => {
    state.footer[0].disabled = n?.label === '地面';
    state.footer[2].disabled = n?.label === '地面';
  },
  { immediate: true, deep: false }
);
onMounted(() => {});
</script>

<style lang="scss" scoped>
.layer-drawer {
  z-index: 1;
}
.tabs-container {
  height: calc(100% - 30px);
}
.drawer-header {
  // justify-content: flex-start;
  width: 100%;
  height: 39px;
  line-height: 39px;
  border-bottom: 1px solid #000;
  box-sizing: border-box;
  i {
    margin-right: 10px;
    color: #bfbfbf;
    font-size: 12px;
    cursor: pointer;
    &:hover {
      color: #fff;
    }
    &[disabled='true'] {
      color: var(--default-color);
      &:hover {
        color: var(--default-color);
      }
    }
  }
}
:deep(.el-tabs) {
  .el-tabs__header {
    height: 40px;
  }
  .el-tabs__nav-scroll,
  .el-tabs__nav {
    height: 100%;
  }
  .el-tabs__item {
    width: 50% !important;
  }

  .el-tabs__content {
    height: calc(100% - 16px) !important;
    overflow-y: hidden;
    box-sizing: border-box;
    padding: 0;
  }
}
:deep(.el-tree) {
  overflow: auto;
  height: calc(100% - 39px);
  .el-tree-node__children {
    .el-checkbox__inner {
      border: none !important;
      width: 20px;
      // background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAOBAMAAAA23ZrAAAAAG1BMVEUAAAD////////////////////////////////rTT7CAAAACHRSTlMA33+/IJ9AYGk5f3IAAABPSURBVAjXY8ALnCwajWBs147G4A4hCJtFoiOBQaNDBMzh6GhjYGDtaAZzLDoaGBjYOjoU4Bx2KMexox2hjEWiEWSAAdzowI4mJEuFGPADACzaFDeYKiYwAAAAAElFTkSuQmCC') !important;
      background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAOBAMAAAA23ZrAAAAAG1BMVEUAAAD////////////////////////////////rTT7CAAAACHRSTlMAv59Af2DfIJNcE8UAAABhSURBVAjXY8AGWOGs4mAGCQMo27FDgLEJymZsU2GQUCiAcCQcGBib2FvAbJZWIF+BXQysiU2BAaQjQgHEYW4FSjAwt0H0OAAl2D2SIRyghElHWwHU8ibmjqQAqAQ7iIEJAKoEDhs04WuLAAAAAElFTkSuQmCC');
      background-color: transparent !important;
      background-size: contain;
      background-position: center;

      &::after {
        display: none !important;
      }
    }
    .is-checked .el-checkbox__inner {
      // background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAOBAMAAAA23ZrAAAAAG1BMVEUAAAD////////////////////////////////rTT7CAAAACHRSTlMAv59Af2DfIJNcE8UAAABhSURBVAjXY8AGWOGs4mAGCQMo27FDgLEJymZsU2GQUCiAcCQcGBib2FvAbJZWIF+BXQysiU2BAaQjQgHEYW4FSjAwt0H0OAAl2D2SIRyghElHWwHU8ibmjqQAqAQ7iIEJAKoEDhs04WuLAAAAAElFTkSuQmCC') !important;
      background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAOBAMAAAA23ZrAAAAAG1BMVEUAAAD////////////////////////////////rTT7CAAAACHRSTlMA33+/IJ9AYGk5f3IAAABPSURBVAjXY8ALnCwajWBs147G4A4hCJtFoiOBQaNDBMzh6GhjYGDtaAZzLDoaGBjYOjoU4Bx2KMexox2hjEWiEWSAAdzowI4mJEuFGPADACzaFDeYKiYwAAAAAElFTkSuQmCC');
    }
  }
}
</style>
