<!--
 * @Author: your name
 * @Date: 2021-04-22 16:14:10
 * @LastEditTime: 2024-03-29 10:39:00
 * @LastEditors: su
 * @Description: In User Settings Edit
 * @FilePath: \funcity-ide\src\App.vue
-->
<template>
  <RouterView />
</template>

<script setup>
import { nextTick, onMounted, watch } from 'vue';
import { useRouter } from 'vue-router';
import { systemNotice } from '@/utils/websocket';
import { getRoleRight, getUserMenuTree } from '@/api/login';
import { getToken } from '@/utils/auth';
import { useStore } from 'vuex';
import { whiteList } from '@/option/config';
import { ElMessage } from 'element-plus';

const router = useRouter();
const store = useStore();
// 路由白名单
// 获取菜单列表
const getMenuTree = () => {
  const { userTree, infoByApplication } = store.state.active;
  const token = getToken();
  if (!userTree && token && !infoByApplication) {
    getUserMenuTree().then((res) => {
      const { result, code } = res.data;
      if (code === 200) {
        store.commit('updateActiveField', {
          fields: ['userTree'],
          values: [...result]
        });
      } else if (code === 983) {
        router.push('/expired');
      }
    });
    getRoleRight().then((res) => {
      const { result, code, message } = res.data;
      if (code === 200) {
        store.commit('updateActiveField', {
          fields: ['infoByApplication'],
          values: [result]
        });
      } else {
        ElMessage.error(message);
      }
    });
  }
};
watch(
  () => router.currentRoute.value,
  (newValue) => {
    const { name } = newValue;
    if (!name) return;
    if (name === 'Login') {
      localStorage.clear();
      window.exportData = null;
      // 关闭系统通知
      systemNotice(false);
    } else if (!whiteList.includes(name)) {
      // 开启系统通知
      systemNotice(true);
      getMenuTree();
    }
  },
  { immediate: true }
);
onMounted(() => {
  nextTick(() => {});
});
</script>

<style lang="scss">
/* 增加禁止双击选中 */
// * {
//   -webkit-user-select: none; /* Chrome, Safari, Opera */
//   -moz-user-select: none; /* Firefox */
//   -ms-user-select: none; /* Internet Explorer/Edge */
//   user-select: none; /* Standard syntax */
// }
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  width: 100%;
  height: 100%;
}
/* 二级菜单自定义 */
.nav-container {
  .el-menu--popup {
    padding: 0;
  }
}
</style>
