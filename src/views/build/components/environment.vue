<!--
 * @Author: Su
 * @Date: 2023-10-31 14:20:50
 * @LastEditTime: 2025-09-25 14:36:16
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @Description: 场景设置
 * @FilePath: \funcity-ide\src\views\build\components\environment.vue
-->
<template>
  <el-tabs v-model="state.sceneActiveTabs" class="environment-tabs">
    <el-tab-pane
      v-for="item in state.sceneTabs"
      :key="item.id"
      :label="item.label"
      :name="item.label"
    >
      <template v-if="state.sceneActiveTabs === '视角'">
        <el-button class="cameraView purple" @click="getCameraView('reset')">
          获取相机当前视角
        </el-button>
        <el-form-item label="自动旋转">
          <el-checkbox
            v-model="state.viewsConfig.isAutoRotate"
            @change="handleChange('isAutoRotate', '视角-自动旋转', 'viewsConfig')"
          ></el-checkbox>
        </el-form-item>
        <el-form-item label="缩放">
          <div class="flex flex-center-between flex-100">
            <ft-input
              v-model="state.viewsConfig.zoom[0]"
              type="number"
              :controls="false"
              :min="0"
              :max="22"
              bottom-label="最小值"
              @change="handleChange('zoom', '视角-缩放最小值', 'viewsConfig')"
            ></ft-input>
            <ft-input
              v-model="state.viewsConfig.zoom[1]"
              type="number"
              :controls="false"
              :min="0"
              :max="22"
              bottom-label="最大值"
              @change="handleChange('zoom', '视角-缩放最大值', 'viewsConfig')"
            ></ft-input>
          </div>
        </el-form-item>
        <el-form-item label="允许旋转">
          <el-checkbox
            v-model="state.viewsConfig.isRotate"
            @change="handleChange('isRotate', '视角-允许旋转', 'viewsConfig')"
          ></el-checkbox>
        </el-form-item>
        <el-form-item label="最大俯仰角">
          <ft-input
            v-model="state.viewsConfig.maxPitch"
            type="number"
            controls-position="right"
            :max="89.5"
            :min="1"
            @change="handleChange('maxPitch', '视角-最大俯仰角', 'viewsConfig')"
          ></ft-input>
        </el-form-item>
        <el-form-item label="最小坐标">
          <div class="flex flex-center-between flex-100">
            <ft-input
              v-model="state.viewsConfig.minExtent[0]"
              type="number"
              :controls="false"
              :max="180"
              :min="-180"
              unit="X"
              @change="handleChange('minExtent', '视角-最小坐标-X', 'viewsConfig')"
            ></ft-input>
            <ft-input
              v-model="state.viewsConfig.minExtent[1]"
              type="number"
              :controls="false"
              :max="90"
              :min="-90"
              unit="Y"
              @change="handleChange('minExtent', '视角-最小坐标-Y', 'viewsConfig')"
            ></ft-input>
          </div>
        </el-form-item>
        <el-form-item label="最大坐标">
          <div class="flex flex-center-between">
            <ft-input
              v-model="state.viewsConfig.maxExtend[0]"
              type="number"
              :controls="false"
              unit="X"
              @change="handleChange('maxExtend', '视角-最大坐标-X', 'viewsConfig')"
            ></ft-input>
            <ft-input
              v-model="state.viewsConfig.maxExtend[1]"
              type="number"
              :controls="false"
              unit="Y"
              @change="handleChange('maxExtend', '视角-最大坐标-Y', 'viewsConfig')"
            ></ft-input>
          </div>
        </el-form-item>
        <ft-collapse-item
          title="视角漫游"
          :is-series-tabs="true"
          type="dataSeries"
          :play-show="true"
          @handleSeries="handleRomas"
        >
          <ft-series-tabs
            :option="romesTabsName"
            @tabClick="handleRoamsTabClick"
            @change="state.romasTabs = $event"
          ></ft-series-tabs>
          <div v-for="(item, index) in romesTabsName" :key="index" class="romes-list">
            <template v-if="state.romasTabs === item">
              <el-form-item label="缩放层级">
                <ft-input
                  v-model="state.viewsConfig.roams[index].zoom"
                  type="number"
                  :min="0"
                  :max="22"
                  @change="handleChange('roams', '视角-视角漫游-缩放层级', 'viewsConfig')"
                ></ft-input>
              </el-form-item>
              <el-form-item label="坐标">
                <div class="flex flex-center-between flex-100">
                  <ft-input
                    v-model="state.viewsConfig.roams[index].center[0]"
                    type="number"
                    :controls="false"
                    :min="-180"
                    :max="180"
                    bottom-label="X"
                    @change="handleChange('roams', '视角-视角漫游-坐标X', 'viewsConfig')"
                  ></ft-input>
                  <ft-input
                    v-model="state.viewsConfig.roams[index].center[1]"
                    type="number"
                    :controls="false"
                    :min="-90"
                    :max="90"
                    bottom-label="Y"
                    @change="handleChange('roams', '视角-视角漫游-坐标Y', 'viewsConfig')"
                  ></ft-input>
                </div>
              </el-form-item>
              <el-form-item label="俯仰角">
                <ft-input
                  v-model="state.viewsConfig.roams[index].pitch"
                  type="number"
                  :min="0"
                  :max="90"
                  @change="handleChange('roams', '视角-视角漫游-俯仰角', 'viewsConfig')"
                ></ft-input>
              </el-form-item>
              <el-form-item label="偏转角">
                <ft-input
                  v-model="state.viewsConfig.roams[index].bearing"
                  type="number"
                  :min="-180"
                  :max="180"
                  @change="handleChange('roams', '视角-视角漫游-偏转角', 'viewsConfig')"
                ></ft-input>
              </el-form-item>
              <el-form-item label="间隔时间">
                <ft-input
                  v-model="state.viewsConfig.roams[index].gap"
                  type="number"
                  :min="0"
                  @change="handleChange('gap', '视角-视角漫游-间隔时间', 'viewsConfig')"
                ></ft-input>
              </el-form-item>
              <el-form-item label="持续时间">
                <ft-input
                  v-model="state.viewsConfig.roams[index].duration"
                  type="number"
                  :min="0"
                  @change="handleChange('duration', '视角-视角漫游-持续时间', 'viewsConfig')"
                ></ft-input>
              </el-form-item>
            </template>
          </div>
        </ft-collapse-item>
      </template>
    </el-tab-pane>
  </el-tabs>
</template>

<script setup>
import { reactive, defineProps, watch, computed, ref, onMounted } from 'vue';
import EnvManager from '@/funcity/core/EnvManager';
import { getAllCityLayersEdit } from '@/api/build';
import { formatDate } from '@/utils/util';
import { useStore } from 'vuex';
import { ElMessage } from 'element-plus';
// import { qualityAll } from '@/option/layerConfig';

const store = useStore();
const props = defineProps({
  envData: {
    type: EnvManager,
    default: undefined,
    required: true
  },
  data: {
    type: [Array, Object],
    default: () => {}
  },
  moduleId: { type: Number }
});
const moduleId = computed(() => {
  return props.moduleId;
});
const enviromentData = computed(() => {
  return props.envData;
});
const state = reactive({
  sceneActiveTabs: '视角',
  sceneActive: '有向光',
  romasTabs: '视角1',
  romasTabsIndex: 0,
  effectsActive: '开启后处理',
  sceneTabs: [{ id: 1, label: '视角' }],
  active: '',
  envConfig: {},
  ...enviromentData.value,
  viewsConfig: null
});
// const romesTabsName = computed(() => {
//   return state.viewsConfig.roams.map((item, index) => `视角${index + 1}`);
// });
const romesTabsName = ref([]);
onMounted(() => {
  state.viewsConfig.roams.forEach((item, index) => {
    romesTabsName.value.push(`视角${index + 1}`);
  });
});

// 接口更新
const handleUpdate = (name) => {
  const params = {
    name: 'options',
    type: 'maptalksMap',
    moduleId: moduleId.value,
    config: JSON.stringify({
      ...state.envConfig,
      updatedTime: formatDate()
    }),
    updatedTime: formatDate(),
    historyName: name,
    stateId: store.state.active.updateActiveState.tableId || 0
  };
  return getAllCityLayersEdit(params);
};

// eslint-disable-next-line sonarjs/cognitive-complexity
const handleChange = (item, subItem, name) => {
  const historyName = subItem?.name
    ? `修改${state.sceneActiveTabs}-${item.name}-${subItem?.name}`
    : `修改${state.sceneActiveTabs}-${item?.name}`;

  const envData = ref(props.envData);
  const itemName = item?.model;
  const subItemName = subItem?.model;
  // 请求接口保存数据
  handleUpdate(name === 'viewsConfig' || name === 'options' ? `修改-${subItem}` : historyName).then(
    (res) => {
      if (res.data.code !== 200) return;

      // 视角单独处理
      if (name === 'viewsConfig') {
        const { fteEditor } = window;
        if (fteEditor) {
          fteEditor.communication('setViewControlProps', {
            key: item,
            value: state[name][item]
          });
          window.viewer.funcity.cityRenderer.sunLight.target.position.copy(
            window.viewer.threeLayer.coordinateToVector3(state[name][item][0].center)
          );
        }
      } else if (name !== 'options') {
        const model = subItem ? state[name][item.model][subItem.model] : state[name][item.model];
        if (state.sceneActiveTabs === '场景') {
          envData.value[itemName][subItemName] = model;
        }
        if (state.sceneActiveTabs === '特效') {
          const { fteEditor } = window;
          if (fteEditor) {
            fteEditor.communication('updatePostEffect', {
              [item.model]: JSON.parse(JSON.stringify(state[name][item.model]))
            });
          }
        }
      }
      // 通知更新历史记录
      store.commit('updateActiveField', {
        fields: ['change'],
        values: [new Date().getTime()]
      });
    }
  );
};
// 获取相机当前视角
const getCameraView = (type) => {
  // const { fteEditor } = window;
  // if (fteEditor) {
  //   fteEditor.communication('getMapViewer', {}, (view) => {
  window.engine.command.getMapView.execute().then((view) => {
    if (view.log) return;
    const cache = view;
    if (type === 'add') {
      cache.gap = 0;
      cache.duration = 1.5;
      // 视角漫游数新增
      state.viewsConfig.roams.push(cache);
      romesTabsName.value.push(
        `视角${Number(romesTabsName.value[romesTabsName.value.length - 1].slice(2)) + 1}`
      );
    } else if (type === 'reset') {
      state.viewsConfig.roams[state.romasTabsIndex] = {
        ...state.viewsConfig.roams[state.romasTabsIndex],
        ...cache
      };
    }
    // window.fteEditor.communication('setDefaultView', state.viewsConfig.roams[0]);
    window.viewer.funcity.cityRenderer.sunLight.target.position.copy(
      window.viewer.threeLayer.coordinateToVector3(state.viewsConfig.roams[0].center)
    );
    handleUpdate();
  });
  //   });
  // }
};
// 视角漫游操作
const handleRomas = (params) => {
  switch (params) {
    case 'play':
      // eslint-disable-next-line no-case-declarations
      const jsonData = {
        roams: state.viewsConfig.roams
      };
      window.fteEditor.communication('roamingCamera', jsonData, () => {
        // console.log(result);
      });
      break;
    case 'add':
      getCameraView('add');
      break;
    case 'delete':
      if (romesTabsName.value.length === 1) {
        ElMessage.warning('不可删除!');
        return;
      }
      romesTabsName.value.splice(state.romasTabsIndex, 1);
      state.viewsConfig.roams.splice(state.romasTabsIndex, 1);
      if (state.romasTabsIndex === state.viewsConfig.roams.length) {
        state.romasTabsIndex -= 1;
      }
      state.romasTabs = romesTabsName.value[state.romasTabsIndex];
      handleUpdate();
      break;
    default:
      break;
  }
};
// 漫游视角点击
const handleRoamsTabClick = (params) => {
  state.romasTabsIndex = Number(params.index);
};
watch(
  () => props.data,
  (env) => {
    if (Object.keys(env).length > 0) {
      state.envConfig = env;
      const { viewpoint } = state.envConfig;
      state.viewsConfig = viewpoint;
    }
  },
  { deep: true, immediate: true }
);
</script>

<style lang="scss" scoped>
@use './scss/index.scss';
:deep(.cameraView) {
  border-radius: 5px !important;
  padding: 0 20px;
  height: 25px;
  line-height: 25px;
  font-size: 14px;
  margin-left: 160px;
  &:active {
    transform: scale(0.8);
  }
}
.form-img {
  width: 100px;
  height: 100px;
}
:deep(.el-tabs__item) {
  height: 30px;
  line-height: 30px;
  border-radius: 5px 5px 0px 0px !important;
  border-bottom: 2px solid #642cff;
}
.el-tabs {
  .el-tabs__content .el-tab-pane {
    // height: calc(100% - 50px) !important;
    box-sizing: border-box;
    padding-bottom: 5px;
    overflow: auto;
  }
}
</style>
