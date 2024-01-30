<!--
 * @Author: Su
 * @Date: 2023-10-11 14:27:48
 * @LastEditTime: 2024-01-10 09:47:26
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\views\build\index.vue
-->
<template>
  <div class="fun-container">
    <mapTop :moduleId="state.id" @click="handleMenu" v-if="state.id" />
    <div class="build-container flex">
      <layerDrawer
        :class="`layerDrawer vivify ${state.layerDrawer ? 'fadeInLeft' : 'fadeOutLeft'}`"
        :data="state.layers"
        :moduleId="state.id"
        @handleBtn="layerDrawerFun"
      />
      <submenu
        :class="`submenu ${subStatus ? 'input' : 'out'}`"
        :baseList="topMenu[baseIndex]"
        :baseListDetail="baseListDetail"
        :page="page"
        :openArray="openArray"
        @handleSub="handleSub"
        @getSizeChange="handleSizeChange"
        @getCurrentChange="hanldeCurrentChange"
      ></submenu>
      <div id="map-container" class="map-container" ref="dom"></div>
      <mapControl :targetMap="state.targetMap" />
      <div
        :class="`menu params manage-property vivify ${
          state.propertyDrawer ? 'fadeInRight' : 'fadeOutRight'
        }`"
      >
        <el-tabs type="card" v-model="state.activeName" class="demo-tabs">
          <el-tab-pane :name="item.name" v-for="item in state.tabsData" :key="item.id">
            <template #label>
              <div class="tabs-label">
                <i :class="`iconfont ${item.icon}`"></i>
                {{ item.label }}
              </div>
            </template>
            <template v-if="state.activeName === 'Environment'">
              <environmentCom
                v-if="state.envData"
                :moduleId="state.id"
                :envData="state.envData"
                :data="state.maptalksMap"
              ></environmentCom>
            </template>
            <template v-if="state.activeName === 'EnvironmentThree'">
              <EnvironmentThree
                v-if="state.envData"
                :moduleId="state.id"
                :envData="state.envData"
                :data="state.environment"
              ></EnvironmentThree>
            </template>
            <template v-if="state.activeName === 'Rendering'">
              <div class="layer-name fs-14">
                {{ state.layerActive }}<br />
                <div class="sub-label">v1.0.0 | {{ state.layerActive }}</div>
              </div>
              <!-- <rendering :name="state.layerActive" /> -->
              <layerConfig :name="state.layerActive"></layerConfig>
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
import layerConfig from '@/views/build/components/layerConfig.vue';
import mapControl from '@/views/build/components/mapControl.vue';
import submenu from '@/views/build/components/submenu.vue';
import {
  cityScenesSave,
  getAllCityLayers,
  getLayersAdd,
  getLayersDelete,
  getAllCityLayersCopy,
  vectorUploadFile
} from '@/api/build';
import { getAssetsGroup } from '@/api/asset';
import { getPublicResourceDetailList } from '@/api/visual';
import { getDateObj, uuid, base64ToFile, moveSort } from '@/utils/util';
import { getActive, setActive } from '@/utils/auth';
import useFrontToMap from '@/hooks/useFrontToMap';
import LoadingController from '@/utils/loading';
import { menuTag } from '@/option/config.js';
import * as funcityIde from '../../funcity';

// 全局代理的数据
const dom = ref();
const router = useRouter();
const route = useRoute();
const store = useStore();
const loadingController = new LoadingController();

const menu = {
  瓦片图层: 'tilelayer',
  矢量切片: '矢量切片',
  geojson: 'geojson',
  地形服务: '地形服务'
};

//顶部图标和模型
const categoryValue = ref('全部');
const baseIndex = ref(0);
const subStatus = ref(false);
const baseListDetail = ref([]);
const categoryList = ref([]);
const baseList = ref([]);
const activeMenu = ref(0);
const activeAside = ref(0);
const openArray = ref([]);
const submenuRef = ref(null);
const page = ref({
  pageSize: 9,
  current: 1,
  total: 0
});
const topMenu = ref([
  [
    { label: '模型', children: [], minioType: '2' },
    { label: '我的', children: [], minioType: '1' }
  ],
  [
    {
      label: '图标',
      id: 0,
      minioType: '2',
      children: []
    },
    { label: '我的', id: 1, minioType: '1', children: [] }
  ]
]);

const state = reactive({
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
    case '保存封面':
      saveScenePic().then((dataURL) => {
        const file = base64ToFile(dataURL);
        const formdata = new FormData();
        const fileParams = {
          file,
          id: state.id,
          resourceType: '1'
        };
        Object.keys(fileParams).forEach((item) => {
          formdata.append(item, fileParams[item]);
        });
        vectorUploadFile(formdata).then((res) => {
          const { code, result } = res.data;
          if (code !== 200) return;
          // 封面地址缓存
          setActive('thumbnail_url', result.url);
          const { y, m, d, h, mm, s } = getDateObj();
          cityScenesSave({
            id: state.id,
            updatedTime: `${y}-${m}-${d} ${h}:${mm}:${s}`,
            config: '{}',
            imgUrl: result.url,
            thumbnailUrl: result.url
          }).then((save) => {
            if (save.data.code === 200) {
              ElMessage.success('封面保存成功');
            } else {
              ElMessage.error('封面保存失败');
            }
          });
        });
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
      break;
    case '预览':
      // router.push({ path: `/cityView/${state.id}` });
      window.open(`#/cityView/${state.id}`, '_blank');
      // 保存后跳转
      // handleSave();
      break;
    case '图标':
      subStatus.value = !subStatus.value;
      baseIndex.value = 1;
      if (subStatus.value) getIconData();
      break;
    default:
      break;
  }
};

//组件事件
const handleSub = (type, params) => {
  switch (type) {
    case 'subIndex':
      activeMenu.value = index;
      break;
    case 'aside':
      activeAside.value = index;
      page.value.pageSize = 9;
      page.value.current = 1;
      page.value.total = 0;
      categoryValue.value = '全部';
      if (baseIndex.value > 1) return; // z
      if (activeMenu.value === 0) setTimeout(() => getSystemBaseListDetail(), 50);
      else getChildDataList();
      break;
    case 'opne':
      if (page.value.total === 0) handleMenu({ label: '图标' });
      break;
  }
};

//获取图标资源
const getIconData = () => {
  getAssetsGroup().then((res) => {
    const { success, result } = res.data;
    if (!success) return;
    // 系统资产
    const systemDataList = result?.systemModelGroups?.list || [];
    // 我的资产
    const personalDataList = result?.modelGroups?.list || [];
    const count = result?.modelGroups?.count || 0;
    // 系统资产分组列表赋值
    topMenu.value[baseIndex.value][0].children = systemDataList[baseIndex.value]?.list;
    // 二级分类恢复默认值
    categoryValue.value = '全部';
    // activeMenu: 模型/图标为0,我的为1
    if (activeMenu.value === 0 && baseIndex.value < 2) {
      setTimeout(() => getSystemBaseListDetail(categoryValue.value), 50);
    }
    // 我的资产分组列表赋值
    // baseIndex: 0为模型，1为图标 分别对应isSub的component-model和component-icon
    topMenu.value[baseIndex.value][1].allCount = count;
    const updataChildren = [
      ...personalDataList.map((item) => {
        return {
          ...item,
          label: item.name
        };
      }),
      {
        ...menuTag.assets[1].children[0],
        count: res.data?.result?.modelGroups?.unCount
      }
    ];
    topMenu.value[baseIndex.value][1].children = updataChildren;
    if (activeMenu.value === 1) getChildDataList();
  });
};

// const getCategoryList = (list) => {
//   categoryList.value = [{ label: '全部', id: (list || []).map((item) => item.id) }, ...list];
//   return ['全部', ...(list || []).map((item) => item.label)];
// };

// 获取系统资产的具体内容
const getSystemBaseListDetail = async (category = '全部') => {
  if (!(activeMenu.value === 0 || categoryList.value.length || baseIndex.value === 1)) return;
  let id;
  // 模型
  if (baseIndex.value === 0) id = categoryList.value.find((item) => item.label === category)?.id;
  // 图标
  else id = topMenu.value[baseIndex.value][0].children[activeAside.value]?.id;
  if (!id) return;
  const groupIds = Array.isArray(id) ? id : [id];
  if (!groupIds.length) {
    baseListDetail.value = [];
    return;
  }
  const detail = await getPublicResourceDetailList({
    size: page.value.pageSize, // 每页放多少个
    current: page.value.current, // 当前页码
    groupIds
  }).then((res) => res.data);
  const { success, result } = detail;
  if (!success) return;
  baseListDetail.value = result.records;
  page.value.total = result.total;
  if (baseListDetail.value.length === 0 && page.value.current !== 1) page.value.current = 1;
};

const handleSizeChange = (val) => {
  page.value.pageSize = val;
  getSystemBaseListDetail(categoryValue.value);
};

const hanldeCurrentChange = (val) => {
  page.value.current = val;
  getSystemBaseListDetail(categoryValue.value);
};

const handleLayerData = (layerInfo) => {
  const { map, layerHandler } = window.funcity;
  const type = layerInfo?.data?.type || layerInfo?.type || layerInfo?.name;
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
    },
    地形服务: () => {
      layerHandler.loadTerrain(layerInfo);
    }
  };
  handle[type]();
  return type;
};

// const resolveMapJson = (cloudData) =>
//   new Promise((resolve, reject) => {
//     if (cloudData && cloudData.options) {
//       const { bearing, center, pitch, zoom, ambient, dirctionLight, shadow, skybox, viewpoint } =
//         cloudData.options;

//       const data = {
//         defaultView: {
//           bearing,
//           center,
//           pitch,
//           zoom
//         },
//         extent: cloudData.extent || { xmin: 0, ymin: 0, xmax: 180, ymax: 90 },
//         ambient,
//         dirctionLight,
//         shadow,
//         skybox,
//         viewpoint
//       };
//       resolve(data);
//     }
//     resolve(undefined);
//     reject();
//   });
// // 初始化地图
// const initMap = (cloudData) => {
//   resolveMapJson(cloudData).then((data) => {
//     // 默认地图
//     window.state = state;
//     const config = {
//       layers: state.layers,
//       ...data
//     };

//   });
// };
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
      } catch (err) {
        params[item] = [];
      }
      state[item] = params[item];
    });
    const funcity = new funcityIde.Funcity(dom.value, params, process.env.VITE_APP_MINIO_BASE_URL);
    const { map, envManager } = funcity;
    // 传值
    state.envData = envManager;
    state.targetMap = map;

    window.funcity = funcity;
    // 开发环境挂载
    if (import.meta.env.DEV) {
      window.map = funcity.map;
    }
    loadingController.hideLoading();
    // Object.keys(params).forEach((item) => {
    //   try {
    //     Object.keys(params[item]).forEach((subItem) => {
    //       params[item][subItem] = JSON.parse(params[item][subItem]);
    //     });
    //     state[item] = params[item];
    //   } catch (err) {
    //     params[item] = [];
    //   }
    // });
    // // 初始化地图
    // initMap(state.maptalksMap);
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
    });
};
const setLayerPosition = (params) => {
  // 方法1：直接修改layers数据
  const activeNode = store.state.active.layerActive;
  const index = state.layers.findIndex((item) => item.id === activeNode.id);
  state.layers = moveSort(state.layers, index, params.title === '置顶' ? 0 : state.layers.length);
  // 方法2：通过store传值 通知layerList文件修改并重新排序
  // store.commit('updateActiveField', {
  //   fields: ['layerPosition'],
  //   values: [{ title: params.title, updatedTime: new Date().getTime() }]
  // });
};
const removeLayer = (selected) => {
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
};
const layerDrawerFun = (params) => {
  const selected = store.state.active.layerActive;
  // if (!selected && params.title === '删除图层') return;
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
    case '置顶':
    case '置底':
      if (!selected) {
        ElMessage.warning('请选择需要操作的图层!');
        return;
      }
      setLayerPosition(params);
      break;
    case '删除图层':
      if (!selected) {
        ElMessage.warning('请选中需要删除的图层!');
        return;
      }
      removeLayer(selected);

      break;
    default:
      break;
  }
};
const simulateProgress = () => {
  // 使用示例
  loadingController.showLoading();
};
/**
 * 监听获取新建图层数据
 */
watch(
  () => store.state.active.layerInfo,
  (n) => {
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

onMounted(() => {
  nextTick(() => {
    // 保存当前场景id
    state.id = Number(route.params.id);
    localStorage.setItem('sceneId', state.id);
    initScene(state.id);
    simulateProgress();
  });
});

onBeforeUnmount(() => {
  state.id = null;
  state.cloudData = null;
  if (window.funcity) {
    window.funcity.remove();
    localStorage.removeItem('sceneId');
    localStorage.removeItem('thumbnail_url');
  }
});
</script>

<style lang="scss" scoped>
.fun-container {
  background-color: #181a24;
  width: 100%;
  height: 100%;
  .layer-name {
    margin-bottom: 14px;
    text-align: left;
    padding-left: 16px;
    font-size: 12px;
    color: #fff;
    .sub-label {
      color: #666666;
      margin-top: 8px;
      white-space: nowrap;
      font-size: 12px;
    }
  }
}
@keyframes fadeInout {
  0% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}
.submenu {
  &.out {
    display: none;
    opacity: 0;
  }
  &.input {
    animation: fadeInOut 2s ease-in-out infinite;
  }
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
