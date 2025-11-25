<!--
 * @Author: Su
 * @Date: 2023-12-06 15:03:11
 * @LastEditTime: 2024-05-29 11:49:20
 * @LastEditors: su
 * @Description: 分享
 * @FilePath: \funcity-ide\src\views\view\index.vue
-->
<template>
  <div v-if="state.loading" class="shareScreenBox">
    <template v-if="state.hasPassword">
      <div class="release-mark flex flex-column flex-center">
        <!-- <div class="password-container"> -->
        <div class="title fs-12">已打开密码保护，请输入密码</div>
        <div class="flex">
          <ft-input v-model="state.password" type="password"></ft-input>
          <el-button type="primary" @click="handleSubmit">确认</el-button>
          <!-- </div> -->
        </div>
      </div>
    </template>
    <template v-else>
      <viewIndex :has-password="state.hasPassword" :password="state.password"></viewIndex>
    </template>
  </div>
</template>

<script setup>
import viewIndex from '@/views/view/index.vue';
import { ElMessage } from 'element-plus';
import { nextTick, onMounted, reactive } from 'vue';
// eslint-disable-next-line import/no-cycle
import { getOpenCheck } from '@/api/visual';
import { useRouter } from 'vue-router';
// import { useStore } from 'vuex';

// const store = useStore();
const router = useRouter();
const state = reactive({
  id: '',
  loading: false,
  // 调试 默认有密码
  hasPassword: false,
  password: ''
});

// 验证是否需要密码校验
const getCheck = (params) => {
  getOpenCheck(params).then((res) => {
    const { result, code } = res.data;
    if ([500].includes(res.data.code)) {
      router.push({
        path: `/linkLoseEfficacy`
      });
    }
    if (code === 200) {
      if (!result && state.hasPassword) {
        ElMessage.error('密码错误');
      } else {
        state.hasPassword = !result;
        state.loading = true;
      }
    }
  });
};
const handleSubmit = () => {
  if (!state.password) {
    ElMessage.error('请输入密码');
    return;
  }
  getCheck({ id: state.id, password: state.password });
  // state.hasPassword = false;
};
onMounted(() => {
  nextTick(() => {
    const { href } = window.location;
    const params = href.split('-');
    // eslint-disable-next-line prefer-destructuring
    state.id = params[1];
    getCheck({ id: state.id });
  });
  // const { shareInfo } = store.state.active;
  // state.hasPassword = shareInfo.hasPassword;
});
</script>

<style lang="scss" scoped>
.shareScreenBox {
  width: 100%;
  height: 100%;
  .release-mark {
    width: 100%;
    height: 100%;
    color: var(--ft-color-white);
    text-align: left;
    background-color: #181a24;
    & > div {
      width: 370px;
      margin: 5px 0;
    }
    :deep(.ft-input) {
      height: 30px;
      margin-right: 10px;
    }
    :deep(.el-button) {
      border-radius: 6px;
      color: var(--ft-color-white);
      padding: 7px 20px;
      border-color: var(--system-color);
      background-image: var(--system-linear-color);
    }
  }
}
</style>
