<!--
 * @Author: your name
 * @Date: 2021-04-22 16:58:42
 * @LastEditTime: 2022-08-03 15:44:47
 * @LastEditors: su
 * @Description: In User Settings Edit
 * @FilePath: \vue3_vite_template\src\views\home.vue
-->
<template>
  <div id="index" v-loading="loading">
    <Map></Map>
    <HeaderMenu></HeaderMenu>
    <div id="container" v-if="activePage">
      <component :is="DefineAsyncComponent({ loader: Modeuls[activePage] })" />
    </div>
  </div>
</template>

<script setup>
import { requireComponent, getUrl } from '@/views/index';
import { provide, ref, defineAsyncComponent, watch, onMounted } from 'vue';
import headerInfo from '@/config/headerConfig';
import HeaderMenu from '../components/HeaderMenu/index.vue';
import Map from './map/index.vue';

// vite加载指定路径的所有模块
const Modeuls = requireComponent;
const DefineAsyncComponent = defineAsyncComponent;
// 地图初始化加载完成 -- 准备加载地图倾斜
const loading = ref(false);
const activePage = ref(null);
const isPage = ref('');
provide('isPage', isPage);
// 显示返回按钮
const showReturn = ref(false);

const getPage = (res) => {
  isPage.value = headerInfo[res - 1]?.page || '';
  showReturn.value = res >= 0;
  // 第一个页面不显示返回按钮
  if (res === 1) {
    showReturn.value = false;
    activePage.value = getUrl(isPage.value);
  } else if (res > headerInfo.length || res < 0) {
    activePage.value = getUrl(headerInfo[0]?.page);
  } else {
    activePage.value = getUrl(isPage.value);
  }
};
// 监听页面切换
watch(
  () => isPage.value,
  (n) => {
    if (n?.name) {
      activePage.value = getUrl(n?.page);
    }
  }
);
onMounted(() => {
  getPage(1);
});
</script>

<style lang="scss" scoped>
#index {
  width: 100%;
  height: 100%;
  position: relative;
  #container {
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    position: absolute;
    pointer-events: none;
  }
}
</style>
