<template>
  <div class="wrap">
    <div class="test" ref="container"></div>
    <div class="info-window">
      geojsonData:
      <div>{{ geojsonDemoData }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import useMap from '@/hooks/useMap';
import DataLoader from '@/class/DataLoader';
import LayerManager from '@/class/LayerManager/index';

const container = ref();
const geojsonDemoData = ref();

onMounted(() => {
  const map = useMap(container.value);
  const dataLoader = new DataLoader(map);
  dataLoader
    .fetchGeoJson(`${window.location.origin}/data/test.geojson`)
    // eslint-disable-next-line no-return-assign
    .then((data) => (geojsonDemoData.value = data));

  const datalayer = dataLoader.loadGeoJson(`${window.location.origin}/data/test.geojson`);
  const layerManager = new LayerManager(map);
  layerManager.add(datalayer);
  map.animateTo(
    {
      center: [102.0, 0.0],
      zoom: 20,
      pitch: 10,
      bearing: 0
    },
    {
      duration: 500
    }
  );
  window.map = map;
});
</script>

<style lang="scss" scoped>
.wrap {
  position: relative;
  width: 100%;
  height: 100%;
}
.info-window {
  position: relative;
  width: 300px;
  height: 180px;
  border: 1px solid #000;
  background-color: #fff;
  position: absolute;
  right: 0;
  bottom: 0;
  overflow-y: scroll;
}
.test {
  width: 100%;
  height: 100%;
}
</style>
