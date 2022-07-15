<!--
 * @Description:
 * @Autor: xjh
 * @Date: 2022-07-07 10:45:57
 * @LastEditors: xjh
 * @LastEditTime: 2022-07-07 10:59:37
-->
<template>
  <div id="map" ref="mapDom"></div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import FtThree from '@/map';

const mapDom = ref(null);
onMounted(() => {
  const threeMap = new FtThree({ canvas: mapDom.value });
  console.log(threeMap);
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
