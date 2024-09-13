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
// import ScaleBox from '@/utils/scale';
import { nextTick, onMounted } from 'vue';
// This starter template is using Vue 3 experimental <script setup> SFCs
// Check out https://github.com/vuejs/rfcs/blob/script-setup-2/active-rfcs/0000-script-setup.md
// const token = window.localStorage.getItem('bi_token');
// 自适应分辨率
// const initScale = () => {
//   const scale = new ScaleBox({
//     width: 1920,
//     height: window.innerHeight,
//     element: document.querySelector('.app'),
//     status: 'width'
//   });
//   scale.setScale();
// };
// const { proxy } = getCurrentInstance();
onMounted(() => {
  nextTick(() => {
    // window.loading = proxy.$Loading;
    // console.log(
    //   '%c [ window.loading ]-33',
    //   'font-size:13px; background:#a39f44; color:#e7e388;',
    //   window.loading
    // );
    // initScale();
  });
});
</script>

<style lang="scss">
/* 增加禁止双击选中 */
* {
  -webkit-user-select: none; /* Chrome, Safari, Opera */
  -moz-user-select: none; /* Firefox */
  -ms-user-select: none; /* Internet Explorer/Edge */
  user-select: none; /* Standard syntax */
}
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
