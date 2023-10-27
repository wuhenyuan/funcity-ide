<template>
  <el-collapse accordion v-model="state.active">
    <el-collapse-item
      v-for="item in formInfo"
      :key="item.name"
      :name="item.name"
      :title="item.name"
      :disabled="state[item.model].hasOwnProperty('enable') ? !state[item.model]?.enable : false"
    >
      <template #title v-if="item.disabled">
        <div class="flex collapse-title-content">
          <span class="collapse-title">{{ item.name }}</span>
          <span
            :class="`iconfont fs-12 ${
              state[item.model].enable ? 'iconfont-eye_open' : 'iconfont-eye_hide'
            }`"
            @click.stop="handleVisible(item.model, item.name)"
          ></span>
        </div>
      </template>
      <div class="form-item-list" v-for="subItem in item.config" :key="subItem.name">
        <el-form-item
          :label="subItem.name"
          v-if="subItem.hasOwnProperty('concat') ? state[item.model][subItem.concat] : true"
        >
          <template v-if="subItem.type === `slider-input`">
            <el-slider
              :show-tooltip="false"
              v-model="state[item.model][subItem.model]"
              :step="subItem.step"
              :min="subItem.min"
              :max="subItem.max"
              @change="handleChange(item.model, subItem.model, state[item.model][subItem.model])"
            />
            <el-input-number
              v-model="state[item.model][subItem.model]"
              :step="subItem.step"
              :min="subItem.min"
              :max="subItem.max"
              controls-position="right"
              @change="handleChange(item.model, subItem.model, state[item.model][subItem.model])"
            ></el-input-number>
          </template>
          <div v-if="subItem.type === 'color'" class="flex flex-100 flex-align-between">
            <!-- <el-config-provider :locale="zhCn"> -->
            <el-color-picker
              v-if="subItem.type === 'color'"
              v-model="state[item.model][subItem.model]"
              :color-format="subItem.format"
              @change="handleChange(item.model, subItem.model, state[item.model][subItem.model])"
            />
            <!-- </el-config-provider> -->

            <el-input v-model="state[item.model][subItem.model]" disabled placeholder=""></el-input>
          </div>

          <el-select
            v-model="state[item.model][subItem.model]"
            v-if="subItem.type === 'select'"
            @change="handleChange(item.model, subItem.model, state[item.model][subItem.model])"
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
            v-model="state[item.model][subItem.model]"
            :model-value="Boolean(state[item.model][subItem.model])"
            @change="handleChange(item.model, subItem.model, state[item.model][subItem.model])"
          ></el-switch>
          <template v-if="subItem.type === 'img'">
            <img
              v-if="subItem.type === 'img'"
              class="form-img"
              :src="state[item.model][subItem.model]"
              alt=""
            />
          </template>
        </el-form-item>
      </div>
    </el-collapse-item>
  </el-collapse>
</template>

<script setup>
import { reactive, defineProps, onMounted, computed, nextTick } from 'vue';
import { quality, qualityAll } from '@/option/layerConfig';
import EnvManager from '@/funcity/core/EnvManager';
// import { ElConfigProvider } from 'element-plus';
// import zhCn from 'element-plus/lib/locale/lang/zh-cn';

const state = reactive({
  active: '',
  // 有向光
  dirctionLight: {
    dirctionX: 1,
    dirctionY: 0,
    dirctionZ: -1,
    color: 'rgb(255,255,255)'
  },
  // 阴影
  shadow: {
    enable: true,
    quality: '高',
    color: 'rgb(255,255,255)',
    opacity: 1,
    blurOffset: 1
  },
  // 环境光
  ambient: {
    HDR: '',
    hue: 1, // 色相-1 1 step：0.001
    saturability: 0, // 饱和度 -1 1 step：0.001
    brightness: 0, // 明度 v
    exposure: 0, // 曝光
    orientation: 0, // 方向
    quality: '普通'
  },
  // 天空盒
  skybox: {
    enable: true,
    mode: 1,
    level: 0,
    brightness: 0
  }
});

const formInfo = [
  {
    name: '有向光',
    disabled: false,
    model: 'dirctionLight',
    config: [
      {
        type: `slider-input`,
        name: '方向 X',
        model: 'dirctionX',
        min: -1,
        max: 1,
        step: 0.01
      },
      {
        type: `slider-input`,
        name: 'Y',
        model: 'dirctionY',
        min: -1,
        max: 1,
        step: 0.01
      },
      {
        type: `slider-input`,
        name: 'Z',
        model: 'dirctionZ',
        min: -1,
        max: 1,
        step: 0.01
      },
      {
        type: 'color',
        name: '颜色',
        model: 'color',
        format: 'rgb'
      }
    ]
  },
  {
    name: '阴影',
    disabled: true,
    model: 'shadow',
    config: [
      { type: 'select', name: '质量', model: 'quality', data: quality },
      { type: 'color', name: '颜色', model: 'color', format: 'rgb' },
      { type: `slider-input`, name: '透明度', model: 'opacity', min: 0, max: 1, step: 0.01 },
      { type: `slider-input`, name: '模糊偏移', model: 'blurOffset', min: 1, max: 3, step: 1 }
    ]
  },
  {
    name: '环境光',
    disabled: false,
    model: 'ambient',
    config: [
      {
        type: 'img',
        name: 'HDR',
        model: 'HDR'
      },
      { type: `slider-input`, name: '色相', model: 'hue', min: -1, max: 1, step: 0.01 },
      { type: `slider-input`, name: '饱和度', model: 'saturability', min: -1, max: 1, step: 0.01 },
      { type: `slider-input`, name: '明度', model: 'brightness', min: -1, max: 1, step: 0.01 },
      { type: `slider-input`, name: '曝光', model: 'exposure', min: 0, max: 5, step: 0.001 },
      { type: `slider-input`, name: '方向', model: 'orientation', min: 0, max: 360, step: 0.01 },
      { type: 'select', name: '质量', model: 'quality', data: qualityAll }
    ]
  },
  {
    name: '天空盒',
    disabled: true,
    model: 'skybox',
    config: [
      { type: 'switch', name: '实景模式', model: 'mode' },
      {
        type: `slider-input`,
        name: '模糊级别',
        model: 'level',
        concat: 'mode',
        min: 0,
        max: 3,
        step: 1
      },
      { type: `slider-input`, name: '明度', model: 'brightness', min: -1, max: 1, step: 0.001 }
    ]
  }
];

const props = defineProps({
  envData: {
    type: EnvManager,
    default: undefined,
    required: true
  }
});

const handleVisible = (params, name) => {
  state[params].enable = !state[params].enable;
  if (state.active && state.active === name) state.active = '';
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

const env = computed(() => props.envData);

onMounted(() => {
  nextTick(() => {
    if (env.value) {
      // eslint-disable-next-line no-return-assign
      Object.keys(env.value).forEach((key) => (state[key] = env.value[key]));
    }
  });
});
</script>

<style lang="scss" scoped>
@import './scss/index.scss';
.form-img {
  width: 100px;
  height: 100px;
}
</style>
