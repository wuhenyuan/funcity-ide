<!--
 * @Author: Su
 * @Date: 2023-10-16 11:22:40
 * @LastEditTime: 2023-10-16 22:04:51
 * @LastEditors: su
 * @Description: 
 * @FilePath: \funcity-ide\src\views\build\components\layerDrawer.vue
-->
<template>
  <div class="layer-drawer">
    <el-tabs class="tabs-container">
      <el-tab-pane label="图层"></el-tab-pane>
      <el-tab-pane label="历史记录"></el-tab-pane>
      <el-tab-pane label="警告"></el-tab-pane>
    </el-tabs>
    <div class="drawer-footer flex">
      <i
        v-for="item in state.footer"
        :key="item.id"
        :class="`iconfont iconfont-${item.icon}`"
        :title="item.title"
        @click="handleClickBtn(item)"
      ></i>
    </div>
  </div>
</template>

<script setup>
import { defineEmits, reactive } from 'vue';

const emits = defineEmits(['handleBtn']);
const state = reactive({
  footer: [
    { id: 1, title: '复制', icon: 'copy' },
    { id: 2, title: '新增图层', icon: 'tianjia' },
    { id: 3, title: '删除图层', icon: 'shanchu1' }
  ]
});
// 底部按钮点击
const handleClickBtn = (params) => {
  emits('handleBtn', params);
  // switch (params) {
  //   case '复制':
  //     break;
  //   case '新增图层':
  //     break;
  //   case '删除图层':
  //     break;
  //   default:
  //     break;
  // }
};
</script>

<style lang="scss" scoped>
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
  }
}
</style>
