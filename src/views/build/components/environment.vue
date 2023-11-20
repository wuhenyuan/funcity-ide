<!--
 * @Author: Su
 * @Date: 2023-10-31 14:20:50
 * @LastEditTime: 2023-11-20 15:36:40
 * @LastEditors: su
 * @Description: 场景设置
 * @FilePath: \funcity-ide\src\views\build\components\environment.vue
-->
<template>
  <el-tabs v-model="state.sceneActiveTabs" @tab-click="handleClick">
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
                    @update:modelValue="
                      handleChange(
                        item.model,
                        subItem.model,
                        state.sceneConfig[item.model][subItem.model]
                      )
                    "
                  ></ftSliderInput>
                </template>
                <ft-color-picker
                  v-if="subItem.type === 'color'"
                  v-model="state.sceneConfig[item.model][subItem.model]"
                  :format="subItem.format"
                  showInput
                  @update:modelValue="
                    handleChange(
                      item.model,
                      subItem.model,
                      state.sceneConfig[item.model][subItem.model]
                    )
                  "
                />
                <el-select
                  v-model="state.sceneConfig[item.model][subItem.model]"
                  v-if="subItem.type === 'select'"
                  @change="
                    handleChange(
                      item.model,
                      subItem.model,
                      state.sceneConfig[item.model][subItem.model]
                    )
                  "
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
                  @change="
                    handleChange(
                      item.model,
                      subItem.model,
                      state.sceneConfig[item.model][subItem.model]
                    )
                  "
                ></el-switch>
                <template v-if="subItem.type === 'img'">
                  <div class="upload-box">
                    <img
                      v-if="subItem.type === 'img' && state.sceneConfig[item.model][subItem.model]"
                      class="form-img"
                      :src="state.sceneConfig[item.model][subItem.model]"
                      alt=""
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
          <el-collapse-item name="开启后处理" title="开启后处理">
            <el-form-item label="是否开启">
              <el-switch v-model="state.specialEffectsConfig.enable"></el-switch>
            </el-form-item>
          </el-collapse-item>
          <template v-if="state.specialEffectsConfig.enable">
            <el-collapse-item
              :name="item.name"
              :title="item.name"
              :disabled="
                state.specialEffectsConfig[item.model].hasOwnProperty('enable')
                  ? !state.specialEffectsConfig[item.model]?.enable
                  : false
              "
              v-for="item in specialEffectsForm"
              :key="item.name"
            >
              <template #title v-if="item.disabled">
                <div class="flex collapse-title-content">
                  <span class="collapse-title">{{ item.name }}</span>
                  <span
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
                      :model="state.specialEffectsConfig[item.model][subItem.model]"
                    ></ftSliderInput>
                  </template>
                  <el-switch
                    v-if="subItem.type === 'switch'"
                    v-model="state.specialEffectsConfig[item.model][subItem.model]"
                    :model-value="Boolean(state.specialEffectsConfig[item.model][subItem.model])"
                  ></el-switch>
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
          <el-checkbox v-model="state.viewsConfig.isAutoRotate"></el-checkbox>
        </el-form-item>
        <el-form-item label="缩放">
          <div class="flex flex-center-between">
            <div class="inputBox">
              <el-input v-model="state.viewsConfig.zoom[0]" placeholder=""></el-input>
              <div class="label-name fs-12">最小值</div>
            </div>
            <div class="inputBox">
              <el-input v-model="state.viewsConfig.zoom[1]" placeholder=""></el-input>
              <div class="label-name fs-12">最大值</div>
            </div>
          </div>
        </el-form-item>
        <el-form-item label="旋转角限制">
          <el-checkbox v-model="state.viewsConfig.isRotate"></el-checkbox>
        </el-form-item>
        <el-form-item label="最大俯仰角">
          <el-input-number
            v-model="state.viewsConfig.maxPitch"
            controls-position="right"
          ></el-input-number>
        </el-form-item>
        <el-form-item label="最小坐标">
          <div class="flex flex-center-between">
            <el-input class="inputBox" size="small" v-model="state.viewsConfig.minExtent[0]">
              <template #suffix> X </template>
            </el-input>
            <el-input class="inputBox" size="small" v-model="state.viewsConfig.minExtent[1]">
              <template #suffix> Y </template>
            </el-input>
          </div>
        </el-form-item>
        <el-form-item label="最大坐标">
          <div class="flex flex-center-between">
            <el-input class="inputBox" size="small" v-model="state.viewsConfig.maxExtend[0]">
              <template #suffix> X </template>
            </el-input>
            <el-input class="inputBox" size="small" v-model="state.viewsConfig.maxExtend[1]">
              <template #suffix> Y </template>
            </el-input>
          </div>
        </el-form-item>
        <el-form-item label="漫游间隔">
          <el-input v-model="state.viewsConfig.roamGap" placeholder=""></el-input>
        </el-form-item>
        <el-collapse-item title="漫游视角"></el-collapse-item>
      </template>
    </el-tab-pane>
  </el-tabs>
</template>

<script setup>
import { reactive, defineProps, watch } from 'vue';
import EnvManager from '@/funcity/core/EnvManager';
import { sceneConfig, specialEffectsConfig, viewsConfig } from '@/views/build/config/envConfig';
import { sceneForm, specialEffectsForm } from '@/views/build/config/formConfig';

const state = reactive({
  sceneActiveTabs: '场景',
  sceneActive: '有向光',
  effectsActive: '开启后处理',
  sceneTabs: [
    { id: 1, label: '场景' },
    { id: 2, label: '特效' },
    { id: 3, label: '视角' }
  ],
  active: '',
  sceneConfig: { ...sceneConfig },
  specialEffectsConfig: { ...specialEffectsConfig },
  viewsConfig: { ...viewsConfig }
});

const props = defineProps({
  envData: {
    type: EnvManager,
    default: undefined,
    required: true
  },
  data: {
    type: [Array, Object],
    default: () => {}
  }
});

const handleVisible = (item) => {
  state.sceneConfig[item.model].enable = !state.sceneConfig[item.model].enable;
  if (state.sceneActive && state.sceneActive === item.name) state.sceneActive = '';
  else if (state.sceneConfig[item.model].enable) state.sceneActive = item.name;
};
const handleChange = (name, item, model) => {
  console.log(
    '%c [ name,item, model ]-208',
    'font-size:13px; background:#442639; color:#886a7d;',
    name,
    item,
    model
  );
};
const handleeffectsVisible = (item) => {
  const visiable = state.specialEffectsConfig[item.model].enable;
  state.specialEffectsConfig[item.model].enable = !visiable;
  if (state.effectsActive && state.effectsActive === item.name) state.effectsActive = '';
  else if (!visiable) state.effectsActive = item.name;
};
// 获取相机当前视角
const getCameraView = () => {};
watch(
  () => props.envData,
  (env) => {
    if (env) {
      // eslint-disable-next-line no-return-assign
      Object.keys(env).forEach((key) => (state[key] = env[key]));
    }
  },
  { immediate: true }
);
// watch(
//   () => props.data,
//   (env) => {
//     console.log('%c [ env ]-205', 'font-size:13px; background:#f544f5; color:#ff88ff;', env);
//     if (env) {
//       // eslint-disable-next-line no-return-assign
//       Object.keys(env).forEach((key) => (state[key] = env[key]));
//     }
//   },
//   { immediate: true }
// );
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
</style>
