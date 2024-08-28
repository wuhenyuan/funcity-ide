<!--
 * @ Author: Your name
 * @ Create Time: 2024-08-21 16:33:35
 * @ Modified by: Your name
 * @ Modified time: 2024-08-27 09:34:15
 * @ Description: 场景分享
-->
<template>
  <el-dialog
    title="场景详情"
    custom-class="common-dialog project-dialog share-dialog"
    :top="0"
    :width="550"
    v-model="isVisible"
    :destroy-on-close="true"
    @close="onClose"
  >
    <div class="list">
      <div class="list-item">场景名称：</div>
      <div class="list-value">{{ state.name }}</div>
    </div>
    <!-- 场景已分享 -->
    <template v-if="state.status">
      <div class="list">
        <el-checkbox label="分享状态" v-model="state.status"></el-checkbox>
      </div>
      <div class="list">
        <div class="list-item">链接：</div>
        <div class="list-value">
          <ft-input v-model="state.url" :disabled="true" />
        </div>
      </div>
    </template>
    <!-- 场景未分享 -->
    <div class="list">
      <el-checkbox label="加密分享" v-model="state.hasPassword"></el-checkbox>
    </div>
    <div class="list" v-if="state.status && state.hasPassword">
      <div class="list-item">密码</div>
      <div class="list-value flex flex-align-center">
        <ft-input v-model="state.password"></ft-input>
        <span class="change-password">
          <i class="iconfont iconfont-shuaxin"></i>
        </span>
      </div>
    </div>
    <div class="list">
      <el-checkbox label="设置分享截止时间" v-model="state.hasExpirationTime"></el-checkbox>
    </div>
    <div class="list" v-if="state.hasExpirationTime">
      <div class="list-item">有效期至</div>
      <el-date-picker
        placeholder="不选默认永久"
        v-model="state.expirationTime"
        type="datetime"
        :format="state.pickerOptions.datetimeFormat"
        :value-format="state.pickerOptions.datetimeFormat"
        popper-class="examine-date"
        :shortcuts="state.pickerOptions.shortcuts"
        @change="dateChange"
      />
    </div>

    <div class="dialog-footer" v-if="!state.status">
      <el-button type="primary" @click="handleSubmit">分享场景</el-button>
    </div>
  </el-dialog>
</template>

<script setup>
import { defineProps, defineEmits, computed, reactive, watch } from 'vue';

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

const getTimeValue = (val) => {
  const date = new Date();
  date.setDate(date.getDate() + val);
  return date;
};
const state = reactive({
  // 当前场景是否已分享
  status: false,
  name: '',
  url: '',
  password: '',
  expirationTime: '',
  pickerOptions: {
    datetimeFormat: 'YYYY-MM-DD HH:mm:ss',
    shortcuts: [
      {
        text: '七天',
        value: getTimeValue(7)
      },
      {
        text: '一个月',
        value: () => getTimeValue(30)
      },
      {
        text: '半年',
        value: getTimeValue(365 / 2)
      },
      {
        text: '一年',
        value: getTimeValue(365)
      },
      {
        text: '永久',
        value: getTimeValue(365 * 100)
      }
    ]
  }
});
const isVisible = computed(() => {
  return props.visible;
});
const onClose = () => {
  emits('close');
};
const dateChange = (val) => {
  state.expirationTime = val;
};
// 点击分享场景按钮
const handleSubmit = () => {
  state.status = true;
  // 判断时间是否为空 为空赋值为永久
  if (!state.expirationTime) state.expirationTime = getTimeValue(365 * 100);
};
watch(
  () => props.info,
  (n) => {
    state.name = n.name;
  },
  { deep: true }
);
</script>

<style lang="scss" scoped>
.list {
  display: flex;
  align-items: center;
  margin: 10px 0;
  .list-item {
    min-width: 72px;
    text-align: left;
    color: var(--system-text-color);
    font-size: 14px;
  }
  .list-value {
    flex: 1;
    text-align: left;
    color: var(--system-text-color);
    font-size: 14px;
  }
}
:deep(.el-checkbox) {
  .el-checkbox__label {
    color: var(--system-text-color);
  }
}
</style>
