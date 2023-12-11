<!--
 * @Author: Su
 * @Date: 2023-10-31 14:20:50
 * @LastEditTime: 2023-12-11 16:39:17
 * @LastEditors: su
 * @Description: 场景设置
 * @FilePath: \funcity-ide\src\views\build\components\environment.vue
-->
<template>
  <el-tabs class="environment-tabs" v-model="state.sceneActiveTabs" @tab-click="handleClick">
    <el-tab-pane
      :label="item.label"
      :name="item.label"
      v-for="item in state.sceneTabs"
      :key="item.id"
    >
      <template v-if="state.sceneActiveTabs === '场景' && state.sceneConfig">
        <el-collapse accordion v-model="state.sceneActive">
          <el-collapse-item
            v-for="item in sceneForm"
            :key="item.name"
            :name="item.name"
            :title="item.name"
            :disabled="
              state.sceneConfig[item.model].hasOwnProperty('enable')
                ? !state.sceneConfig[item.model]?.enable
                : false
            "
          >
            <template #title v-if="item.disabled">
              <div class="flex collapse-title-content">
                <span class="collapse-title">{{ item.name }}</span>
                <span
                  :class="`iconfont fs-12 ${
                    state.sceneConfig[item.model].enable ? 'iconfont-eye_open' : 'iconfont-eye_hide'
                  }`"
                  @click.stop="handleVisible(item)"
                ></span>
              </div>
            </template>
            <div class="form-item-list" v-for="subItem in item.config" :key="subItem.name">
              <el-form-item
                :label="subItem.name"
                v-if="
                  subItem.hasOwnProperty('concat')
                    ? state.sceneConfig[item.model][subItem.concat]
                    : true
                "
              >
                <template v-if="subItem.type === `slider-input`">
                  <ftSliderInput
                    :min="subItem.min"
                    :max="subItem.max"
                    :step="subItem.step"
                    showInput
                    v-model="state.sceneConfig[item.model][subItem.model]"
                    @change="handleChange(item, subItem, 'sceneConfig')"
                  ></ftSliderInput>
                </template>
                <ft-color-picker
                  v-if="subItem.type === 'color'"
                  v-model="state.sceneConfig[item.model][subItem.model]"
                  :format="subItem.format"
                  showInput
                  @change="handleChange(item, subItem, 'sceneConfig')"
                />
                <el-select
                  v-model="state.sceneConfig[item.model][subItem.model]"
                  v-if="subItem.type === 'select'"
                  @change="handleChange(item, subItem, 'sceneConfig')"
                >
                  <el-option
                    v-for="optionKey in subItem.data"
                    :key="optionKey.id"
                    :label="optionKey.label"
                    :value="optionKey.value"
                  ></el-option>
                </el-select>
                <el-switch
                  v-if="subItem.type === 'switch'"
                  v-model="state.sceneConfig[item.model][subItem.model]"
                  :model-value="Boolean(state.sceneConfig[item.model][subItem.model])"
                  @change="handleChange(item, subItem, 'sceneConfig')"
                ></el-switch>
                <template v-if="subItem.type === 'hdr'">
                  <div class="upload-box">
                    <ft-upload
                      v-model="state.sceneConfig[item.model][subItem.model]"
                      :multiple="false"
                      :showFileList="false"
                      :accept="subItem.accept"
                      :resourceType="subItem.resourceType"
                      @change="handleChange(item, subItem, 'sceneConfig')"
                    />
                  </div>
                </template>
              </el-form-item>
            </div>
          </el-collapse-item>
        </el-collapse>
      </template>
      <template v-if="state.sceneActiveTabs === '特效'">
        <el-collapse accordion v-model="state.effectsActive">
          <!-- <el-collapse-item name="开启后处理" title="开启后处理">h
            <el-form-item label="是否开启">
              <el-switch
                v-model="state.specialEffectsConfig.enable"
                @change="
                  handleChange(
                    { ...state.specialEffectsConfig, model: 'enable', name: '开启后处理' },
                    '',
                    'specialEffectsConfig'
                  )
                "
              ></el-switch>
            </el-form-item>
          </el-collapse-item> -->
          <template v-if="state.specialEffectsConfig.enable">
            <el-collapse-item
              :name="item.name"
              :title="item.name"
              :disabled="
                state.specialEffectsConfig[item.model].hasOwnProperty('enable') &&
                item.name !== '反射'
                  ? !state.specialEffectsConfig[item.model]?.enable
                  : false
              "
              v-for="item in specialEffectsForm"
              :key="item.name"
            >
              <template #title>
                <div class="flex collapse-title-content">
                  <span class="collapse-title">{{ item.name }}</span>
                  <span
                    v-if="item.disabled"
                    :class="`iconfont iconEye fs-12 ${
                      state.specialEffectsConfig[item.model].enable
                        ? 'iconfont-eye_open'
                        : 'iconfont-eye_hide'
                    }`"
                    @click.stop="handleeffectsVisible(item)"
                  ></span>
                </div>
              </template>
              <div class="form-item-list" v-for="subItem in item.config" :key="subItem.name">
                <el-form-item :label="subItem.name">
                  <template v-if="subItem.type === `slider-input`">
                    <ftSliderInput
                      :min="subItem.min"
                      :max="subItem.max"
                      :step="subItem.step"
                      showInput
                      v-model="state.specialEffectsConfig[item.model][subItem.model]"
                      @change="handleChange(item, subItem, 'specialEffectsConfig')"
                    ></ftSliderInput>
                  </template>
                  <template v-if="subItem.type === 'switch'">
                    <el-switch
                      v-model="state.specialEffectsConfig[item.model][subItem.model]"
                      :model-value="Boolean(state.specialEffectsConfig[item.model][subItem.model])"
                      @change="handleChange(item, subItem, 'specialEffectsConfig')"
                    ></el-switch>
                  </template>
                </el-form-item>
              </div>
            </el-collapse-item>
          </template>
        </el-collapse>
      </template>
      <template v-if="state.sceneActiveTabs === '视角'">
        <el-button type="purple" class="cameraView" @click="getCameraView">
          获取相机当前视角
        </el-button>
        <el-form-item label="自动旋转">
          <el-checkbox
            v-model="state.viewsConfig.isAutoRotate"
            @change="handleChange('isAutoRotate', '视角-自动旋转', 'viewsConfig')"
          ></el-checkbox>
        </el-form-item>
        <el-form-item label="缩放">
          <div class="flex flex-center-between">
            <ft-input
              type="number"
              :controls="false"
              v-model="state.viewsConfig.zoom[0]"
              bottomLabel="最小值"
              @change="handleChange('zoom', '视角-缩放最小值', 'viewsConfig')"
            ></ft-input>
            <ft-input
              type="number"
              :controls="false"
              v-model="state.viewsConfig.zoom[1]"
              bottomLabel="最大值"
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
          <div class="inputBox">
            <ft-input
              type="number"
              v-model="state.viewsConfig.maxPitch"
              controlsPosition="right"
              @change="handleChange('maxPitch', '视角-最大俯仰角', 'viewsConfig')"
            ></ft-input>
          </div>
        </el-form-item>
        <el-form-item label="最小坐标">
          <div class="flex flex-center-between">
            <ft-input
              type="number"
              :controls="false"
              v-model="state.viewsConfig.minExtent[0]"
              unit="X"
              @change="handleChange('minExtent', '视角-最小坐标-X', 'viewsConfig')"
            ></ft-input>
            <ft-input
              type="number"
              :controls="false"
              v-model="state.viewsConfig.minExtent[1]"
              unit="Y"
              @change="handleChange('minExtent', '视角-最小坐标-Y', 'viewsConfig')"
            ></ft-input>
          </div>
        </el-form-item>
        <el-form-item label="最大坐标">
          <div class="flex flex-center-between">
            <ft-input
              type="number"
              :controls="false"
              v-model="state.viewsConfig.maxExtend[0]"
              unit="X"
              @change="handleChange('maxExtend', '视角-最大坐标-X', 'viewsConfig')"
            ></ft-input>
            <ft-input
              type="number"
              :controls="false"
              v-model="state.viewsConfig.maxExtend[1]"
              unit="Y"
              @change="handleChange('maxExtend', '视角-最大坐标-Y', 'viewsConfig')"
            ></ft-input>
          </div>
        </el-form-item>
        <el-form-item label="漫游间隔">
          <ft-input
            type="number"
            :controls="false"
            v-model="state.viewsConfig.roamGap"
            unit="s"
            @change="handleChange('roamGap', '漫游间隔', 'viewsConfig')"
          ></ft-input>
        </el-form-item>
        <ft-collapse-item title="默认视角">
          <el-form-item label="偏转角">
            <ft-input
              v-model="state.envConfig.options.bearing"
              type="number"
              :min="-180"
              :max="180"
              @change="handleChange('bearing', '视角-默认视角-偏转角', 'options')"
            ></ft-input>
          </el-form-item>
          <el-form-item label="坐标">
            <div class="flex flex-center-between">
              <ft-input
                type="number"
                :controls="false"
                v-model="state.envConfig.options.center.x"
                bottomLabel="X"
                @change="handleChange('center', '视角-默认视角-坐标X', 'options')"
              ></ft-input>
              <ft-input
                type="number"
                :controls="false"
                v-model="state.envConfig.options.center.y"
                bottomLabel="Y"
                @change="handleChange('center', '视角-默认视角-坐标Y', 'options')"
              ></ft-input>
            </div>
          </el-form-item>
          <el-form-item label="俯仰角">
            <ft-input
              v-model="state.envConfig.options.pitch"
              type="number"
              :min="0"
              :max="90"
              @change="handleChange('pitch', '视角-默认视角-俯仰角', 'options')"
            ></ft-input>
          </el-form-item>
          <el-form-item label="缩放层级">
            <ft-input
              v-model="state.envConfig.options.zoom"
              type="number"
              :min="0"
              :max="22"
              @change="handleChange('zoom', '视角-默认视角-缩放层级', 'options')"
            ></ft-input>
          </el-form-item>
        </ft-collapse-item>
        <ft-collapse-item
          title="视角漫游"
          :isSeriesTabs="true"
          type="dataSeries"
          :playShow="true"
          @handleSeries="handleRomas"
        >
          <ft-series-tabs
            @tabClick="handleLightTabClick"
            @change="state.romasTabs = $event"
            :option="romesTabsName"
            class=""
          ></ft-series-tabs>
          <div class="romes-list" v-for="(item, index) in romesTabsName" :key="index">
            <template v-if="state.romasTabs === item">
              <el-form-item label="偏转角">
                <ft-input
                  v-model="state.viewsConfig.roams[index].bearing"
                  type="number"
                  :min="-180"
                  :max="180"
                  @change="handleChange('roams', '视角-视角漫游-偏转角', 'viewsConfig')"
                ></ft-input>
              </el-form-item>
              <el-form-item label="坐标">
                <div class="flex flex-center-between">
                  <ft-input
                    type="number"
                    :controls="false"
                    v-model="state.viewsConfig.roams[index].center[0]"
                    bottomLabel="X"
                    @change="handleChange('roams', '视角-视角漫游-坐标X', 'viewsConfig')"
                  ></ft-input>
                  <ft-input
                    type="number"
                    :controls="false"
                    v-model="state.viewsConfig.roams[index].center[1]"
                    bottomLabel="Y"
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
              <el-form-item label="缩放层级">
                <ft-input
                  v-model="state.viewsConfig.roams[index].zoom"
                  type="number"
                  :min="0"
                  :max="22"
                  @change="handleChange('roams', '视角-视角漫游-缩放层级', 'viewsConfig')"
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
import { reactive, defineProps, watch, computed, ref } from 'vue';
import EnvManager from '@/funcity/core/EnvManager';
// import { sceneConfig, specialEffectsConfig, viewsConfig } from '@/views/build/config/envConfig';
import { sceneForm, specialEffectsForm } from '@/views/build/config/formConfig';
import { getAllCityLayersEdit } from '@/api/build';
import { cloneDeep } from 'lodash';
import { useStore } from 'vuex';

const state = reactive({
  sceneActiveTabs: '场景',
  sceneActive: '有向光',
  romasTabs: '视角1',
  effectsActive: '开启后处理',
  sceneTabs: [
    { id: 1, label: '场景' },
    { id: 2, label: '特效' },
    { id: 3, label: '视角' }
  ],
  active: '',
  envConfig: {},
  sceneConfig: null,
  specialEffectsConfig: null,
  viewsConfig: null
});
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
const romesTabsName = computed(() => {
  return state.viewsConfig.roams.map((item, index) => `视角${index + 1}`);
});
// 接口更新
const handleUpdate = (name) => {
  const params = {
    name: 'options',
    type: 'maptalksMap',
    moduleId: moduleId.value,
    config: JSON.stringify(state.envConfig.options),
    historyName: name
  };
  return getAllCityLayersEdit(params);
};
// eslint-disable-next-line sonarjs/cognitive-complexity
const handleChange = (item, subItem, name) => {
  const historyName = subItem?.name
    ? `修改${state.sceneActiveTabs}-${item.name}-${subItem?.name}`
    : `修改${state.sceneActiveTabs}-${item?.name}`;

  const envData = ref(props.envData);
  // 请求接口保存数据
  handleUpdate(name === 'viewsConfig' || name === 'options' ? `修改-${subItem}` : historyName).then(
    (res) => {
      if (res.data.code !== 200) return;

      // 视角单独处理
      if (name === 'viewsConfig') {
        const { viewControl } = window.funcity;
        if (viewControl) {
          try {
            viewControl[item] = state[name][item];
          } catch (error) {
            console.log('error', error);
          }
        }
      } else if (name !== 'options') {
        const itemName = item?.model;
        const subItemName = subItem?.model;
        const model = subItem ? state[name][item.model][subItem.model] : state[name][item.model];
        if (state.sceneActiveTabs === '场景') {
          envData.value[itemName][subItemName] = model;
        }
        if (state.sceneActiveTabs === '特效') {
          const { postEffect } = window.funcity;
          postEffect[item.model] = JSON.parse(JSON.stringify(state[name][item.model]));
          console.log(state[name][item.model]);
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
const handleVisible = (item) => {
  state.sceneConfig[item.model].enable = !state.sceneConfig[item.model].enable;
  if (state.sceneActive && state.sceneActive === item.name) state.sceneActive = '';
  else if (state.sceneConfig[item.model].enable) state.sceneActive = item.name;
};
const handleeffectsVisible = (item) => {
  const visiable = state.specialEffectsConfig[item.model].enable;
  state.specialEffectsConfig[item.model].enable = !visiable;
  if (state.effectsActive && state.effectsActive === item.name) state.effectsActive = '';
  else if (!visiable) state.effectsActive = item.name;
  handleChange(item, { model: item.subModel }, 'specialEffectsConfig');
};
// 获取相机当前视角
const getCameraView = () => {
  const { funcity } = window;
  if (funcity) {
    const cache = funcity.map.getView();
    // 视角漫游数新增
    state.viewsConfig.roams.push(cache);
    funcity.viewControl.roams = cloneDeep(state.viewsConfig.roams);
    handleUpdate();
    console.log('roams >>> ', state.viewsConfig.roams);
  }
};
// 视角漫游操作
const handleRomas = (params) => {
  switch (params) {
    case 'play':
      {
        const { funcity } = window;
        if (funcity)
          funcity.viewControl.roamPlay(() => {
            console.log('播放完成');
          });
      }
      break;
    case 'add':
      getCameraView();
      break;
    case 'delete':
      romesTabsName.value.pop();
      state.viewsConfig.roams.pop();
      if (window.funcity) window.funcity.viewControl.roams = cloneDeep(state.viewsConfig.roams);
      handleUpdate();
      break;
    default:
      break;
  }
};
watch(
  () => props.data,
  (env) => {
    if (Object.keys(env).length > 0) {
      state.envConfig = env;
      // state.envConfig = cloneDeep(env);
      const { dirctionLight, shadow, ambient, skybox, specialEffects, viewpoint } =
        state.envConfig.options;
      state.sceneConfig = { dirctionLight, shadow, ambient, skybox };
      state.specialEffectsConfig = specialEffects;
      state.viewsConfig = viewpoint;
    }
  },
  { deep: true, immediate: true }
);
</script>

<style lang="scss" scoped>
@import './scss/index.scss';
:deep(.cameraView) {
  border-radius: 5px !important;
  padding: 0 20px;
  height: 25px;
  line-height: 25px;
  font-size: 14px;
  margin-left: 160px;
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
    height: calc(100% - 40px) !important;
    overflow: auto;
  }
}
</style>
