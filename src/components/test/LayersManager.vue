<template>
  <div class="test" ref="container"></div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue';
import useMap from '@/hooks/useMap';
import useGUI from '@/hooks/useGUI';

import LayerManager from '@/funcity/core/LayerManager/index';

const { gui } = useGUI();
const container = ref();

// eslint-disable-next-line sonarjs/cognitive-complexity
onMounted(() => {
  if (container.value) {
    const map = useMap(container.value);
    const layerManager = new LayerManager(map);
    layerManager.log();
    window.layerManager = layerManager;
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

      const testLayer = new window.maptalks.TileLayer('test', {
        urlTemplate: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png',
        subdomains: ['a', 'b', 'c', 'd'],
        attribution:
          "&copy; <a href='http://osm.org'>OpenStreetMap</a> contributors, &copy; <a href='https://carto.com/'>CARTO</a>"
      });
      if (gui.value) {
        layerManager.list.forEach((item) => {
          const cache = Object.keys(item);
          const folder = gui.value.addFolder(item.label);
          cache.forEach((key) => {
            if (['zIndex', 'visible'].includes(key)) {
              folder.add(item, key);
            }
          });
        });
        const f2 = gui.value.addFolder('图层增删');
        f2.add({ isAdd: false }, 'isAdd').onChange((val) => {
          if (val) {
            layerManager.add(testLayer);
            alert('图层已添加');
          } else {
            layerManager.remove('test');
          }
        });
      }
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
