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
  <div class="mapInfo flex flex-center" v-if="state.mapCenter">
    <div class="lot">经度：{{ state.mapCenter.center[0] }}</div>
    <div class="lat">纬度：{{ state.mapCenter.center[1] }}</div>
    <div class="pitch">俯仰角：{{ state.mapCenter.pitch.toFixed(2) }}</div>
    <div class="bearing">指北针角度：{{ round(state.mapCenter.bearing, 2) }}</div>
  </div>
  <div class="state-select">
    <div
      :class="`active-state ${state.showList ? 'active' : ''}`"
      @click="state.showList = !state.showList"
    >
      {{ state.activeStateName }}
    </div>
    <div class="state-list" v-if="state.showList">
      <div
        :class="`list-item ${item.label === state.activeStateName ? 'active' : ''}`"
        v-for="item in state.stateList"
        :key="item.id"
        @click="handleChange(item)"
      >
        {{ item.label }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref, reactive, defineProps, nextTick } from 'vue';

const { ftcity } = window;

const props = defineProps({
  option: {
    type: Object,
    default: () => ({})
  }
});

const cityView = ref(null);
const maptalkcanvas = ref(null);

const state = reactive({
  showList: false,
  loadingProcess: 0,
  targetMap: null,
  mapCenter: null,
  stateList: [],
  activeState: '',
  activeStateName: '',
  // 是否分享
  isShare: false,
  id: null
});
/**
 * 四舍五入函数
 * @param {number} number - 需要四舍五入的数字
 * @param {number} [precision=0] - 小数位数，默认是0
 * @returns {number} - 四舍五入后的数字
 */
const round = (value, precision = 0) => {
  const factor = 10 ** precision;
  return Math.round(value * factor) / factor;
};

let map = null;
// JSON.stringify to JSON.parse
const getDataForParse = (data) => {
  return data.map((item) => {
    // 处理老旧数据
    const { extent, options } = item.maptalksMap;
    const curoptions = options ? JSON.parse(options) : {};
    if (!item.environment.ambient) {
      // eslint-disable-next-line no-param-reassign
      item.environment.ambient = {
        HDR: curoptions.ambient.HDR
      };
      // eslint-disable-next-line no-param-reassign
      item.environment.skyBox = curoptions.skyBox;
    }
    const parseJSON = (prop) => (item.environment[prop] ? JSON.parse(item.environment[prop]) : {});
    const parseArrayJSON = (prop) =>
      item.environment[prop] ? JSON.parse(item.environment[prop]) : [];

    const { layers } = item;

    return {
      ...item,
      layers,
      environment: {
        ambient: parseJSON('ambient'),
        camera: parseJSON('camera'),
        fog: parseJSON('fog'),
        lights: parseArrayJSON('lights'),
        postProcessing: parseJSON('postProcessing'),
        renderer: parseJSON('renderer'),
        skyBox: parseJSON('skyBox'),
        skyCloud: parseJSON('skyCloud'),
        spaceEffect: parseArrayJSON('spaceEffect')
      },
      maptalksMap: {
        extent: extent ? JSON.parse(extent) : {},
        options: options ? JSON.parse(options) : {}
      }
    };
  });
};
const setInitCity = (configData) => {
  const maptalksCanvas = cityView.value;
  maptalksCanvas.width = window.screen.width;
  maptalksCanvas.height = window.document.body.clientHeight;
  map = new ftcity.Funcity(maptalksCanvas, configData, './assets/', [], {
    onloadprocess: (num) => {
      if (state.loadingProcess !== num) {
        state.loadingProcess = num;
        // eslint-disable-next-line no-restricted-globals
        if (num === 1) {
          window.loading.hideLoading();
          return;
        }
        window.loading.showLoading({ progress: round(num * 100) });
        state.mapCenter = map.map.getView();
        state.targetMap = map.map;
        // 实时更新经纬度以及指北针角度
        cityView.value.addEventListener('mousemove', () => {
          state.mapCenter = map.map.getView();
        });
      }
    }
  });

  // window.maptalksmap = map;
  maptalksCanvas.addEventListener('resize', () => {
    this.funcityMap.resizeMap();
  });
  // const map = new funcityTools.MapInit(maptalksCanvas, configData[0], VITE_APP_MINIO_BASE_URL);
};
const initData = (statelist) => {
  if (!statelist.data.environment || !statelist.data.maptalksMap) {
    window.loading.hideLoading();
    alert('场景数据获取失败！');
    return;
  }
  //   const statelist = res.data.result || res.data;
  state.stateList = statelist.map((item) => {
    return {
      id: item.tableId,
      label: item.name,
      value: item.tableId
    };
  });
  state.activeState = state.stateList[0].value;
  state.activeStateName = state.stateList[0].label;
  const showstate = statelist.filter((st) => {
    return st.name !== '默认状态';
  });
  const resultArr = getDataForParse(showstate.length > 0 ? showstate : statelist);
  setInitCity(resultArr);
};
// 切换状态
const handleChange = (res) => {
  if (res.value === state.activeState) return;
  state.activeState = res.value;
  state.activeStateName = res.label;
  state.showList = false;
  if (map) {
    map.switchSceneById(state.activeState);
  }
};
onMounted(() => {
  window.loading.showLoading({ progress: 1 });
  nextTick(() => {
    // 获取场景配置
    initData(props.option.scenes || props.option);
  });
});
</script>

<style lang="scss" scoped>
.cityView {
  width: 100vw;
  height: 100vh;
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
  z-index: 1;

  .active-state {
    height: 34px;
    line-height: 34px;
    padding: 0 10px;
    padding-right: 30px;
    box-sizing: border-box;
    background-color: #0f1014 !important;
    color: #859094 !important;
    border: 1px solid #393b4a !important;
    border-radius: 4px !important;
    cursor: pointer;
    font-size: 14px;
    text-align: left;
    &:hover {
      border-color: #642cff !important;
    }
    &::after {
      content: '';
      // 写一段下拉三角形的css
      position: absolute;
      right: 10px;
      top: 50%;
      transform: translateY(-50%);
      width: 0;
      height: 0;
      border-left: 5px solid transparent;
      border-right: 5px solid transparent;
      border-top: 5px solid #393b4a;
      border-bottom: none;
    }
    &.active {
      &::after {
        // 写一段上拉三角形的css
        border-left: 5px solid transparent;
        border-right: 5px solid transparent;
        border-bottom: 5px solid #393b4a;
        border-top: none;
        top: 40%;
        transform: translateY(0);
      }
    }
  }
  .state-list {
    width: 100%;
    position: absolute;
    bottom: 36px;
    background-color: #0f1014 !important;
    color: #859094 !important;
    border: 1px solid #393b4a !important;
    border-radius: 4px !important;
    box-sizing: border-box;
    padding: 2px 0;
    cursor: pointer;
    .list-item {
      height: 30px;
      line-height: 30px;
      // border-bottom: 1px solid #393b4a;
      text-align: left;
      padding: 0 14px;
      box-shadow: border-box;
      &.active {
        background: linear-gradient(180deg, #8b58e7 0%, #642cff 100%);
        color: #fff;
      }
      &:hover {
        opacity: 0.8;
      }
    }
  }
}
</style>
