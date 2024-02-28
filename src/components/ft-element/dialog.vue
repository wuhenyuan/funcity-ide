<!--
 * @Author: Su
 * @Date: 2024-02-27 16:27:59
 * @LastEditTime: 2024-02-27 16:58:08
 * @LastEditors: su
 * @Description: 
 * @FilePath: \funcity-ide\src\components\ft-element\dialog.vue
-->
<template>
  <div class="ft-dialog">
    <el-dialog :title="title" v-model="visibleDialog" :width="width" destroy-on-close>
      <slot />
    </el-dialog>
  </div>
</template>

<script setup>
import { computed, defineProps } from 'vue';

const props = defineProps({
  visible: {
    type: Boolean,
    default: true
  },
  width: {
    type: Number,
    default: 800
  },
  title: {
    type: String,
    default: ''
  },
  showClose: {
    type: Boolean,
    default: true
  }
});
const visibleDialog = computed(() => {
  return props.visible;
});
</script>

<style lang="scss" scoped>
:deep(.el-dialog) {
  .el-dialog__header {
    text-align: left;
  }
  .el-dialog__body {
    padding: 10px 20px;
  }
}
</style>
