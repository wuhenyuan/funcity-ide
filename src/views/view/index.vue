<!--
 * @Author: Su
 * @Date: 2023-12-06 15:03:11
 * @LastEditTime: 2024-05-29 11:49:20
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\views\view\index.vue
-->
<template>
  <div ref="cityView" class="cityView">
    <canvas id="maptalkcanvas" ref="maptalkcanvas" class="maptalks-canvas"></canvas>
  </div>
  <!-- <mapControl id="mapControl" :targetMap="state.targetMap" :bearing="bearing" :list="state.list" /> -->
  <div v-if="state.mapCenter" class="mapInfo flex flex-center">
    <div class="lot">经度：{{ state.mapCenter.center[0] }}</div>
    <div class="lat">纬度：{{ state.mapCenter.center[1] }}</div>
    <div class="pitch">俯仰角：{{ state.mapCenter.pitch.toFixed(2) }}</div>
    <div class="bearing">指北针角度：{{ round(state.mapCenter.bearing, 2) }}</div>
  </div>
  <!-- <ft-select
    class="state-select"
    v-model="state.activeState"
    :dic="state.stateList"
    @change="handleChange"
  /> -->
</template>

<script setup>
import { nextTick, onMounted, ref, reactive, defineProps } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { cityScenesQueryById, getCityLayersConfigList } from '@/api/build';
import { getOpenCity } from '@/api/visual';
import { round } from 'lodash';
import { useStore } from 'vuex';
// eslint-disable-next-line import/no-unresolved
import * as FTCity from 'funcity-ide';
import { ElMessage } from 'element-plus';
import { Watermark } from 'watermark-js-plus';
// import mapControl from '../build/components/mapControl.vue';
// const { ftcity } = window;
// const { VITE_APP_MINIO_BASE_URL } = process.env;

const props = defineProps({
  hasPassword: { type: Boolean, default: false },
  password: { type: String }
});
const router = useRouter();
const route = useRoute();
const store = useStore();
const cityView = ref(null);
const maptalkcanvas = ref(null);
// const loadingController = new LoadingController();
// const viewId = computed(() => {
//   return Number(route.params.id) || store.state.active.sceneId;
// });

const state = reactive({
  loadingProcess: 0,
  targetMap: null,
  mapCenter: null,
  stateList: [],
  activeState: '',
  // 是否分享
  isShare: false,
  id: null,
  waterMark: {}
});
// // 指北针角度
// const bearing = computed(() => {
//   const val = state.mapCenter?.bearing || 0;
//   return round(val, 2);
// });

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
    const updateoldSkyType = (config) => {
      const curconfig = config;
      if (!curconfig.imageUrl) {
        curconfig.imageUrl = 'version-test/assets/scene/skyTextures/';
      }
      return curconfig;
    };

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
        skyCloud: updateoldSkyType(parseJSON('skyCloud')),
        skyType: parseJSON('skyType') ? parseJSON('skyType') : 'skyBox',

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
  maptalksCanvas.width = maptalksCanvas.offsetWidth;
  maptalksCanvas.height = maptalksCanvas.offsetHeight;
  console.log(maptalksCanvas, configData);
  map = new FTCity.Funcity(maptalksCanvas, configData, getEnv('VITE_APP_MINIO_BASE_URL'), [], {
    onloadprocess: (num) => {
      if (state.loadingProcess !== num) {
        console.log(state.loadingProcess, round(num * 100));

        state.loadingProcess = num;
        // eslint-disable-next-line no-restricted-globals
        state.mapCenter = map.map.getView();
        if (num === 1) {
          window.loading.hideLoading();
          return;
        }
        window.loading.showLoading({ progress: round(num * 100) });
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
const initData = (res) => {
  const statelist = res.data.result || res.data;
  if (!statelist[0].environment || !statelist[0].maptalksMap) {
    window.loading.hideLoading();
    ElMessage.error('场景数据获取失败！');
    router.push('/404');
    return;
  }
  state.stateList = statelist.map((item) => {
    return {
      id: item.tableId,
      label: item.name,
      value: item.tableId
    };
  });
  state.activeState = state.stateList[0].value;
  const showstate = statelist.filter((st) => {
    return st.name !== '默认状态';
  });
  const resultArr = getDataForParse(showstate.length > 0 ? showstate : statelist);
  // eslint-disable-next-line sonarjs/no-identical-functions
  state.stateList = resultArr.map((item) => {
    return {
      id: item.tableId,
      label: item.name,
      value: item.tableId
    };
  });
  state.activeState = state.stateList[0].value;
  setInitCity(resultArr);
};
const initByEditorId = (id) => {
  // 获取场景配置
  // const isOpen = !this.main.isBuild && this.main.visua.status;
  // const isLoadScene = !this.main.isBuild || this.option.isInitLoading;
  // const largeScreenId = this.main.visual.id; // 用于多人协作其他子用户拥有权限访问
  if (state.isShare) {
    getOpenCity({ id: state.id, hasPassword: props.hasPassword, password: props.password }).then(
      (res) => {
        initData(res);
      }
    );
  } else {
    getCityLayersConfigList(id.value).then((res) => {
      initData(res);
    });
  }
  cityScenesQueryById(id.value || id).then((res) => {
    state.waterMark = JSON.parse(res.data.result?.waterMark);
    if (state.waterMark?.show) {
      const watermark = new Watermark(state.waterMark);
      watermark.create();
    }
  });
};
// 切换状态
// const handleChange = () => {
//   if (map) {
//     map.switchSceneById(state.activeState);
//   }
// };
onMounted(() => {
  window.loading.showLoading({ progress: 1 });
  nextTick(() => {
    // 当前为分享地址
    if (router.currentRoute.value.name === 'shareScreen') {
      state.isShare = true;
      // eslint-disable-next-line prefer-destructuring
      state.id = router.currentRoute.value.path.split('-')[1];
      initByEditorId(state.id);
    } else {
      state.isShare = false;
      const id = Number(route.params.id) || store.state.active.sceneId;
      if (!id) {
        router.push('/');
      } else {
        initByEditorId(id);
      }
    }
  });
});
</script>

<style scoped>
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
}
.mapInfo div {
  padding-right: 20px;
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
