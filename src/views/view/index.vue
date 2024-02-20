<!--
 * @Author: Su
 * @Date: 2023-12-06 15:03:11
 * @LastEditTime: 2024-02-20 10:53:46
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\views\view\index.vue
-->
<template>
  <div class="cityView" ref="cityView">
    <canvas ref="maptalkcanvas" id="maptalkcanvas" class="maptalks-canvas"></canvas>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { getAllCityLayers } from '@/api/build';
import LoadingController from '@/utils/loading';

const { funcityTools } = window;
// const { VITE_APP_MINIO_BASE_URL } = process.env;

const router = useRouter();
const route = useRoute();
const cityView = ref(null);
const maptalkcanvas = ref(null);
const loadingController = new LoadingController({ num: 90 });
const viewId = computed(() => {
  return Number(route.params.id) || window.localStorage.getItem('sceneId');
});

// JSON.stringify to JSON.parse
const getDataForParse = (data) => {
  return data.map((item) => {
    const { camera, fog, lights, postProcessing, renderer, skyBox, skyCloud, spaceEffect } =
      item.environment;
    const { extent, options } = item.maptalksMap;
    const layers = item.layers && item.layers.length ? item.layers.map((a) => JSON.parse(a)) : [];
    return {
      layers,
      environment: {
        camera: camera ? JSON.parse(camera) : {},
        fog: camera ? JSON.parse(fog) : {},
        lights: camera ? JSON.parse(lights) : [],
        postProcessing: camera ? JSON.parse(postProcessing) : {},
        renderer: camera ? JSON.parse(renderer) : {},
        skyBox: camera ? JSON.parse(skyBox) : {},
        skyCloud: camera ? JSON.parse(skyCloud) : {},
        spaceEffect: camera ? JSON.parse(spaceEffect) : []
      },
      maptalksMap: {
        extent: extent ? JSON.parse(extent) : {},
        options: options ? JSON.parse(options) : {}
      }
    };
  });
};

const setInitCity = (configData) => {
  const maptalksCanvas = maptalkcanvas.value;
  maptalksCanvas.width = maptalksCanvas.offsetWidth;
  maptalksCanvas.height = maptalksCanvas.offsetHeight;
  console.log(configData);
  // const map = new funcityTools.MapInit(maptalksCanvas, configData[0], VITE_APP_MINIO_BASE_URL);
  const map = new funcityTools.Funcity(
    maptalksCanvas,
    configData[0],
    process.env.VITE_APP_MINIO_BASE_URL
  );
  window.maptalksmap = map;
  loadingController.hideLoading();
  maptalksCanvas.addEventListener('resize', () => {
    this.funcityMap.resizeMap();
  });
};
const initByEditorId = (id) => {
  // 获取场景配置
  // const isOpen = !this.main.isBuild && this.main.visual.status;
  // const isLoadScene = !this.main.isBuild || this.option.isInitLoading;
  // const largeScreenId = this.main.visual.id; // 用于多人协作其他子用户拥有权限访问
  // 获取城市配置信息
  getAllCityLayers(id.value).then((res) => {
    const { result } = res.data;
    const resultArr = getDataForParse(result);
    setInitCity(resultArr);
  });
  // if (resultArr && resultArr.length) this.main.cityList = cloneDeep(resultArr);
  // if (this.funcityMap) {
  //   FunCity.reLoad(this.funcityMap, resultArr);
  // } else {
  // }
};
onMounted(() => {
  if (!viewId) {
    router.push('/login');
  } else {
    initByEditorId(viewId);
  }
  loadingController.showLoading();
});
</script>

<style lang="scss" scoped>
.cityView {
  width: 100%;
  height: 100%;
}
.maptalks-canvas {
  width: 100%;
  height: 100%;
}
</style>
