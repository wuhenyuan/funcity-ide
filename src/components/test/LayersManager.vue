<template>
  <div class="test" ref="container"></div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue';
import useMap from '@/hooks/useMap';
import LayerManager from '@/class/LayerManager/index';

const container = ref();

onMounted(() => {
  if (container.value) {
    const map = useMap(container.value);
    const layerManager = new LayerManager(map);
    layerManager.log();
    nextTick(() => {
      const { maptalks } = window;
      const gltfLayer = new maptalks.GLTFLayer('gltfLayer');
      layerManager.unshift(gltfLayer);
      const gltfMarker = new maptalks.GLTFMarker([113.33565432, 23.14565], {
        symbol: {
          url: `${window.location.origin}/model/building.glb`,
          modelHeight: 20 // model height,Unit is meters
        }
      });
      gltfLayer.addGeometry(gltfMarker);
    });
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
