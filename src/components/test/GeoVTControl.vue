<template>
  <div class="test" ref="container"></div>
</template>

<script setup>
import { onMounted, ref, onUnmounted } from 'vue';
import LayerManager from '@/funcity/core/LayerManager/index';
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

    const geojsonData = layerData.content[0];
    console.log('geojsonData', geojsonData);
    const f1 = gui.value.addFolder('基础设置');
    f1.open();
    f1.add({ layerType: 'fill' }, 'layerType', {
      区域面: 'fill',
      建筑效果: 'lit',
      水体效果: 'water'
    }).onChange((val) => {
      geojsonData.setRenderPlugin('polygon', val);
      console.log('>>>', geojsonData.style);
    });
    f1.addColor({ color: 'rgb(233,233,233)' }, 'color').onChange((val) => {
      geojsonData.setFillColor(val);
    });

    f1.add({ isBloom: false }, 'isBloom').onChange((val) => {
      geojsonData.setBloom(val);
      console.log('val', val);
    });

    f1.add({ addOutline: false }, 'addOutline').onChange((val) => {
      // eslint-disable-next-line no-unused-expressions
      val ? geojsonData.addOutline(val) : geojsonData.removeOutline();
      console.log('val', val);
    });

    f1.add({ outlineWidth: 3 }, 'outlineWidth', 1, 10, 1).onChange((val) => {
      geojsonData.setOutlineWidth(val);
    });

    f1.addColor({ outlineColor: '#fffb0d' }, 'outlineColor').onChange((val) => {
      geojsonData.setOutlineColor(val);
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
  try {
    gui.value.remove();
  } catch (error) {
    console.log('error', error);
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
