<!--
 * @Author: Su
 * @Date: 2023-11-13 15:20:53
 * @LastEditTime: 2024-05-14 17:29:54
 * @LastEditors: su
 * @Description: 
 * @FilePath: \funcity-ide\src\components\ft-element\input.vue
-->
<template>
  <div class="ft-input inputBox" :style="`${bottomLabel ? 'height: 48px' : ''}`">
    <el-input
      v-if="type === 'textarea'"
      v-model="modelData"
      :type="type"
      :size="size"
      :clearable="isClearable"
      :placeholder="placeholder"
      @change="handleChange"
      @blur="handleBlur"
      :disabled="disabled"
      :autofocus="autofocus"
      :readonly="readonly"
    >
    </el-input>
    <template v-else-if="type == 'number'">
      <el-input-number
        v-model="modelData"
        @change="handleChange"
        @click.stop="handleClick"
        @focus="handleFocus"
        @blur="handleBlur"
        :precision="precision"
        :placeholder="placeholder"
        :size="size"
        :min="min"
        :max="max"
        :step="step"
        :clearable="isClearable"
        :readonly="readonly"
        :controls-position="controlsPosition"
        :controls="controls"
        :label="placeholder"
        :disabled="disabled"
        :autofocus="autofocus"
      ></el-input-number>
      <div class="unit" style="right: 8%">
        {{ unit }}
      </div>
      <div class="bottomLabel" v-if="bottomLabel">
        {{ bottomLabel }}
      </div>
    </template>
    <el-input
      ref="inputRef"
      v-else
      v-model="modelData"
      :type="type"
      :size="size"
      :clearable="isClearable"
      :placeholder="placeholder"
      @change="handleChange"
      @blur="handleBlur"
      :disabled="disabled"
      :prefixIcon="prefixIcon"
      :suffixIcon="suffixIcon"
      :autofocus="autofocus"
      :readonly="readonly"
      :show-password="type === 'password'"
    >
      <!-- 输入框头部内容 -->
      <template #prefix v-if="prefix">
        <div v-html="prefix"></div>
      </template>
      <!-- 输入框尾部内容 -->
      <template #suffix v-if="suffix"> {{ suffix }} </template>
      <!-- 输入框前置内容 -->
      <template #prepend v-if="prepend">{{ prepend }}</template>
      <!-- 输入框后置内容 -->
      <template #append v-if="append">{{ append }}</template>
    </el-input>
  </div>
</template>

<script setup>
import { computed, defineProps, defineEmits, watch, ref } from 'vue';

const props = defineProps({
  modelValue: { type: [String, Number] },
  type: {
    type: String,
    default: 'text'
  },
  size: {
    type: [Number, String],
    default: 100
  },
  clearable: {
    type: Boolean,
    default: false
  },
  autofocus: {
    type: Boolean,
    default: false
  },
  placeholder: {
    type: String,
    default: ''
  },
  precision: { type: Number },
  min: { type: Number },
  max: { type: Number },
  step: { type: Number, default: 1 },
  readonly: { type: Boolean, default: false },
  controlsPosition: {
    type: String,
    default: 'right'
  },
  controls: {
    type: Boolean,
    default: true
  },
  disabled: {
    type: Boolean,
    default: false
  },
  unit: {
    type: String,
    default: ''
  },
  bottomLabel: {
    type: String,
    default: ''
  },
  prefix: { type: [Number, String] },
  suffix: { type: [Number, String] },
  prepend: { type: [Number, String] },
  append: { type: [Number, String] },
  prefixIcon: { type: [String] },
  suffixIcon: { type: [String] }
});
const inputRef = ref(null);
const isClearable = computed(() => props.clearable);
const controls = computed(() => props.controls);

const emits = defineEmits(['change', 'blur', 'update:modelValue']);
const modelData = ref(props.modelValue);
watch(
  () => props.modelValue,
  (n) => {
    modelData.value = n;
  }
);
const handleClick = () => {};
const handleFocus = () => {};
const handleBlur = () => {
  emits('blur', modelData.value);
};
const handleChange = (params) => {
  emits('change', emits('update:modelValue', params));
};
</script>

<style lang="scss" scoped>
:deep(.el-input) {
  .el-input__wrapper {
    background-color: #1b1e25 !important;
  }
}
.el-input-number--mini,
.el-input-number {
  width: 100% !important;
}
.inputBox {
  width: 100%;
  position: relative;
  .unit {
    position: absolute;
    top: 0%;
    right: 8%;
    height: 12px;
    font-family: Source Han Sans CN-Normal, Source Han Sans CN;
    font-size: 12px;
    font-weight: 400;
    color: #525355;
    background-clip: text;
    -webkit-background-clip: text;
  }
  .bottomLabel {
    position: absolute;
    top: 52%;
    width: 100%;
    text-align: center;
    font-family: Source Han Sans CN-Normal, Source Han Sans CN;
    font-size: 12px;
    font-weight: 400;
    color: #b4b7c1;
    background-clip: text;
    -webkit-background-clip: text;
  }
}
</style>
