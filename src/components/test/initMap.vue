<!--
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-10-07 17:05:02
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2023-10-17 15:47:39
 * @FilePath: \funcity-ide\src\components\test\initMap.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div id="map" ref="container"></div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import FuncityMap from '@/map/service/FuncityMap';

const container = ref();

onMounted(() => {
  const map = new FuncityMap('map');
  window.map = map;
});
</script>

<style lang="scss" scoped>
#map {
  top: 0;
  left: 0;
  position: absolute;
  width: 100vw;
  height: 100vh;
}
</style>
