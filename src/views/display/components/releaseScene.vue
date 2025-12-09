<!--
 * @ Author: Your name
 * @ Create Time: 2024-08-23 17:35:54
 * @ Modified by: Your name
 * @ Modified time: 2024-09-10 15:53:05
 * @ Description: 发布配置
 -->
<template>
  <el-dialog
    v-model="isVisible"
    title="发布配置"
    custom-class="common-dialog project-dialog share-dialog"
    :top="0"
    :width="550"
    :destroy-on-close="true"
    @close="onClose"
  >
    <div class="list">
      <div class="list-item">场景名称：</div>
      <div class="list-value">{{ state.name }}</div>
    </div>
    <template v-if="state.status">
      <div class="list">
        <el-checkbox v-model="state.status" label="发布状态"></el-checkbox>
      </div>
      <div class="list">
        <div class="list-item">发布地址:</div>
        <div class="list-value">
          <ft-input v-model="state.url" :readonly="true" />
        </div>
      </div>
    </template>
    <div v-if="!state.status" class="dialog-footer">
      <el-button type="primary" @click="handleRelease(true)">配置发布</el-button>
    </div>
  </el-dialog>
</template>

<script setup>
import { defineProps, defineEmits, computed, reactive, watch } from 'vue';
import { cityScenePublish } from '@/api/visual';

const emits = defineEmits(['close']);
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
const state = reactive({
  // 当前场景是否已发布
  status: false,
  name: '',
  url: '',
  expirationTime: '',
  path: ''
});
const isVisible = computed(() => {
  return props.visible;
});
const handleRelease = (isPublish) => {
  cityScenePublish(props.info.id, isPublish).then((res) => {
    const { result, code } = res.data;
    if (code === 200) {
      const { VITE_APP_RESOURCE_BASE_URL } = getAllEnv();
      state.url = VITE_APP_RESOURCE_BASE_URL + result.path;
      state.status = result.status;
      state.path = result.path;
    }
  });
};
const onClose = () => {
  emits('close', {
    status: state.status,
    path: state.path,
    type: '发布'
  });
};
watch(
  () => props.info,
  (n) => {
    state.name = n.name;
    state.status = n.status;
    state.path = n.path;
    state.url = n.status ? `${getEnv('VITE_APP_RESOURCE_BASE_URL')}${n.path}` : '';
  },
  { deep: true }
);
watch(
  () => state.status,
  (n) => {
    if (!n) {
      handleRelease(false);
    }
  }
);
</script>

<style></style>
