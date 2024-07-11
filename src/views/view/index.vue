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
  <mapControl id="mapControl" :targetMap="state.targetMap" :bearing="bearing" />
  <div class="mapInfo flex flex-center" v-if="state.mapCenter">
    <div class="lot">经度：{{ state.mapCenter.center[0] }}</div>
    <div class="lat">纬度：{{ state.mapCenter.center[1] }}</div>
    <div class="pitch">俯仰角：{{ state.mapCenter.pitch.toFixed(2) }}</div>
    <div class="bearing">指北针角度：{{ round(state.mapCenter.bearing, 2) }}</div>
  </div>
  <ft-select
    class="state-select"
    v-model="state.activeState"
    :dic="state.stateList"
    @change="handleChange"
  ></ft-select>
</template>

<script setup>
import { computed, nextTick, onMounted, ref, reactive } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { getAllCityLayers, getCityLayersRelationList } from '@/api/build';
import LoadingController from '@/utils/loading';
import { round } from 'lodash';
import { registerJsList } from '@/utils/file';
import { useStore } from 'vuex';
import mapControl from '../build/components/mapControl.vue';

// const { ftcity } = window;
// const { VITE_APP_MINIO_BASE_URL } = process.env;

const router = useRouter();
const route = useRoute();
const store = useStore();
const cityView = ref(null);
const maptalkcanvas = ref(null);
const loadingController = new LoadingController();
const viewId = computed(() => {
  return Number(route.params.id) || store.state.active.sceneId;
});

const state = reactive({
  loadingProcess: 0,
  targetMap: null,
  mapCenter: null,
  stateList: [],
  activeState: ''
});
// 指北针角度
const bearing = computed(() => {
  const val = state.mapCenter?.bearing || 0;
  return round(val, 2);
});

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
  maptalksCanvas.width = maptalksCanvas.offsetWidth;
  maptalksCanvas.height = maptalksCanvas.offsetHeight;
  console.log(configData);
  let fileList = ['/vendor/ftcity.js'];
  // 非开发环境
  if (process.env.VITE_APP_PUBLIC_PATH !== '/') {
    fileList = fileList.map((item) => {
      return `${process.env.VITE_APP_FUNCITY_BASE_URL}/funCity${item}`;
    });
  }

  registerJsList(fileList).then(() => {
    const { ftcity } = window;
    map = new ftcity.Funcity(maptalksCanvas, configData, process.env.VITE_APP_MINIO_BASE_URL, [], {
      onloadprocess: (num) => {
        if (state.loadingProcess !== num) {
          console.log(state.loadingProcess, round(num * 100));

          state.loadingProcess = num;
          // eslint-disable-next-line no-restricted-globals
          if (isNaN(num)) {
            loadingController.hideLoading();
            return;
          }
          loadingController.showLoading(round(num * 100));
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
  });
  // const map = new funcityTools.MapInit(maptalksCanvas, configData[0], VITE_APP_MINIO_BASE_URL);
};
const initByEditorId = (id) => {
  // 获取场景配置
  // const isOpen = !this.main.isBuild && this.main.visua.status;
  // const isLoadScene = !this.main.isBuild || this.option.isInitLoading;
  // const largeScreenId = this.main.visual.id; // 用于多人协作其他子用户拥有权限访问
  const resultpromise = new Promise((reslove) => {
    getCityLayersRelationList(id.value).then((res) => {
      const statelist = res.data.result;
      // 过滤掉默认状态
      state.stateList = statelist
        .map((item) => {
          return {
            id: item.id,
            label: item.name,
            value: item.id
          };
        })
        .slice(1, statelist.length);
      // 默认选中第一个状态
      state.activeState = state.stateList[0].value;
      const promiselist = [];

      statelist.forEach((staten) => {
        promiselist.push(getAllCityLayers(id.value, staten.tableId));
      });
      Promise.all(promiselist).then((reslist) => {
        reslove(
          reslist.map((re, index) => {
            return { ...statelist[index], ...re.data.result };
          })
        );
      });
    });
  });
  resultpromise.then((result) => {
    const showstate = result.filter((st) => {
      return st.name !== '默认状态';
    });
    const resultArr = getDataForParse(showstate.length > 0 ? showstate : result);
    setInitCity(resultArr);
  });

  // 获取城市配置信息
  // getAllCityLayers(id.value).then((res) => {
  //   const { result } = res.data;
  //   const resultArr = getDataForParse(result);
  //   setInitCity(resultArr);
  // });
  // if (resultArr && resultArr.length) this.main.cityList = cloneDeep(resultArr);
  // if (this.funcityMap) {
  //   FunCity.reLoad(this.funcityMap, resultArr);
  // } else {
  // }
};
// 切换状态
const handleChange = () => {
  if (map) {
    map.switchSceneById(state.activeState);
  }
  console.log(
    '%c [ name, params ]-200',
    'font-size:13px; background:#853e56; color:#c9829a;',
    state.activeState
  );
};
onMounted(() => {
  loadingController.showLoading(1);
  nextTick(() => {
    if (!viewId) {
      router.push('/login');
    } else {
      initByEditorId(viewId);
    }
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
