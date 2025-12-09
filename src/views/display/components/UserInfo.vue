<!--
 * @Author: your name
 * @Date: 2023-04-23 14:08:28
 * @LastEditTime: 2024-08-22 09:42:07
 * @LastEditors: su
 * @Description: 
 * @FilePath: \funcity-ide\src\views\display\components\UserInfo.vue
-->
<template>
  <div class="header-user">
    <el-badge :value="state.roleInfo?.roleName || '普通用户'" class="item">
      <el-avatar v-if="avatar" class="user-image" :src="avatar" fit="contain" />
      <img v-else class="user-image" src="@img/login/head.png" alt="" />
    </el-badge>
    <div class="user-setting">
      <el-dropdown :teleported="false" trigger="click" @command="handleCommand">
        <span class="el-dropdown-link">
          <span class="user-name"
            >欢迎你! <span>{{ state.currentUser }}</span></span
          >
          <i class="el-icon-arrow-down el-icon--right"></i>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item v-for="item in state.menu" :key="item" :command="item.command">
              <span style="margin-right: 5px" :class="`fs-12 iconfont ${item.icon}`"></span>
              {{ item.label }}
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
    <div class="endTime">账号有效期至:{{ state.roleInfo?.endTime }}</div>
  </div>
</template>
<script setup>
import { defineProps, onMounted, reactive, watch } from 'vue';
import { getActive, deleteStorageAll } from '@/utils/auth';
import { openUniqueWindow } from '@/utils/http';
import { useStore } from 'vuex';
import { ElMessage } from 'element-plus';
import { useRouter } from 'vue-router';

const store = useStore();
const router = useRouter();
defineProps({
  visible: {
    type: Boolean,
    default: false
  }
});
const { VITE_APP_WEBSITE_PAY, VITE_APP_WEBSITE_ORDER } = getAllEnv();
const state = reactive({
  currentUser: '游客',
  avatar: '',
  editPasswordVisible: false,
  menu: [
    { label: '会员购买', icon: 'iconfont-zhanghao', command: 'buy' },
    { label: '我的订单', icon: 'iconfont-viewList-fill', command: 'order' },
    { label: '退出登录', icon: 'iconfont-tuichudenglu', command: 'logout' }
  ],
  roleInfo: null
});
const handleCommand = (command) => {
  switch (command) {
    case 'buy':
      if (VITE_APP_WEBSITE_PAY) openUniqueWindow(VITE_APP_WEBSITE_PAY);
      break;
    case 'order':
      if (VITE_APP_WEBSITE_ORDER) openUniqueWindow(VITE_APP_WEBSITE_ORDER);
      break;
    case 'setting':
      ElMessage.warning('功能完善中...');
      break;
    case 'logout':
      deleteStorageAll();
      localStorage.clear();
      store.commit('updateActiveField', {
        fields: ['userInfo'],
        value: ['']
      });
      router.replace({ path: '/login', query: { redirect: router.currentRoute.fullPath } });
      break;
    case 'docuemnt':
      ElMessage.warning('功能完善中...');
      break;
    default:
      break;
  }
};
onMounted(() => {
  const userInfo = getActive('userInfo');
  if (userInfo) {
    store.commit('updateActiveField', {
      fields: ['userInfo'],
      value: [{ ...userInfo }]
    });
    const { userName, avatar } = userInfo;
    if (userName) state.currentUser = userName;
    if (avatar) state.avatar = avatar;
  }
});
watch(
  () => store.state.active.infoByApplication,
  (newVal) => {
    if (newVal) {
      state.roleInfo = newVal.userInfo.roleAuthorizationList.find(
        (item) => item.applicationCode === 'City'
      );
    }
  }
);
</script>
<style lang="scss" scope>
.header-user {
  height: 60px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  position: relative;
  .user-image {
    width: 28px;
    height: 28px;
    border: 1px solid var(--ft-color-white);
    border-radius: 50%;
    margin: 0 10px;
    background: var(--system-text-color);
  }
  .user-setting {
    padding: 0 20px 0 0;
    cursor: pointer;
  }
  .user-name {
    font-size: 14px;
    color: #bfbfbf;
    & > span {
      color: var(--ft-color-white);
    }
  }
  .team-group {
    font-size: 14px;
    color: #bfbfbf;
    margin: 0 10px;
  }
}
.dropdown-team-layout {
  .el-dropdown-menu__item:nth-child(2) {
    padding: 0;
    & > span .el-popover__reference {
      display: inline-block;
      padding: 0 20px;
    }
  }
}
.temspace-list-over {
  padding: 0;
  font-size: 12px;
  text-align: center;
  letter-spacing: 2px;
  color: #bfbfbf;
  width: fit-content;
  min-width: 90px;
  max-width: 200px;
  .team-list {
    border-bottom: 1px solid #383b47;
  }
  .team-list,
  .team-btn {
    padding: 5px 12px;
    & > div {
      padding: 2px 0;
      cursor: pointer;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      &:hover {
        color: var(--ft-color-white);
      }
    }
  }
}
.el-badge {
  .el-badge__content--danger {
    background-color: transparent !important;
    background-image: var(--system-linear-color) !important;
    border: none !important;
    letter-spacing: 1px;
    font-size: 10px;
    color: var(--system-text-color);
    right: calc(1px + var(--el-badge-size) / 2 + 8px);
  }
}
.endTime {
  font-size: 10px;
  font-style: normal;
  text-align: center;
  letter-spacing: 1px;
  white-space: nowrap;
  position: absolute;
  color: #bfbfbf;
  right: 10px;
  bottom: 2px;
}
</style>
