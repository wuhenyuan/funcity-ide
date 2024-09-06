<!--
 * @ Author: Your name
 * @ Create Time: 2024-09-05 17:43:35
 * @ Modified by: Your name
 * @ Modified time: 2024-09-06 16:56:57
 * @ Description: 编辑场景
 -->

<template>
  <el-dialog
    title="编辑场景"
    custom-class="common-dialog edit-dialog"
    :top="0"
    :width="550"
    v-model="isVisible"
    :destroy-on-close="true"
    @close="onClose"
  >
    <el-form-item label="分组：" label-width="100">
      <ft-select v-model="state.groupId"></ft-select>
    </el-form-item>
    <el-form-item label="场景名称：" label-width="100">
      <ft-input v-model="state.name"></ft-input
    ></el-form-item>
  </el-dialog>
</template>

<script setup>
import {
  defineProps,
  defineEmits,
  computed,
  reactive,
  onUnmounted,
  onMounted,
  nextTick
} from 'vue';
// import { uuidPassword, formatDate } from '@/utils/util';
// import { getCityScenesShare } from '@/api/visual';
// import { useStore } from 'vuex';
// import { ElMessage } from 'element-plus';

const emits = defineEmits(['close']);
// const store = useStore();
const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  info: {
    type: Object,
    default: () => {}
  }
});
const isVisible = computed(() => {
  return props.visible;
});
const state = reactive({
  groupId: 0,
  name: ''
});
const onClose = () => {
  emits('close');
};
onMounted(() => {
  nextTick(() => {
    console.log('%c [  ]-55', 'font-size:13px; background:#f46863; color:#ffaca7;', props);
  });
});
onUnmounted(() => {
  onClose();
});
</script>
<style lang="scss" scoped>
.edit-dialog {
  :deep(.ft-select) {
    .el-select {
      width: 100%;
    }
  }
}
</style>
