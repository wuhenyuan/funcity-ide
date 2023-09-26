<template>
  <div class="test" ref="container"></div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import useMap from '@/hooks/useMap';
import LayerManager from '@/class/LayerManager';

const container = ref();

onMounted(() => {
  if (container.value) {
    const map = useMap(container.value);
    const layerManager = new LayerManager(map);
    console.log('layerManager', layerManager);
  }
});
</script>

<style lang="scss" scoped>
.test {
  position: relative;
  width: 100%;
  height: 100%;
}
</style>
