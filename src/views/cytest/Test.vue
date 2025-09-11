<!--
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2025-07-07 15:28:04
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2025-07-07 15:53:06
 * @FilePath: \funcity-ide\src\views\cytest\Test.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div id="map"></div>
</template>

<script setup>
// eslint-disable
import { onBeforeUnmount, onMounted } from 'vue';
import TestMap from '../../test_map/service/testmap_chao';

function init() {
  const map = new TestMap(document.getElementById('map'));
  window.map = map;
}
onMounted(() => {
  init();
});
onBeforeUnmount(() => {
  window.map.destroy();
});
</script>

<style>
#map {
  width: 100%;
  height: 100%;
}
</style>
