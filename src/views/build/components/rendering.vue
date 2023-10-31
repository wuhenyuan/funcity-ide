<!--
 * @Author: Su
 * @Date: 2023-10-19 11:49:02
 * @LastEditTime: 2023-10-25 15:52:19
 * @LastEditors: sudongpeng denny@frontop.cn
 * @Description:
 * @FilePath: \funcity-ide\src\views\build\components\rendering.vue
-->
<template>
  <el-collapse accordion v-model="state.active">
    <el-collapse-item name="渲染设置" title="渲染设置">
      <el-form-item label="渲染模式">
        <el-select
          v-model="state.renderSetting.type"
          @change="handleChange('renderSetting', 'type', state.renderSetting.type)"
        >
          <el-option
            v-for="item in renderType"
            :key="item.id"
            :label="item.label"
            :value="item.value"
            :disabled="item.disabled"
          ></el-option>
        </el-select>
      </el-form-item>
      <!-- 地面不显示 -->
      <el-form-item
        label="添加侧面"
        v-if="state.renderSetting.type === 'lit' && state.name !== '地面'"
      >
        <el-switch
          v-model="state.renderSetting.isAddSurface"
          @change="handleChange('renderSetting', 'isAddSurface', state.renderSetting.isAddSurface)"
        ></el-switch>
      </el-form-item>
    </el-collapse-item>
    <el-tabs
      id="texture"
      type="card"
      v-model="state.texture"
      v-if="state.renderSetting.isAddSurface"
      @tab-click="handleSurface"
    >
      <el-tab-pane label="顶面材质" name="顶面材质"></el-tab-pane>
      <el-tab-pane label="侧面材质" name="侧面材质"></el-tab-pane>
    </el-tabs>
    <!-- <el-collapse-item name="预览" title="预览"> </el-collapse-item> -->
    <el-collapse-item
      v-for="item in formInfo"
      :key="item.name"
      :name="item.name"
      :title="item.name"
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
        <el-form-item :label="subItem.name" v-if="formItemVisivle(item, subItem)">
          <template v-if="subItem.type === `slider-input`">
            <el-slider
              :show-tooltip="false"
              v-model="state[item.model][subItem.model]"
              :step="subItem.step"
              :min="subItem.min"
              :max="subItem.max"
              @change="handleChange(item.name, subItem.model, state[item.model][subItem.model])"
            />
            <el-input-number
              v-model="state[item.model][subItem.model]"
              :step="subItem.step"
              :min="subItem.min"
              :max="subItem.max"
              controls-position="right"
              @change="handleChange(item.name, subItem.model, state[item.model][subItem.model])"
            ></el-input-number>
          </template>
          <div v-if="subItem.type === 'color'" class="flex flex-100 flex-align-between">
            <el-color-picker
              v-if="subItem.type === 'color'"
              v-model="state[item.model][subItem.model]"
              :color-format="subItem.format"
              @change="handleChange(item.name, subItem.model, state[item.model][subItem.model])"
            />
            <el-input v-model="state[item.model][subItem.model]" disabled placeholder=""></el-input>
          </div>
          <el-select
            v-model="state[item.model][subItem.model]"
            v-if="subItem.type === 'select'"
            @change="handleChange(item.name, subItem.model, state[item.model][subItem.model])"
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
            @change="handleChange(item.name, subItem.model, state[item.model][subItem.model])"
          ></el-switch>
          <template v-if="subItem.type === 'input-number'">
            <el-input-number
              class="ft-input-number"
              v-model="state[item.model][subItem.model]"
              :step="subItem.step"
              :min="subItem.min"
              :max="subItem.max"
              controls-position="right"
              @change="handleChange(item.name, subItem.model, state[item.model][subItem.model])"
            ></el-input-number>
          </template>
        </el-form-item>
      </div>
    </el-collapse-item>
  </el-collapse>
</template>

<script setup>
import { reactive, watch, defineProps } from 'vue';
import { renderType, altitudeProperty, animation } from '@/option/layerConfig';
// import use3dRender from '@/hooks/use3dRender';

const props = defineProps({
  name: {
    type: String,
    default: ''
  }
});
const state = reactive({
  dataType: 'Polygon',
  active: '',
  name: null,
  texture: '顶面材质',
  // 渲染设置
  renderSetting: {
    type: 'lit', // lit三维模式、line二维模式、water水体模式
    isAddSurface: false
  },
  // 数据高度
  dataConfig: {
    altitudeProperty: 'height', // 顶高属性
    minHeightProperty: 'min_height', // 底高属性
    altitudeScale: 1, // 高度比例
    defaultAltitude: 10, // 默认高度
    topThickness: 0 // 顶高厚度
    // 顶面材质"top": true,
    // 侧面材质"side": true
  },
  // 动画
  sceneConfig: {
    animation: null, // 缓动类型
    animationDuration: 800 // 持续时间
  },
  // 后处理
  postProcess: {
    bloom: false, // 泛光
    ssr: false // 反射
  },
  // 基础色
  baseColor: {
    baseColorFactor: [1, 1, 1, 1], // 填充
    lineWidth: 2, // 宽度
    baseColorTexture: null, // 纹理
    polygonOpacity: 1, // 透明度
    baseColorIntensity: 1, // 颜色强度
    contrast: 1, // 对比度
    hsv_h: 0, // 色相
    hsv_s: 0, // 饱和度
    hsv_v: 0, // 明度
    outputSRGB: 1 // sRGB颜色 0/1
  },
  // 纹理缩放与偏移
  uvSetting: {
    noiseTexture: null, // 随机分布
    uvScale: [1, 1], // 缩放
    uvOffset: [0, 0], // 偏移
    uvRotation: 0, // 旋转
    uvOffsetAnim: [0, 0] // 动画
  },
  // 金属粗糙度
  metalRoughTexture: {
    metallicRoughnessTexture: null, // 纹理
    roughnessFactor: 1, // 粗糙度
    metallicFactor: 1 // 金属度
  },
  // 清漆
  clearCoat: {
    clearCoatThickness: 5, // 厚度
    clearCoatFactor: 0, // 强度
    clearCoatIor: 1.4, // 折射强度
    clearCoatRoughnessFactor: 0.04 // 粗糙度
  },
  // 法线纹理
  normalTexture: {
    normalTexture: null, // 纹理
    normalMapFactor: 1, // 强度
    normalMapFlipY: 0 // 翻转
  },
  // 高度纹理
  heightTexture: {
    bumpTexture: null, // 纹理
    bumpScale: 0.02 // 强度
  },
  // 环境光遮蔽纹理
  envTexture: {
    occlusionTexture: null
  },
  // 自发光纹理
  emissiveTexture: {
    emissiveTexture: null, // 纹理
    emissiveFactor: [0, 0, 0], // 颜色
    emitColorFactor: 1, // 强度
    emitMultiplicative: 0 // 0颜色变量 1颜色变暗// 混合模式
  }
});
const formInfo = reactive([
  {
    name: '数据高度',
    disabled: false,
    model: 'dataConfig',
    config: [
      { name: '顶高属性', type: 'select', model: 'altitudeProperty', data: altitudeProperty },
      { name: '底高属性', type: 'select', model: 'minHeightProperty', data: altitudeProperty },
      { name: '高度比例', type: `slider-input`, model: 'altitudeScale', min: 0, max: 10, step: 1 },
      {
        name: '默认高度',
        type: `slider-input`,
        model: 'defaultAltitude',
        min: 0,
        max: 50,
        step: 1
      },
      { name: '顶高厚度', type: `slider-input`, model: 'topThickness', min: 0, max: 50, step: 1 }
    ]
  },
  {
    name: '动画',
    disabled: false,
    model: 'sceneConfig',
    config: [
      { name: '缓动类型', type: 'select', model: 'animation', data: animation },
      {
        name: '持续时间',
        type: `slider-input`,
        model: 'animationDuration',
        min: 0,
        max: 3000,
        step: 1
      }
    ]
  },
  {
    name: '后处理开关',
    disabled: false,
    model: 'postProcess',
    config: [
      {
        name: '泛光',
        type: `switch`,
        model: 'bloom'
      },
      {
        name: '反射',
        type: `switch`,
        model: 'ssr'
      }
    ]
  },
  {
    name: '基础色',
    disabled: false,
    model: 'baseColor',
    config: [
      {
        name: '填充',
        type: 'color',
        model: `baseColorFactor`,
        format: 'rgba'
      },
      {
        name: '宽度',
        type: 'input-number',
        model: `lineWidth`,
        format: 'rgba'
      },
      //   {
      //     name: '纹理'
      //   },
      {
        name: '透明度',
        type: `slider-input`,
        model: 'polygonOpacity',
        min: 0,
        max: 1,
        step: 0.01
      },
      {
        name: '颜色强度',
        type: `slider-input`,
        model: 'baseColorIntensity',
        min: 0,
        max: 5,
        step: 0.001
      },
      {
        name: '对比度',
        type: `slider-input`,
        model: 'contrast',
        min: 0,
        max: 5,
        step: 0.001
      },
      {
        name: '色相',
        type: `slider-input`,
        model: 'hsv_h',
        min: -1,
        max: 1,
        step: 0.001
      },
      {
        name: '饱和度',
        type: `slider-input`,
        model: 'hsv_s',
        min: -1,
        max: 1,
        step: 0.001
      },
      {
        name: '明度',
        type: `slider-input`,
        model: 'hsv_v',
        min: -1,
        max: 1,
        step: 0.001
      },
      {
        name: 'sRGB颜色',
        type: `switch`,
        model: 'outputSRGB'
      }
    ]
  }
  // {
  //   name: '纹理缩放与偏移',
  //   disabled: false,
  //   model: 'uvSetting',
  //   config: []
  // },
  // {
  //   name: '金属粗糙度',
  //   disabled: false,
  //   model: 'metalRoughTexture',
  //   config: []
  // },
  // {
  //   name: '清漆',
  //   disabled: false,
  //   model: 'clearCoat',
  //   config: []
  // },
  // {
  //   name: '法线纹理',
  //   disabled: false,
  //   model: 'normalTexture',
  //   config: []
  // },
  // {
  //   name: '高度纹理',
  //   disabled: false,
  //   model: 'heightTexture',
  //   config: []
  // },
  // {
  //   name: '环境光遮蔽纹理',
  //   disabled: false,
  //   model: 'envTexture',
  //   config: []
  // },
  // {
  //   name: '自发光纹理',
  //   disabled: false,
  //   model: 'emissiveTexture',
  //   config: []
  // }
]);

const formItemVisivle = (item, subItem) => {
  let visible = true;
  if (subItem.name === '宽度') {
    visible = state.dataType !== 'Polygon';
  } else if (subItem?.concat) {
    visible = state[item.model][subItem.concat];
  }
  return visible;
};
watch(
  () => props.name,
  (n) => {
    state.name = n;
    console.log(props.name);
  },
  { immediate: true }
);
// const { handleChange, handleSurface } = use3dRender(state, props);
</script>

<style lang="scss" scoped>
@import './scss/index.scss';
#texture {
  height: 40px !important;
}
.ft-input-number {
  width: 100% !important;
}
</style>
