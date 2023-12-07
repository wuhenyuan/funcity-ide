<!--
 * @Author: Su
 * @Date: 2023-10-11 14:27:48
 * @LastEditTime: 2023-12-07 17:39:02
 * @LastEditors: sudongpeng denny@frontop.cn
 * @Description:
 * @FilePath: \funcity-ide\src\views\build\index.vue
-->
<template>
  <div class="fun-container" v-loading="state.loading">
    <mapTop :data="state.cloudData" @click="handleMenu" />
    <div class="build-container flex">
      <layerDrawer
        :class="`layerDrawer vivify ${state.layerDrawer ? 'fadeInLeft' : 'fadeOutLeft'}`"
        :data="state.layers"
        :moduleId="state.id"
        @handleBtn="layerDrawerFun"
      />
      <div id="map-container" class="map-container" ref="dom"></div>
      <mapControl :targetMap="state.targetMap" />
      <div
        :class="`menu params manage-property vivify ${
          state.propertyDrawer ? 'fadeInRight' : 'fadeOutRight'
        }`"
      >
        <el-tabs type="card" v-model="state.activeName" class="demo-tabs" @tab-click="handleClick">
          <el-tab-pane :name="item.name" v-for="item in state.tabsData" :key="item.id">
            <template #label>
              <div class="tabs-label">
                <i :class="`iconfont ${item.icon}`"></i>
                {{ item.label }}
              </div>
            </template>
            <template v-if="state.activeName === 'Environment'">
              <environmentCom
                :moduleId="state.id"
                :envData="state.envData"
                :data="state.maptalksMap"
              ></environmentCom>
            </template>
            <template v-if="state.activeName === 'EnvironmentThree'">
              <EnvironmentThree
                :moduleId="state.id"
                :envData="state.envData"
                :data="state.maptalksMap"
              ></EnvironmentThree>
            </template>
            <template v-if="state.activeName === 'Rendering'">
              <div class="layer-name fs-14">图层-{{ state.layerActive }}</div>
              <!-- <rendering :name="state.layerActive" /> -->
              <layerConfig :name="state.layerActive"></layerConfig>
            </template>
            <template v-if="state.activeName === 'PostProcessing'">
              <div class="collapse-item flex">
                <span>开启后处理</span>
                <el-switch v-model="state.isPostProcessing" />
              </div>
              <el-collapse accordion v-if="state.isPostProcessing">
                <el-collapse-item name="抗锯齿" title="抗锯齿"></el-collapse-item>
                <div class="collapse-item flex">
                  <span>反射</span>
                  <el-switch v-model="value1" />
                </div>
                <el-collapse-item name="泛光" title="泛光"></el-collapse-item>
                <el-collapse-item name="环境光遮蔽阴影" title="环境光遮蔽阴影"></el-collapse-item>
                <el-collapse-item name="锐化" title="锐化"></el-collapse-item>
              </el-collapse>
            </template>
          </el-tab-pane>
        </el-tabs>
      </div>
    </div>
  </div>

  <layerDialog v-model="state.showLayerDialog" />
</template>

<script setup>
import { onMounted, reactive, watch, ref, onBeforeUnmount, nextTick } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useStore } from 'vuex';
import html2canvas from 'html2canvas';
import layerDrawer from '@/views/build/components/layerDrawer.vue';
import layerDialog from '@/components/layer/layerDialog.vue';
import environmentCom from '@/views/build/components/environment.vue';
import EnvironmentThree from '@/views/build/components/EnvironmentThree.vue';
import mapTop from '@/views/build/components/mapTop.vue';
import { ElMessage, ElMessageBox } from 'element-plus';
// import rendering from '@/views/build/components/rendering.vue';
import layerConfig from '@/views/build/components/layerConfig.vue';
import mapControl from '@/views/build/components/mapControl.vue';
import {
  cityScenesSave,
  getAllCityLayers,
  getLayersAdd,
  getLayersDelete,
  getAllCityLayersCopy
} from '@/api/build';
import { getDateObj, uuid } from '@/utils/util';
import { getActive } from '@/utils/auth';
import useFrontToMap from '@/hooks/useFrontToMap';
import Funcity from '../../funcity';

// 全局代理的数据
const dom = ref();
const router = useRouter();
const route = useRoute();
const store = useStore();

const menu = {
  瓦片图层: 'tilelayer',
  矢量切片: '矢量切片',
  geojson: 'geojson',
  地形服务: '地形服务'
};
const state = reactive({
  loading: true,
  // 当前场景id
  id: null,
  activeOption: null,
  layerActive: '地面',
  layerDrawer: true,
  propertyDrawer: true,
  data: [],
  activeName: 'Environment',
  globalTabs: [
    { id: 1, label: '全局设置', name: 'Environment', icon: 'iconfont-yemianshezhi' },
    { id: 2, label: '场景效果', name: 'EnvironmentThree', icon: 'iconfont-overseas' }
    // { id: 2, label: '后处理', name: 'PostProcessing', icon: 'iconfont-data_btn' }
  ],
  layerTabs: [{ id: 1, label: '图层设置', name: 'Rendering', icon: 'iconfont-interactive_btn' }],
  tabsData: [],
  isPostProcessing: true,
  layerInfo: {},
  cloudData: {},
  // 新建图层显隐
  showLayerDialog: false,
  // 地图相关
  targetMap: undefined,
  envData: undefined,
  maptalksMap: {},
  environment: {},
  layers: []
});
useFrontToMap();

// 保存当前场景截图
const saveScenePic = () => {
  const el = document.getElementById('map-container');
  const options = {
    width: el.offsetWidth,
    height: el.offsetHeight,
    useCORS: true, // 是否尝试使用 CORS 从服务器加载图像
    allowTaint: false // 是否允许跨源图像污染画布
  };
  return html2canvas(el, options).then((canvas) => {
    // 保存当前地图图像 用于列表页渲染
    return canvas.toDataURL('image/jpg'); // 转base64
  });
};
// 保存
const handleSave = (type) => {
  saveScenePic().then((res) => {
    // 地图场景保存
    const { funcity } = window;
    if (!funcity) return '保存失败';
    const { y, m, d, h, mm, s } = getDateObj();
    cityScenesSave(
      Object.assign(state.cloudData, {
        updatedTime: `${y}-${m}-${d} ${h}:${mm}:${s}`,
        config: JSON.stringify({
          mapjson: funcity.save(),
          defaultView: funcity.defaultView
        }),
        backgroundUrl: res
      })
    ).then((params) => {
      const { code } = params.data;
      if (code === 200) {
        ElMessage.success('保存成功!');
        if (type === 'out') {
          router.push({ path: '/display' });
        }
      } else ElMessage.warning('保存失败!');
    });
    return true;
  });

  return true;
};
const downloadBase64Image = (base64, fileName) => {
  const a = document.createElement('a');
  a.href = base64;
  a.download = fileName;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};
const handleMenu = (params) => {
  switch (params.label) {
    case '左侧栏':
      state.layerDrawer = !state.layerDrawer;
      break;
    case '右侧栏':
      state.propertyDrawer = !state.propertyDrawer;
      break;
    case '导出图片':
      saveScenePic().then((res) => {
        downloadBase64Image(res, `${state.id}.jpg`);
      });
      break;
    case '导入场景':
      break;
    case '返回场景':
      break;
    case '保存':
      handleSave();
      break;
    case '退出场景':
      // 如果通过BI页面进入 限制仅能访问编辑页
      // window.localStorage.setItem('cityBuildId', params.id);
      if (process.env.VITE_APP_PUBLIC_PATH === '/') {
        router.push({ path: '/display' });
      } else {
        window.open(`${process.env.VITE_APP_FUNCITY_BASE_URL}/cityMap`, '_self');
      }
      // logout();
      // case '预览':
      // 保存后跳转
      // handleSave();
      break;
    default:
      break;
  }
};

const handleLayerData = (layerInfo) => {
  const { map, layerHandler } = window.funcity;
  const type = layerInfo?.data?.type || layerInfo?.type;
  if (!map) return '地图未初始化';
  const handle = {
    TileLayer: () => {
      layerHandler.loadTiles(layerInfo);
    },
    矢量切片: () => {
      layerHandler.loadVectorTileLayer(layerInfo);
    },
    geojson: () => {
      console.log(layerInfo);
      layerHandler.loadGeojson(JSON.parse(JSON.stringify(layerInfo)), { isinit: false });
    }
  };
  handle[type]();
  return type;
};

const resolveMapJson = (cloudData) =>
  new Promise((resolve, reject) => {
    if (cloudData && cloudData.options) {
      const { bearing, center, pitch, zoom, ambient, dirctionLight, shadow, skybox } =
        cloudData.options;

      const data = {
        defaultView: {
          bearing,
          center,
          pitch,
          zoom
        },
        extent: cloudData.options.extent || { xmin: 0, ymin: 0, xmax: 180, ymax: 90 },
        ambient,
        dirctionLight,
        shadow,
        skybox
      };
      resolve(data);
    }
    resolve(undefined);
    reject();
  });
// 初始化地图
const initMap = (cloudData) => {
  resolveMapJson(cloudData).then((data) => {
    // 默认地图
    window.state = state;
    const config = {
      layers: state.layers,
      ...data
    };
    const funcity = new Funcity.App(dom.value, config);
    const { map, envManager } = funcity;
    // 传值
    state.envData = envManager;
    state.targetMap = map;

    Object.keys(envManager).forEach((key) => {
      Object.keys(envManager[key]).forEach((subKey) => {
        envManager[key][subKey] = cloudData.options[key][subKey];
      });
    });

    window.funcity = funcity;
    // 开发环境挂载
    if (import.meta.env.DEV) {
      window.map = funcity.map;
    }
  });
};
// 获取获取所有树列表
const initScene = (moduleId) => {
  if (!moduleId) return;
  getAllCityLayers(moduleId).then((res) => {
    const { code, result } = res.data;
    if (code !== 200) return;
    const params = result[0];
    Object.keys(params).forEach((item) => {
      try {
        Object.keys(params[item]).forEach((subItem) => {
          params[item][subItem] = JSON.parse(params[item][subItem]);
        });
        state[item] = params[item];
      } catch (err) {
        params[item] = [];
      }
    });
    // 初始化地图
    initMap(state.maptalksMap);
    state.loading = false;
  });
};
const initLayers = (config) => {
  const userInfo = getActive('userInfo');
  const params = {
    name: menu[config.name],
    historyName: '新增图层',
    type: 'layers',
    userId: userInfo.id,
    moduleId: state.id,
    config: JSON.stringify({ ...config.data, id: uuid() }),
    versionCode: 1,
    activeStatus: true
  };
  getLayersAdd(params)
    .then((res) => {
      const { code, result } = res.data;
      if (code !== 200) return;
      state.layerInfo = JSON.parse(result.config);
      state.layers = Array.isArray(state.layers) ? state.layers : [];
      if (Array.isArray(state.layers)) state.layers.push(state.layerInfo);
      // 通知更新历史记录
      store.commit('updateActiveField', {
        fields: ['change'],
        values: [new Date().getTime()]
      });
    })
    .then(() => {
      console.log(state.layerInfo);
      handleLayerData(state.layerInfo);
      state.showLayerDialog = false;
      state.loading = false;
    });
};
const layerDrawerFun = (params) => {
  const selected = store.state.active.layerActive;
  switch (params.title) {
    case '复制':
      if (!selected) {
        ElMessage.warning('请选中需要复制的图层!');
      } else if (selected.type === 'TileLayer') {
        ElMessage.warning('当前图层不可复制!');
      } else {
        getAllCityLayersCopy(selected.id).then((res) => {
          const { code, result } = res.data;
          if (code !== 200) return;
          const index = state.layers.findIndex((item) => item.id === selected.id);
          state.layers.splice(index, 0, JSON.parse(result.config));
        });
      }
      break;
    case '添加':
      state.showLayerDialog = true;
      break;
    case '删除图层':
      ElMessageBox.confirm(`确认删除【${selected.name}】图层？`, '提示', {
        cancelButtonText: '返回',
        confirmButtonText: '删除',
        type: 'warning'
      }).then(() => {
        getLayersDelete({
          id: selected.id,
          historyName: '删除图层',
          moduleId: state.id
        }).then((res) => {
          const { code } = res.data;
          if (code !== 200) return;
          // 重置清空当前选中图层
          store.commit('updateActiveField', {
            fields: ['layerActive'],
            values: ['']
          });
          // 删除图层数据---图层列表更新数据使用
          store.commit('updateActiveField', {
            fields: ['layerRemove'],
            values: [selected]
          });
          window.funcity.layerHandler.remove(selected);
        });
      });

      break;
    default:
      break;
  }
};
/**
 * 监听获取新建图层数据
 */
watch(
  () => store.state.active.layerInfo,
  (n) => {
    state.loading = true;
    state.layerInfo = n;
    initLayers(n);
  },
  { deep: true }
);

// 监听当前图层选中
watch(
  () => store.state.active.layerActive,
  (n) => {
    state.tabsData = n ? state.layerTabs : state.globalTabs;
    state.activeName = state.tabsData[0].name;
    state.layerActive = n ? n.name : '';
    // eslint-disable-next-line no-unused-expressions
    // n && window.funcity.layerHandler.fitExtentToLayer(n);
  },
  { immediate: true, deep: true }
);
// watch(
//   () => store.state.active.layerActiveObj,
//   (n) => {
//     console.log('%c [ n ]-418', 'font-size:13px; background:#16cba8; color:#5affec;', n);
//   }
// );
onMounted(() => {
  nextTick(() => {
    // 保存当前场景id
    state.id = Number(route.params.id);
    console.log(
      '%c [ state.id ]-418',
      'font-size:13px; background:#3e44ce; color:#8288ff;',
      state.id,
      localStorage.getItem('sceneId')
    );
    localStorage.setItem('sceneId', state.id);
    initScene(state.id);
  });

  // cityScenesQueryById(state.id).then((res) => {
  //   // 云端数据本地暂存
  //   state.cloudData = res.data.result;
  //   console.log(
  //     '%c [ state.cloudData ]-350',
  //     'font-size:13px; background:#f4b3e4; color:#fff7ff;',
  //     state.cloudData
  //   );
  //   resolveMapJson(state.cloudData).then((mapjson) => {
  //     // 默认地图
  //     const funcity = new Funcity.App(dom.value, mapjson, state.cloudData);
  //     const { map, envManager } = funcity;
  //     // 传值
  //     state.envData = envManager;
  //     console.log(
  //       '%c [ state.envData ]-352',
  //       'font-size:13px; background:#23eeb3; color:#67fff7;',
  //       state.envData
  //     );
  //     state.targetMap = map;

  //     window.funcity = funcity;
  //     // 开发环境挂载
  //     if (import.meta.env.DEV) {
  //       window.map = funcity.map;
  //     }
  //   });
  //   state.loading = false;
  // });
});

onBeforeUnmount(() => {
  state.id = null;
  state.cloudData = null;
  if (window.funcity) {
    window.funcity.remove();
    localStorage.removeItem('sceneId');
  }
});
</script>

<style lang="scss" scoped>
.fun-container {
  background-color: #181a24;
  width: 100%;
  height: 100%;
}

.build-container {
  width: 100%;
  height: calc(100% - 60px);
  .layerDrawer {
    position: fixed;
    top: 60px;
    left: 0px;
    width: 300px;
    height: calc(100% - 60px);
    background: #232630;
  }
  .map-container {
    width: 100%;
    height: 100%;
  }
  .manage-property {
    width: 340px;
    height: 100%;
    overflow: hidden;
    color: #b4b7c1;
    background: #232630;
    border-left: 1px solid #000000;
    position: absolute;
    right: 0;
    :deep(.el-tabs) {
      border: none;
      width: 100%;
      height: 100%;
      .el-tabs__header {
        width: 100%;
        display: flex;
        border: none;
        .el-tabs__nav {
          border: none !important;
        }
        .el-tabs__item {
          flex-grow: 1;
          border: none !important;
          color: var(--white-color);
          background-color: #383b47;
          &.is-active {
            background: linear-gradient(180deg, #8b58e7 0%, #642cff 100%);
          }
        }
        .el-tabs__nav,
        .el-tabs__nav-wrap {
          width: 100%;
        }
      }
      .tabs-label {
        i {
          margin-right: 5px;
        }
      }
    }
    .collapse-item {
      padding: 0 10px;
      font-size: 14px;
      justify-content: space-between;
    }
  }
  :deep(.el-tabs) {
    .el-tabs__content {
      height: calc(100% - 55px);
      .el-tab-pane {
        height: 100%;
      }
      .el-collapse-item {
        position: relative;
      }
    }
  }
  #pane-Rendering {
    :deep(.el-collapse) {
      overflow: auto;
      height: calc(100% - 20px);
    }
  }
}
</style>
