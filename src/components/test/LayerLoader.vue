<template>
  <div class="wrap">
    <div class="test" ref="container"></div>
    <div class="info-window">
      <h5>result:</h5>
      <div>{{ geojsonDemoData }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import useMap from '@/hooks/useMap';
import useGUI from '@/hooks/useGUI';
import LayerManager from '@/funcity/core/LayerManager/index';

const { gui } = useGUI();
const container = ref();
const geojsonDemoData = ref();
const wmtsData = {
  // url: `http://t{0}.tianditu.gov.cn/img_w/wmts?tk=0e018e8c8af00c9073d72c6e4def7729`,
  url: 'https://t0.tianditu.gov.cn/vec_c/wmts?tk=0e018e8c8af00c9073d72c6e4def7729',
  layer: 'img',
  style: 'default',
  tileMatrixSetID: 'w',
  format: 'tiles',
  maximumLevel: 18
};

onMounted(() => {
  const map = useMap(container.value);
  const layerManager = new LayerManager(map);
  window.layerManager = layerManager;
  const { loader: layerLoader } = layerManager;
  if (!layerLoader) return;
  const dianlayer = layerLoader.loadGeoJson(
    `${window.location.origin}/data/dian.geojson`,
    'point',
    'dian'
  );
  const xianlayer = layerLoader.loadGeoJson(
    `${window.location.origin}/data/xian.geojson`,
    'line',
    'xian'
  );
  const mianlayer = layerLoader.loadGeoJson(
    `${window.location.origin}/data/mian.geojson`,
    'polygon',
    'mian'
  );
  const wmtsLayerName = ref();
  const f1 = gui.value.addFolder('WMTS加载');
  f1.add({ 加载: false }, '加载').onChange((val) => {
    if (val) {
      // 处理加载
      wmtsLayerName.value = layerLoader.loadWMTS(wmtsData);
    } else {
      layerManager.remove(wmtsLayerName.value.getId());
    }
  });

  const f2 = gui.value.addFolder('geoJSON加载');
  f2.add({ 点: dianlayer.options.visible }, '点').onChange((val) => {
    dianlayer.options.visible = val;
    dianlayer.setOptions(dianlayer.options);
  });
  f2.add({ 线: xianlayer.options.visible }, '线').onChange((val) => {
    xianlayer.options.visible = val;
    xianlayer.setOptions(xianlayer.options);
  });
  f2.add({ 面: mianlayer.options.visible }, '面').onChange((val) => {
    mianlayer.options.visible = val;
    mianlayer.setOptions(mianlayer.options);
  });

  const f3 = gui.value.addFolder('fetch请求数据');
  f3.add({ fetch: false }, 'fetch').onChange((val) => {
    if (val) {
      layerLoader
        .fetchGeoJson(`${window.location.origin}/data/test.geojson`)
        // eslint-disable-next-line no-return-assign
        .then((data) => (geojsonDemoData.value = data));
    } else {
      geojsonDemoData.value = '';
    }
  });

  map.animateTo(
    {
      center: [114.383515309491827, 22.71777777265379],
      zoom: 20,
      pitch: 10,
      bearing: 0
    },
    {
      duration: 500
    }
  );
  const sceneConfig = map.getLayer('group').getSceneConfig();
  sceneConfig.ground.enable = false;
  map.getLayer('group').setSceneConfig(sceneConfig);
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
  h5 {
    padding: 5px;
    margin: 0;
    line-height: 16px;
    text-align: left;
    background-color: #233333;
    color: #f4f4f4;
  }
}
.test {
  width: 100%;
  height: 100%;
}
</style>
