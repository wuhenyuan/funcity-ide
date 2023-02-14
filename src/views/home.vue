<!--
 * @Author: your name
 * @Date: 2021-04-22 16:58:42
 * @LastEditTime: 2023-02-10 10:07:41
 * @LastEditors: su
 * @Description: In User Settings Edit
 * @FilePath: \vue3_vite_template\src\views\home.vue
-->
<template>
  <div id="index" v-loading="loading">
    <Map></Map>
    <div class="resizeContainer">
      <HeaderMenu></HeaderMenu>
      <div id="container" v-if="activePage" :class="activePage">
        <component :is="DefineAsyncComponent({ loader: Modeuls[getUrl(activePage)] })" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { requireComponent, getUrl } from '@/views/index';
import { provide, ref, defineAsyncComponent, watch, onMounted, nextTick } from 'vue';
// import headerInfo from '@/config/headerConfig';
import HeaderMenu from '../components/HeaderMenu/index.vue';
import Map from './map/index.vue';
import ScaleBox from '../utils/scale';

// vite加载指定路径的所有模块
const Modeuls = requireComponent;
const DefineAsyncComponent = defineAsyncComponent;
// 地图初始化加载完成 -- 准备加载地图倾斜
const loading = ref(false);
// 默认初始化页面
const defaultPage = 'demo';
const activePage = ref(null);
provide('activePage', activePage);

// 监听页面切换
watch(
  () => activePage.value,
  (n) => {
    activePage.value = n;
  }
);
// 自适应分辨率--高度自适应
const initScale = () => {
  const scale = new ScaleBox({
    width: 1920,
    height: 1080,
    element: document.querySelector('.resizeContainer'),
    status: 'height'
  });
  scale.setScale();
};
onMounted(() => {
  nextTick(() => {
    initScale();
    activePage.value = defaultPage;
  });
});
</script>

<style lang="scss" scoped>
#index {
  width: 100%;
  height: 100%;
  position: relative;
  background: #000;
  #container {
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    position: absolute;
    pointer-events: none;
    overflow: hidden;
    & > * {
      -moz-user-select: none;
      -webkit-user-select: none;
      -ms-user-select: none;
      -khtml-user-select: none;
      user-select: none;
    }
  }
}
</style>
