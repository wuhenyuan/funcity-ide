<!--
 * @ Author: Your name
 * @ Create Time: 2024-09-02 15:51:49
 * @ Modified by: Your name
 * @ Modified time: 2024-09-04 11:52:56
 * @ Description: 传送
 -->

<template>
  <el-dialog
    title="场景传送"
    custom-class="common-dialog project-dialog transmission-dialog"
    :top="0"
    :width="550"
    v-model="isVisible"
    :destroy-on-close="true"
    @close="onClose"
  >
    <el-form-item label="需要传送的用户名：">
      <ft-input v-model="state.userName"></ft-input>
    </el-form-item>
    <!-- <el-form-item label="需要传送的场景状态：">
      <ft-select :multiple="true" v-model="state.status" :dic="state.statusList"></ft-select>
    </el-form-item> -->
    <div class="dialog-footer">
      <el-button type="primary" @click="onClose">取消</el-button>
      <el-button type="primary" @click="handleSubmit">确定</el-button>
    </div>
  </el-dialog>
</template>

<script setup>
import { defineProps, defineEmits, computed, reactive, onMounted } from 'vue';
import { getCityScenesSend } from '@/api/visual';
// import { getCityLayersRelationList } from '@/api/build';
import { ElMessage } from 'element-plus';
import { getActive } from '@/utils/auth';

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
const isVisible = computed(() => {
  return props.visible;
});
const state = reactive({
  userName: '',
  statusList: [],
  status: null
});
const onClose = () => {
  emits('close');
};
// 获取状态列表
// const getStatusList = () => {
//   getCityLayersRelationList(props.info.id).then((res) => {
//     const { result, code } = res.data;
//     if (code === 200) {
//       state.statusList = result.map((item) => {
//         return { label: item.name, value: item.tableId };
//       });
//     }
//   });
// };
const handleSubmit = () => {
  if (!state.userName) {
    ElMessage.error('请输入用户名');
  }
  // else if (!state.status) {
  //   ElMessage.error('请选择状态');
  // }
  else if (state.userName === getActive('userInfo').userName) {
    ElMessage.warning('不允许传送给本人!');
  } else {
    const params = {
      username: state.userName,
      moduleId: props.info.id,
      status: props.info.status,
      applicationCode: 'City'
      // stateIds: state.status
    };
    getCityScenesSend(params).then((res) => {
      const { message, code } = res.data;
      if (code !== 985) {
        ElMessage.success('传送场景成功!');
      } else {
        ElMessage.error(message);
      }
      onClose();
    });
  }
};
onMounted(() => {
  // getStatusList();
});
</script>

<style lang="scss" scoped>
.transmission-dialog {
  :deep(.el-select) {
    width: 100% !important;
  }
}
</style>
