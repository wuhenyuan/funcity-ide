<!--
 * @Author: Su
 * @Date: 2023-12-06 15:03:11
 * @LastEditTime: 2024-05-29 11:49:20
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
// import { nextTick, onMounted, ref, reactive, getCurrentInstance } from 'vue';
import { nextTick, onMounted, ref, reactive } from 'vue';
// import { useRouter, useRoute } from 'vue-router';
// import { round } from 'lodash';
// import { useStore } from 'vuex';
import TestMap from '../../test_map/service/testmap';

// const { ftcity } = window;
// const { VITE_APP_MINIO_BASE_URL } = process.env;

// const router = useRouter();
// const route = useRoute();
// const store = useStore();
const cityView = ref(null);
const maptalkcanvas = ref(null);
// const { proxy } = getCurrentInstance();
const state = reactive({
  targetMap: null,
  mapCenter: null,
  stateList: [],
  activeState: ''
});

let map = null;
// JSON.stringify to JSON.parse

const setInitCity = () => {
  const maptalksCanvas = cityView.value;
  maptalksCanvas.width = maptalksCanvas.offsetWidth;
  maptalksCanvas.height = maptalksCanvas.offsetHeight;
  map = new TestMap(maptalksCanvas);
  window.map = map;
  console.log(state.activeState);
  // window.maptalksmap = map;
  // const map = new funcityTools.MapInit(maptalksCanvas, configData[0], VITE_APP_MINIO_BASE_URL);
};
const initByEditorId = () => {
  setInitCity();
};

onMounted(() => {
  nextTick(() => {
    initByEditorId();
    // proxy.$Loading.showLoading({ progress: 90 });
  });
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
.mapInfo {
  position: fixed;
  bottom: 0;
  padding: 5px 10px;
  color: #fbfbfb;
  font-size: 12px;
  overflow: visible;
  left: 50%;
  transform: translateX(-50%);
  background: #101314;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  div {
    padding-right: 20px;
  }
}
#mapControl {
  right: 10px;
  top: 10px;
}
.state-select {
  width: 200px !important;
  position: fixed;
  right: 10px;
  bottom: 10px;
}
</style>
