<!--
 * @ Author: Your name
 * @ Create Time: 2024-09-05 17:43:35
 * @ Modified by: Your name
 * @ Modified time: 2024-09-09 18:01:11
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
      <ft-select :dic="state.groupList" v-model="state.groupId"></ft-select>
    </el-form-item>
    <el-form-item label="场景名称：" label-width="100">
      <ft-input v-model="state.name"></ft-input
    ></el-form-item>
    <div class="dialog-footer">
      <el-button type="info" @click="onClose">取消</el-button>
      <el-button type="primary" @click="handleSubmit">确定</el-button>
    </div>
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
  nextTick,
  watch
} from 'vue';
import { formatDate } from '@/utils/util';
// import { getCityScenesShare } from '@/api/visual';
import { useStore } from 'vuex';
import { cityScenesEdit } from '@/api/display';
import { ElMessage } from 'element-plus';
// import { ElMessage } from 'element-plus';

const emits = defineEmits(['close']);
const store = useStore();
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
  groupList: [{ label: '未分组', value: 0 }],
  groupId: 0,
  name: ''
});
const onClose = () => {
  emits('close');
};
const handleSubmit = () => {
  cityScenesEdit({
    id: props.info.id,
    name: state.name,
    updatedTime: formatDate(),
    groupId: state.groupId,
    stateId: 0
  }).then((res) => {
    if (res.data.code === 200) {
      ElMessage.success(res.data.message);
      emits('update');
      onClose();
    }
  });
};
watch(
  () => props.info,
  (n) => {
    state.name = n.name;
  },
  { immediate: true }
);
onMounted(() => {
  nextTick(() => {
    const { groupList } = store.state.active;
    state.groupList.push(
      ...groupList.map((item) => {
        return {
          ...item,
          label: item.name,
          value: item.id
        };
      })
    );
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
