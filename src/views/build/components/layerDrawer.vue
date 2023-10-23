<!--
 * @Author: Su
 * @Date: 2023-10-16 11:22:40
 * @LastEditTime: 2023-10-23 19:08:13
 * @LastEditors: sudongpeng denny@frontop.cn
 * @Description:
 * @FilePath: \funcity-ide\src\views\build\components\layerDrawer.vue
-->
<template>
  <div class="layer-drawer">
    <el-tabs type="border-card" class="tabs-container">
      <el-tab-pane label="图层">
        <layerListCom :list="state.layerList"></layerListCom>
      </el-tab-pane>
      <!-- <el-tab-pane label="历史记录"></el-tab-pane>
      <el-tab-pane label="警告"></el-tab-pane> -->
    </el-tabs>
    <div class="drawer-footer flex">
      <i
        v-for="item in state.footer"
        :key="item.id"
        :class="`iconfont iconfont-${item.icon}`"
        :title="item.title"
        @click="handleClickBtn(item)"
        :disabled="item.disabled"
      ></i>
    </div>
  </div>
</template>

<script setup>
import { defineEmits, onMounted, reactive, watch } from 'vue';
import layerListCom from '@/views/build/components/layerList.vue';
import store from '../../../store';

const emits = defineEmits(['handleBtn']);
const state = reactive({
  footer: [
    { id: 1, title: '复制', icon: 'copy', disabled: false },
    { id: 2, title: '新增图层', icon: 'tianjia', disabled: false },
    { id: 3, title: '删除图层', icon: 'shanchu1', disabled: false }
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
      }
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
      state.layerList.push(...state.defaultLayer);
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
.drawer-footer {
  justify-content: flex-end;
  height: 30px;
  line-height: 30px;
  border-top: 1px solid #000;
  box-sizing: border-box;
  i {
    margin-right: 10px;
    color: #fff;
    font-size: 12px;
    cursor: pointer;
    &:hover {
      color: #8b58e7;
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
    height: 35px;
  }
  .el-tabs__content {
    height: calc(100% - 35px);
    overflow-y: auto;
    box-sizing: border-box;
  }
}
</style>
