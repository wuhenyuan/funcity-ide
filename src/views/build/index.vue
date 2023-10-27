<!--
 * @Author: Su
 * @Date: 2023-10-11 14:27:48
 * @LastEditTime: 2023-10-27 12:01:00
 * @LastEditors: sudongpeng denny@frontop.cn
 * @Description:
 * @FilePath: \funcity-ide\src\views\build\index.vue
-->
<template>
  <div class="fun-container">
    <div class="build-header flex">
      <div class="header-left flex">
        <div class="layer-title fs-16">
          <i class="iconfont iconfont-sucai"></i>
          {{ state.cloudData?.name || '未标题' }}
        </div>
        <div class="layer-active fs-12" v-if="state.layerActive">
          <i class="iconfont iconfont-arrow"></i>{{ state.layerActive }}
        </div>
      </div>
      <div class="header-right flex flex-center">
        <div @click="handleSave" class="save-btn right-item" title="保存">
          <i class="iconfont iconfont-baocun fs-18"></i>
        </div>
        <div @click="logout" class="close-btn right-item" title="退出">
          <i class="iconfont iconfont-tichu fs-18"></i>
        </div>
      </div>
    </div>
    <div class="build-container flex">
      <layerDrawer class="layerDrawer" :data="layerData" @handleBtn="layerDrawerFun" />
      <div id="map-container" class="map-container" ref="dom"></div>
      <mapControl :targetMap="state.targetMap" />
      <div class="menu params manage-property">
        <el-tabs type="card" v-model="state.activeName" class="demo-tabs" @tab-click="handleClick">
          <el-tab-pane :name="item.name" v-for="item in state.tabsData" :key="item.id">
            <template #label>
              <div class="tabs-label">
                <i :class="`iconfont ${item.icon}`"></i>
                {{ item.label }}
              </div>
            </template>
            <template v-if="state.activeName === 'Environment'">
              <environment :envData="state.envData"></environment>
            </template>
            <template v-if="state.activeName === 'Rendering'">
              <div class="layer-name fs-14">图层-{{ state.layerActive }}</div>
              <rendering :name="state.layerActive" />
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
import { onMounted, reactive, watch, ref, onBeforeUnmount } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useStore } from 'vuex';
import html2canvas from 'html2canvas';
import layerDrawer from '@/views/build/components/layerDrawer.vue';
import layerDialog from '@/components/layer/layerDialog.vue';
import environment from '@/views/build/components/environment.vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import rendering from '@/views/build/components/rendering.vue';
import mapControl from '@/views/build/components/mapControl.vue';
import { cityScenesSave, cityScenesQueryById } from '@/api/build';
import { getDateObj } from '@/utils/util';
import Funcity from '../../funcity';

// 全局代理的数据
const dom = ref();
const router = useRouter();
const route = useRoute();
const store = useStore();
const layerData = ref();

const state = reactive({
  // 当前场景id
  id: null,
  activeOption: null,
  layerActive: '地面',
  data: [],
  activeName: 'Environment',
  globalTabs: [
    { id: 1, label: '环境', name: 'Environment', icon: 'iconfont-scenes' }
    // { id: 2, label: '后处理', name: 'PostProcessing', icon: 'iconfont-data_btn' }
  ],
  layerTabs: [{ id: 1, label: '渲染', name: 'Rendering', icon: 'iconfont-interactive_btn' }],
  tabsData: [],
  isPostProcessing: true,
  layerInfo: {},
  cloudData: {},
  // 新建图层显隐
  showLayerDialog: false,
  // 地图相关
  targetMap: undefined,
  envData: undefined
});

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
    return canvas.toDataURL('image/png'); // 转base64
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
          mapjson: funcity.save()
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
// 退出
const logout = () => {
  ElMessageBox.confirm(`是否保存? `, '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  })
    .then(() => {
      handleSave('out');
    })
    .catch(() => {
      router.push({ path: '/display' });
    });
};
const layerDrawerFun = (params) => {
  switch (params.title) {
    case '复制':
      break;
    case '新增图层':
      state.showLayerDialog = true;
      break;
    case '删除图层':
      break;
    default:
      break;
  }
};

const sendLayerList = (arr) => {
  store.commit('updateActiveField', {
    fields: ['layerList'],
    values: [arr]
  });
};

const handleLayerData = (layerInfo) => {
  const { map } = window.funcity;
  const { loader: layerLoader } = layerData.value;
  const { name: type } = layerInfo;
  if (!map) return '地图未初始化';
  if (!layerLoader) return new Error('layerLoader is undefined');
  const handle = {
    瓦片图层: () => {
      layerLoader.loadWMTS(layerInfo.data);
    },
    矢量切片: () => {
      layerLoader.loadVectorTileLayer(layerInfo.data);
    },
    geojson: () => {
      const fileData = layerInfo.data.localFile;
      layerLoader.loadGeoJson(JSON.parse(fileData));
    }
  };
  handle[type]();
  sendLayerList(layerData.value.rootData.children);
  return type;
};

const resolveMapJson = (cloudData) =>
  new Promise((resolve, reject) => {
    if (cloudData && cloudData.config) {
      const config = JSON.parse(state.cloudData.config);
      const _mapjson = config && config.mapjson;
      resolve(_mapjson);
    }
    resolve(undefined);
    reject();
  });

/**
 * 监听获取新建图层数据
 */
watch(
  () => store.state.active.layerInfo,
  (n) => {
    state.layerInfo = n;
    handleLayerData(state.layerInfo);
    state.showLayerDialog = false;
  },
  { deep: true }
);

// 监听当前图层选中
watch(
  () => store.state.active.layerChecked,
  (n) => {
    state.tabsData = n ? state.layerTabs : state.globalTabs;
    state.activeName = state.tabsData[0].name;
    state.layerActive = n ? n.label : '';
  },
  { immediate: true, deep: true }
);

onMounted(() => {
  // 保存当前场景id
  state.id = Number(route.params.id);
  cityScenesQueryById(state.id).then((res) => {
    // 云端数据本地暂存
    state.cloudData = res.data.result;
    resolveMapJson(state.cloudData).then((mapjson) => {
      // 默认地图
      const funcity = new Funcity.App(dom.value, mapjson);
      const { map, layerManager, envManager } = funcity;
      // 传值
      state.envData = envManager;
      layerData.value = layerManager;
      state.targetMap = map;
      // 新建场景用
      if (!mapjson) {
        const { maptalks } = window;
        const gltfLayer = new maptalks.GLTFLayer('gltfLayer');
        const cube = new maptalks.GLTFMarker(
          new maptalks.Coordinate([map.getCenter().x, map.getCenter().y, 150]),
          {
            symbol: {
              url: 'cube',
              shadow: true,
              scaleX: 1,
              scaleY: 1,
              scaleZ: 1
            }
          }
        );
        gltfLayer.addGeometry(cube);
        layerData.value.add(gltfLayer);
      }
      sendLayerList(layerData.value.rootData.children);
      window.funcity = funcity;
      // 开发环境挂载
      if (import.meta.env.DEV) {
        window.map = funcity.map;
      }
    });
  });
});

onBeforeUnmount(() => {
  state.id = null;
  state.cloudData = null;
  if (window.funcity) {
    window.funcity.remove();
  }
});
</script>

<style lang="scss" scoped>
.fun-container {
  background-color: #181a24;
  width: 100%;
  height: 100%;
}
.build-header {
  width: 100%;
  height: 40px;
  line-height: 40px;
  padding: 0 10px;
  background-image: url('@img/bg/data_top_bg.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  text-align: left;
  justify-content: space-between;
  color: var(--default-color);
  box-sizing: border-box;
  align-items: center;
  border-bottom: 1px solid #000000;
  .header-left {
    width: fit-content;
    height: 20px;
    line-height: 20px;
    cursor: default;
    div {
      padding: 0px 5px;
    }
  }
  .right-item {
    background-image: url('data:image/png;base64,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');
    background-repeat: no-repeat;
    background-size: contain;
    width: 36px;
    height: 36px;
    line-height: 33px;
    text-align: center;
    margin: 4px 16px 0 0;
    cursor: pointer;
  }
}
.build-container {
  width: 100%;
  height: calc(100% - 40px);
  .layerDrawer {
    position: fixed;
    top: 50px;
    left: 30px;
    width: 300px;
    height: 400px;
    background: #232630;
  }
  .map-container {
    width: calc(100% - 340px);
    height: 100%;
  }
  .manage-property {
    width: 340px;
    height: 100%;
    overflow: hidden;
    color: #b4b7c1;
    background: #232630;
    border-left: 1px solid #000000;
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
