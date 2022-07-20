<!--
 * @Description:
 * @Autor: xjh
 * @Date: 2022-07-07 10:45:57
 * @LastEditors: wenrongz 2920356983@qq.com
 * @LastEditTime: 2022-07-20 11:44:50
-->
<template>
  <div id="map" ref="mapDom"></div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import FtThree from '@/map';

const mapDom = ref(null);
let threeMap = null;
onMounted(() => {
  threeMap = new FtThree({ canvas: mapDom.value });
  console.log(threeMap);
});
onBeforeUnmount(() => {
  threeMap.destroy();
});
</script>
<style lang="scss" scoped>
#map {
  width: 100vw;
  height: 100vh;
  position: absolute;
  top: 0;
}
</style>
