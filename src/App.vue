<!--
 * @Author: your name
 * @Date: 2021-04-22 16:14:10
 * @LastEditTime: 2023-10-09 17:26:02
 * @LastEditors: su
 * @Description: In User Settings Edit
 * @FilePath: \funcity-ide\src\App.vue
-->
<template>
  <RouterView />
</template>

<script setup>
import ScaleBox from '@/utils/scale';
import { nextTick, onMounted } from 'vue';
// This starter template is using Vue 3 experimental <script setup> SFCs
// Check out https://github.com/vuejs/rfcs/blob/script-setup-2/active-rfcs/0000-script-setup.md
// 自适应分辨率
const initScale = () => {
  const scale = new ScaleBox({
    width: 1920,
    height: 1080,
    element: document.querySelector('.fun-container'),
    status: 'heihgt'
  });
  scale.setScale();
};
onMounted(() => {
  nextTick(() => {
    initScale();
  });
});
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  width: 100%;
  height: 100%;
}
</style>
