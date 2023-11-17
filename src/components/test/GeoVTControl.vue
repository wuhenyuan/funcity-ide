<template>
  <div class="test" ref="container"></div>
</template>

<script setup>
import { onMounted, ref, onUnmounted } from 'vue';
import LayerManager from '@/funcity/core/LayerManager/index';
import GeoVTControl from '@/funcity/core/GeoVTControl';
import useMap from '@/hooks/useMap';
import useGUI from '@/hooks/useGUI';

const { gui } = useGUI();

const container = ref();
onMounted(() => {
  const map = useMap(container.value);
  if (map.isLoaded) {
    const layerManager = new LayerManager(map);
    window.layerManager = layerManager;
    const { loader: layerLoader } = layerManager;
    if (!layerLoader) return;
    layerLoader.loadGeoJson(`${window.location.origin}/data/mian.geojson`, 'polygon', 'mian');

    const layerData = layerManager.findById('mian');
    console.log('layerData', layerData);
    const control = new GeoVTControl();
    control.select(layerData);
    const f1 = gui.value.addFolder('基础设置');
    f1.open();
    f1.add({ layerType: 'fill' }, 'layerType', {
      区域面: 'fill',
      建筑效果: 'lit',
      水体效果: 'water'
    }).onChange((val) => {
      control.setRenderPlugin('polygon', val);
    });
    map.animateTo(
      {
        center: [114.38746983, 22.72216629],
        zoom: 16.670813620599482,
        pitch: 50.45000000000001,
        bearing: 123.52857619511597
      },
      { duration: 1000 }
    );
    window.map = map;
  }
});

onUnmounted(() => {
  gui.value.remove();
});
</script>

<style lang="scss" scoped>
.test {
  position: relative;
  width: 100%;
  height: 100%;
}
</style>
