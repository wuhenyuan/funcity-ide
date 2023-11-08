<!--
 * @Author: Su
 * @Date: 2023-10-11 14:27:48
 * @LastEditTime: 2023-11-08 11:53:33
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\views\build\index.vue
-->
<template>
  <div class="fun-container">
    <div class="build-header flex">
      <div class="header-left flex">
        <div class="layer-title flex flex-center fs-16">
          <i class="iconfont"></i>
          <div class="scene-label">
            <div class="scene-name">
              {{ state.cloudData?.name || '未标题' }}
            </div>
            <div class="scene-version flex flex-justify-between">
              <span class="scene-versionCode">
                版本: {{ state.cloudData?.versionCode || 'V1' }}
              </span>
              <span class="scene-versionCode-action">切换版本</span>
            </div>
          </div>
        </div>
        <div class="menu flex flex-justify-between">
          <div class="control-list flex">
            <div
              class="control-list-item flex flex-center"
              v-for="item in state.headData.list"
              :key="item.id"
              @click="handleMenu(item)"
            >
              <i :class="`iconfont fs-24 ${item.icon}`"></i>
              <div class="control-item-description">
                <div class="list-name">{{ item.label }}</div>
                <div class="list-name-en">{{ item.enLabel }}</div>
              </div>
            </div>
          </div>
          <div class="menu-operation flex flex-center">
            <div
              class="menu-operation-item"
              :title="item.label"
              v-for="item in state.headData.common"
              :key="item.id"
              @click="handleMenu(item)"
            >
              <i :class="`iconfont ${item.icon}`"></i>
            </div>
          </div>
        </div>
      </div>
      <div class="header-right control-list flex flex-center">
        <div @click="handleSave" class="save-btn flex flex-center control-list-item" title="">
          <i class="iconfont fs-24 iconfont-preview"></i>
          <div class="control-item-description">
            <div class="list-name">预览</div>
            <div class="list-name-en">preview</div>
          </div>
        </div>
        <div @click="logout" class="close-btn right-item" title="退出">
          <i class="iconfont iconfont-closeToHomepage fs-18"></i>
        </div>
      </div>
    </div>
    <div class="build-container flex">
      <layerDrawer
        :class="`layerDrawer vivify ${state.layerDrawer ? 'fadeInLeft' : 'fadeOutLeft'}`"
        :data="$layerManager"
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
const $layerManager = ref();

const state = reactive({
  // 当前场景id
  id: null,
  activeOption: null,
  layerActive: '地面',
  layerDrawer: true,
  propertyDrawer: true,
  headData: {
    list: [
      { id: 1, label: '模型', enLabel: 'model', icon: 'iconfont-model', disabled: true },
      { id: 2, label: '图标', enLabel: 'icon', icon: 'iconfont-dingwei', disabled: true },
      {
        id: 3,
        label: '灯光相机',
        enLabel: 'light&camera',
        icon: 'iconfont-iconfont22tishi',
        disabled: true
      },
      {
        id: 4,
        label: '场景状态',
        enLabel: 'scene status',
        icon: 'iconfont-3zhuangtailan',
        disabled: true
      },
      // { id: 5, label: '坐标', enLabel: 'coordinate', icon: 'iconfont-overseas', disabled: true },
      {
        id: 6,
        label: '接口调试器',
        enLabel: 'interface debug',
        icon: 'iconfont-jiekousheji',
        disabled: true
      }
    ],
    common: [
      { id: 1, label: '左侧栏', icon: 'iconfont-zuoce', disabled: true },
      { id: 2, label: '右侧栏', icon: 'iconfont-youce', disabled: true },
      { id: 3, label: '导出图片', icon: 'iconfont-picture', disabled: true },
      { id: 4, label: '导入场景', icon: 'iconfont-daoru1', disabled: true },
      // { id: 5, label: '返回场景', icon: 'iconfont-scenes', disabled: false },
      { id: 6, label: '保存', icon: 'iconfont-save1', disabled: true }
      // { id: 5, label: '右侧栏', icon: 'iconfont-youce', disabled: true },
      // { id: 6, label: '右侧栏', icon: 'iconfont-youce', disabled: true }
    ]
  },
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
  const selected = store.state.active.layerChecked;
  switch (params.title) {
    case '复制':
      $layerManager.value.copy(selected);
      break;
    case '添加':
      state.showLayerDialog = true;
      break;
    case '删除图层':
      $layerManager.value.remove(selected);
      break;
    default:
      break;
  }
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
  const { loader: layerLoader } = $layerManager.value;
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
  sendLayerList($layerManager.value.rootData.children);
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
      const funcity = new Funcity.App(dom.value, mapjson, state.cloudData);
      const { map, layerManager, envManager } = funcity;
      // 传值
      state.envData = envManager;
      $layerManager.value = layerManager;
      state.targetMap = map;

      sendLayerList($layerManager.value.rootData.children);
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
  height: 60px;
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
    width: calc(100% - 200px);
    height: 60px;
    cursor: default;
    .scene-label {
      width: calc(100% - 46px);
    }
    .layer-title {
      width: 196px;
      justify-content: flex-start;
      padding-right: 2px;
      box-sizing: border-box;
      .iconfont {
        background-image: url('data:image/png;base64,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');
        background-repeat: no-repeat;
        background-size: contain;
        left: 6px;
        width: 36px;
        height: 36px;
        padding-right: 10px;
        display: inline-block;
      }
      .scene-version {
        color: #b4b7c1;
        font-size: 12px;
        cursor: pointer;
      }
      .scene-versionCode-action {
        text-decoration: underline;
      }
    }
    .menu {
      width: calc(100% - 200px);
      .control-list {
        &-item {
          font-size: 12px;
          -webkit-box-sizing: border-box;
          padding: 1px 11px 2px 8px;
          box-sizing: border-box;
          // padding-top: 10px;
          background-image: url(data:image/png;base64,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);
          background-repeat: no-repeat;
          background-size: 100% 100%;
          min-width: 108px;
          height: 54px;
          cursor: pointer;
          color: #b4b7c1;
          margin-top: 5px;
          .control-item-description {
            margin-left: 8px;
          }
        }
      }
      .menu-operation {
        &-item {
          width: 25px;
          height: 25px !important;
          line-height: 25px;
          text-align: center;
          background-color: #373a47;
          cursor: pointer;
          color: #b4b7c1;
          font-size: 12px;
          margin-right: 12px;
          border-radius: 4px;
        }
      }
    }
  }
  .control-list {
    &-item {
      font-size: 12px;
      -webkit-box-sizing: border-box;
      padding: 1px 11px 2px 8px;
      box-sizing: border-box;
      // padding-top: 10px;
      background-image: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGwAAAA2CAYAAAAic3xcAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAu/SURBVHgB7RzLihzJMbKqex6SRg+0slaywDrIexh88mIf7MuADgbjk2FOOq/v/gKhf/A3GIMOPtgY1qxBAoPYg1nQQRhWwsLrRbDCemD0mOmuDEdEZWRFZmV198i21LuuGIrKR0RkZEZFZFRkTTtYDs5WEBGcc0O41I2xcwjP8uDyEH7et2TsIu9VZMjbw3hccLatJOMyXrZ9RXkQFkCuDK4jEbof/vinHzr0H5HcH6CHHRjh7YBzf6nQ/+7OnT/+vtRd28qNGzf4Vh3Ot38B3l+n8kXS9yaM8DbhItna3re/81335Rf3P8s7K1Nm66o+/uTTn3mPH8EI7xQc6eAHP7r6IRftNqMWxg1ub2+vmjX1L6l8AUZ45+BcdfHLLx78gcu3b9+WvS2xsFu3btXkAr8PI6wFkGV9sLu7W927d08MittUYdJw4cKFGkZYG3DgTpCy6sePH0eXqAqTEPbRo0cVjLBuUJPnUwtz1sLYukaFrR9Ed0iAVdbgYIR1g+rKlSvJHibRx+XLl+H06dOjwtYQ7t+/7/b396U8CW3u4cOHfEcYYS3h5s2bco97FlvYCOsHZ86cSXQjexiZm1rW6BLXDJ4+fQrB+zE4cYlqbiOsNbBRSZQIuqGR+Y172BoCu8Tr169LWRSmFsbmN8LaAQeE0ZCSsH6EtQTRDx19pblEs7GNsMagmY5x71pviNE7R4lRWZzpeP/9c1Ju+DuG8C3DfD6XO1d946HxjdS5PJ+35cZ7qjcwwn8dHKWmkLIdUpnYnmfPnqHXj1BYqUGv0+k05wGpUaYfmsxmM+lnZYpSSZHEmO5zuY9wJEAymLjgk6zTIbdLV2Fho14wdrdfM3mtSN90OpH26RSNbjslHx4EhZIiZzNWopf7CGUIUaIkgEVh/B7GoT2/h2ETv+4qQN6HQQVIBzVOfKbqDipTjrQttBbLit2A7a0Oo7VAD4eHM7HO0SITkBfnJNNB72FO+xA8qaaKmC6hA9Pf1r1XVxqwfOwBDUZdTwJM2iZ1DUiXumCmb/wc/Jwtsfm/VCLnEk+dOsVRvCxV7hIp2PDAxsJrUjkPujbJyWbwbqw0UUfAj3iRvuPT8g44gT4aY2q00Jh2R2es0w2+ppHnnPdFcqG8V3JA5JtvrgLZiDShwV9P5QoTH+eDSXkPUTletyC+azuEPuxs0Ie2WIbAR0GVi4Z3N3oSzxTlEKVVsLG5IVfLv90DWYkcqWrk+k0D/ho5MRw5wOR9SPai7s6Q18XCQhuvJiodX2BoIg7VyTJsW3LP2gQf2+Cm1K40gG1Eu0Fu9NixbTixcwJOntyB4yeOkUKnUNVf+++KZNK9A0xOTT1//hxL+wNmEaOqxA30D9EILNt/gh/1YX8b4oOmpc+CVFhPYFpPIsac3OesCa8Z869PRMp7GLtEjTNUYRhSUy5fiFYx2SYT6sNLjwldG1y4JMjoDuBcytcPqyLl48yD4wbwdAyaKFngJESnbKj88s+Ka+ZtImBdAxmbkLd7WFw1iQ858KA/Dil4v2iwkXq7nm2bgjexe44jdHRXHC5j1EuK0658526tDiI9/TXQBD4YcVQ+kVcjW4dxDCzw4deQzc1N8BtBDu/FChvO5DTrpUDOdFy7do3/SQX1axx29Ky8ras/+fknRSr7uGrdDeAoXhZEJO0lcNk4OR0U+u0dCryH6BaBa19TMLhPfjjeVSDz6Z2Pr9LtgC7ONjSaS1y0JaSAA+UhPBxoH6CJ/ye1jA4zGhj4P6yjjK8opCzeB+nFEOpJF7RoHvUtu1FrFi6JEiXTYaO9FS6FUvtReQ3RLeOV97/p2Mvo2Y1OJhPY3NqQiJQvLnMqbkKKdZWD/wGIQHTi3GU6FPglLX9qcs/X94zlp8wDwirilzwrTxyT4AOLeIt4vMm4b4JbV7VcEZcUy9bHL/Oe9lYMrz//CXAErweYvUxHu5m3eUG9J0uvnmbZjNF4n2QfMfylr4vmdGWwyf1pe3KAyT5kNjDlkexlpUfNJfTY2wChvDcyrjMTjy47lU/LdTWB9vWvTbF5eW9sXai40iMq0R4uT6y09OLcRlpYmTtDTBZxTje0+XSfEu/aRWEeTPQY+WR0sc+kQhBipNdlIdPIdeG+hCpBoIuc+jh2Xjqazq/KXxux6fAwnaOUMZ17XMNA4yp2mZ4WfBL4+jZDxOywTQHqqcciZebnYdCminwMvQVMRjeZuo240KrEJzgeswUzPEt9XhxqlwWL7SEnuTzKDBIMRaphFAVeqNaAWjqEdNzOBn1vTgjpfH18RNo5iMzY0SYPcqWWWbf/Wenqzot0WSXXyYnpiXNo66SEQhlCFFU7sMdgOOQje74q55nvigWUwYYl/Wby/THa4x/eL62HFqxCnfekGFRk7nCRWFjo5PVrj6P69VjmuJfuHAiePXtWTpw58p2UmHVSDW/zvrE1WxqiW2W1k00qK5d5tgEKABTCocUviqHFl5JfKQ80uCUZLG65ry9TL7gzGe50Pu0/Q2g5z3TAQtNKhl34XBXwjwIlGbAcsXrMYgQ0VLg0sszv6Zh5+Shy21Ys8u6vC/ZwujPKFiY5hvhdXC5klfkND0eHyvzICI8Zt/68PdQVJx/Phg9a95mci+Rrz/CcfHjE+Hb+Wq+gP0eLe+RyGBONbHl/aceOLjF8meNoM31BXI5Lo75X28BA8n7dwabWVwLLj3OM6leVZ0DzkI5rvUdpJJ/LZsbybQwNiyA5w8ueVR8i4C4A62RL5arK8iIU10wwfZPJYXiEcTRbryCte3t7Tr/MofTLg9gr5/w+VXE++SWL0aNVfEtX4IkrPASy66GNLXyfx4ry4cIx0ogSTISYjAdDTDp81HpJrkx+38zu5p/Pi8LOnTsnxyuszZf/ev5rWQS52qMIfpHt2sCka3RCXb8PuHqHhC7nYRela5cjf8SkXfkluE3HQPhlciZjg+FRmlupT3k0rUxRLjN+Mh508ovMdl2MIG0/JuPYS+lfvnyZJ+KdhP/hdyCq169f11999Y8n733rYk1v69/rHgnzeCy74Gg0uIjHUduWjQlvKK+FVcZ7Ezmy/oODV7+5+9mff0vFGW1XzZMnT9h/ov0lHLa2amdnp/77w8//eurMe/+cVNMTVVWdgxHeCpDFvaQt6fNnTx7/6m8P7v6JtqlDap4HZcVcAGeCK0oussI4+bV5/PjxzRcvXvCPgnFQIt/f02Gf7HEHBwdxAD4ApLoLZe5z4Z7LkuQaAl2xL6szPykQPhZwQft1LoFvEdfQuMDP1pUu6dc56vwCCZbogry9+Wfj9eZn+sRzb29vz169esXnX6/BnIW1x0ggmuVf3Kt2d3drco/8KRJfrLzp1tZWTa5SB7ID9l5fCBcZl+5Sp3Ip+2oFh0Id8nbmG/iBxeVxQltJHlRaK4fWDa3gBpldNk5pfiW5MfDTsjM8lsmp7Xp5MpgZGQwriS3skAxqTgYl/VYJ6hZrCkKmZI41RSjT0CbBCTECYtR7Fz127JijDdJOogSO8HgjxUADgSbyYHrbBuV0+yLr6Y3BoDx1zOwuvEptuWzMP+et/DO63vu9lbkwht7Z7XlKws8przunvWtGr1rz0I4AaWJRysbS6vPnz1ez2awmH+oMriOGSAxlQP4qlb+2guWQ0HEDnw7wuEpfqktC2shJ48n3ecqHcRgUz44R6IuWx3hKp3jchuan7kgOCHIwT/kCN/xSqeWbgB3zCGsjOUPmTWvtL1261Jw8ebIhHcjeFU7QB/moRfH+JXsaX3SIxj5jmy5737J1GmibL9O2bXGVh+IYnjnOVsDZNviWt6XdysaMMjFOJnfkby8zluXVk8H2KX7Gr9hWolP5TN8mWRSvNW9HE44rYNWMXnjKopsMxPXQtb+/r+VJ3m76SviD/Fals21aXsB/MlCOFyURJotkW3XMoTks6de1dogrGWYfAqFTJkaZYJgme2GmcIuf1C3+QF9Co+V83NL3GJlcYFxdIru527Hz+ec8c5lymiFevbln9aXwb6EbkakfYeXpAAAAAElFTkSuQmCC);
      background-repeat: no-repeat;
      background-size: 100% 100%;
      min-width: 108px;
      height: 54px;
      cursor: pointer;
      color: #b4b7c1;
      margin-top: 5px;
      .control-item-description {
        margin-left: 8px;
      }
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
    // margin: 4px 16px 0 0;
    cursor: pointer;
    &.close-btn {
      width: 46px;
      height: 46px;
      line-height: 40px;
      margin: 4px 10px 0 0;
    }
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
