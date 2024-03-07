<!--
 * @Author: Su
 * @Date: 2024-02-27 16:27:59
 * @LastEditTime: 2024-03-05 16:35:48
 * @LastEditors: su
 * @Description: 
 * @FilePath: \funcity-ide\src\components\ft-element\dialog.vue
-->
<template>
  <el-dialog
    class="ft-dialog"
    :title="title"
    v-model="visibleDialog"
    :width="width"
    destroy-on-close
    :fullscreen="false"
    :append-to-body="true"
  >
    <slot />
  </el-dialog>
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
:deep(.el-dialog__body) {
  padding: 10px 20px !important;
}
</style>
