<!--
 * @Author: Su
 * @Date: 2023-11-13 11:42:38
 * @LastEditTime: 2023-11-23 10:07:29
 * @LastEditors: su
 * @Description: 
 * @FilePath: \funcity-ide\src\components\ft-element\slider-input.vue
-->
<template>
  <el-slider
    :show-tooltip="false"
    v-model="modelData"
    :step="step"
    :min="min"
    :max="max"
    @change="hadnleChange"
  />

  <el-input-number
    v-if="showInput"
    v-model="modelData"
    :step="step"
    :min="min"
    :max="max"
    controls-position="right"
  ></el-input-number>
</template>

<script setup>
import { defineProps, defineEmits, ref, watch } from 'vue';

const props = defineProps({
  modelValue: {
    type: Number
  },
  min: {
    type: Number,
    default: 0
  },
  max: {
    type: Number,
    default: 1
  },
  step: {
    type: Number,
    default: 0.1
  },
  showInput: {
    type: Boolean,
    default: false
  }
});
const emits = defineEmits(['update:modelValue']);

const modelData = ref(props.modelValue);
watch(
  () => props.modelValue,
  (n) => {
    modelData.value = n;
  }
);
const hadnleChange = (parmas) => {
  emits('update:modelValue', parmas);
};
</script>

<style></style>
