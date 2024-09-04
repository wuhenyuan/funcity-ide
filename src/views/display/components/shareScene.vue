<!--
 * @ Author: Your name
 * @ Create Time: 2024-08-21 16:33:35
 * @ Modified by: Your name
 * @ Modified time: 2024-09-04 11:40:37
 * @ Description: 场景分享
-->
<template>
  <el-dialog
    title="场景分享详情"
    custom-class="common-dialog project-dialog share-dialog"
    :top="0"
    :width="550"
    v-model="isVisible"
    :destroy-on-close="true"
    @close="onClose"
  >
    <div class="list">
      <div class="list-item">场景名称：</div>
      <div class="list-value flex flex-justify-between flex-align-center">
        <span class="name">{{ state.name }}</span>
        <el-button v-if="state.status" type="primary" @click="copyMessage">复制分享信息</el-button>
      </div>
    </div>
    <!-- 场景已分享 -->
    <div v-show="state.status && state.url">
      <div class="list">
        <el-checkbox
          label="分享状态"
          v-model="state.status"
          @change="CityScenesShare"
        ></el-checkbox>
      </div>
      <div class="list">
        <div class="list-item">链接：</div>
        <div class="list-value">
          <ft-input v-model="state.url" :readonly="true" />
        </div>
      </div>
    </div>
    <!-- 场景未分享 -->
    <div class="list">
      <el-checkbox
        label="加密分享"
        v-model="state.hasPassword"
        @change="CityScenesShare"
      ></el-checkbox>
    </div>
    <div class="list" v-if="state.status && state.hasPassword">
      <div class="list-item">密码：</div>
      <div class="list-value flex flex-align-center">
        <ft-input v-model="state.password"></ft-input>
        <div class="change-password" @click="CityScenesShare">
          重置密码
          <!-- <i class="iconfont iconfont-shuaxin"></i> -->
        </div>
      </div>
    </div>
    <div class="list">
      <el-checkbox
        label="设置分享截止时间"
        v-model="state.hasExpirationTime"
        @change="dateChange"
      ></el-checkbox>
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
import { defineProps, defineEmits, computed, reactive, watch, onUnmounted } from 'vue';
import { uuidPassword, formatDate } from '@/utils/util';
import { getCityScenesShare } from '@/api/visual';
import { useStore } from 'vuex';
import { ElMessage } from 'element-plus';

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

const getTimeValue = (val) => {
  const date = new Date();
  date.setDate(date.getDate() + val);
  return date;
};
const state = reactive({
  baseUrl: process.env.VITE_APP_PUBLIC_PATH,
  // 当前场景是否已分享
  status: false,
  name: '',
  url: '',
  password: '',
  expirationTime: '',
  hasExpirationTime: false,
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
  emits('close', {
    hasPassword: state.hasPassword,
    password: state.password,
    status: state.status,
    type: '分享'
  });
};
const getSharePath = (shareCode) => {
  const base = window.location.hash ? `${window.location.origin}/#` : window.location.origin;
  return `${base}${state.baseUrl}shareScreen/${shareCode}`;
};
// CityScenesShare
const CityScenesShare = () => {
  if (state.hasPassword) state.password = uuidPassword(6);
  // 判断时间是否为空 为空赋值为永久
  if (!state.expirationTime)
    state.expirationTime = formatDate('YYYY-MM-DD HH:mm:ss', getTimeValue(365 * 100));
  const params = {
    shareStatus: state.status,
    password: state.hasPassword ? state.password : null,
    hasPassword: state.hasPassword,
    id: props.info.id,
    expirationTime: state.expirationTime,
    hasExpirationTime: state.hasExpirationTime
  };
  getCityScenesShare(params).then((res) => {
    const { result, code } = res.data;
    if (code === 200) {
      const { shareCode } = result;
      state.url = getSharePath(shareCode);
      // 将路径存入vuex 用于分享页面读取
      store.commit('updateActiveField', {
        fields: ['shareInfo'],
        values: [{ result, sharePath: state.url }]
      });
    }
  });
};
// 点击分享场景按钮 / 分享参数变化
const handleSubmit = () => {
  state.status = true;
  CityScenesShare();
};
const dateChange = () => {
  // state.expirationTime = val;
  if (state.status) handleSubmit();
};
const copyMessage = () => {
  const textRange = document.createElement('textarea');

  const innerText = `
    场景名称：${state.name}
    链接：${state.url}
    密码：${state.hasPassword ? state.password : '无'}
    有效期：${state.hasExpirationTime ? state.expirationTime : '永久'}
    `;
  document.body.appendChild(textRange);
  textRange.value = innerText.trim();
  textRange.select();
  if (document.execCommand('copy')) document.execCommand('copy');
  textRange.remove();
  ElMessage.success('分享链接已复制，请分享吧');
};
watch(
  () => props.info,
  (n) => {
    state.name = n.name;
    state.status = n.shareStatus;
    state.url = getSharePath(n.shareCode);
    state.hasExpirationTime = n.hasExpirationTime;
    state.expirationTime = n.expirationTime;
    // state.hasPassword = n.hasPassword;
    state.hasPassword = n.hasPassword;
    state.password = n.password;
  },
  { deep: true }
);
onUnmounted(() => {
  onClose();
});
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
  .change-password {
    cursor: pointer;
    text-align: center;
    width: 100px;
    text-decoration: underline;
    margin-left: 4px;
  }
}
:deep(.el-checkbox) {
  .el-checkbox__label {
    color: var(--system-text-color);
  }
}
</style>
