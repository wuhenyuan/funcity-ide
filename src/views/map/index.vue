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
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
}
</style>
