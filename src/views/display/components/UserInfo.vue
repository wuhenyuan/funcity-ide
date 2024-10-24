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
    <!-- <el-avatar class="user-image" v-if="avatar" :src="avatar" fit="contain" />
    <img class="user-image" v-else src="@img/login/head.png" alt="" /> -->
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
            <el-dropdown-item icon="el-icon-switch-button" command="docuemnt">
              帮助文档
            </el-dropdown-item>
            <el-dropdown-item icon="el-icon-switch-button" command="logout">
              退出登录
            </el-dropdown-item>
            <!-- <el-dropdown-item icon="el-icon-document" command="docuemnt">帮助文档</el-dropdown-item> -->
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>
<script setup>
import { defineProps, onMounted, reactive } from 'vue';
import { logout } from '@/api/login';
import { getActive, deleteStorageAll, setActive } from '@/utils/auth';
import { useStore } from 'vuex';
import { ElMessage } from 'element-plus';
import { useRouter } from 'vue-router';

const store = useStore();
const router = useRouter();
const { VITE_APP_WEBSITE_HOME, VITE_APP_PUBLIC_PATH } = process.env;
defineProps({
  visible: {
    type: Boolean,
    default: false
  }
});
const state = reactive({
  currentUser: '黄某人',
  avatar: '',
  editPasswordVisible: false
});
// 获取文档地址
// const { VITE_APP_DOCUMENT } = process.env;
const handleCommand = (command) => {
  switch (command) {
    case 'setting':
      ElMessage.warning('功能完善中...');
      break;
    case 'logout':
      logout().then(() => {
        deleteStorageAll();
        store.commit('updateActiveField', {
          fields: ['userInfo'],
          value: ['']
        });
        if (VITE_APP_WEBSITE_HOME) {
          setActive('routePath', `${VITE_APP_PUBLIC_PATH}`);
          window.open(`${VITE_APP_WEBSITE_HOME}`, '_self');
        } else
          router.replace({ path: '/login', query: { redirect: router.currentRoute.fullPath } });
      });

      break;
    // case 'docuemnt':
    //   break;
    case 'docuemnt':
      ElMessage.warning('功能完善中...');
      //   window.open(VITE_APP_DOCUMENT);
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
  } else {
    // handleCommand('logout');
  }
});
</script>
<style lang="scss" scope>
.header-user {
  height: 40px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  .user-image {
    width: 26px;
    height: 26px;
    border: 1px solid #ffffff;
    border-radius: 50%;
    margin: 0 10px;
  }
  .user-setting {
    padding: 0 20px 0 0;
    cursor: pointer;
  }
  .user-name {
    font-size: 14px;
    color: #bfbfbf;
    & > span {
      color: #ffffff;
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
        color: #ffffff;
      }
    }
  }
}
</style>
