<!--
 * @Author: Su
 * @Date: 2023-11-13 11:42:38
 * @LastEditTime: 2023-11-16 16:24:10
 * @LastEditors: su
 * @Description: 
 * @FilePath: \funcity-ide\src\components\ft-element\slider-input.vue
-->
<template>
  <el-slider :show-tooltip="false" v-model="data" :step="step" :min="min" :max="max" />

  <el-input-number
    v-if="showInput"
    v-model="data"
    :step="step"
    :min="min"
    :max="max"
    controls-position="right"
  ></el-input-number>
</template>

<script setup>
import { defineProps, defineEmits, computed } from 'vue';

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
const data = computed({
  get() {
    return props.modelValue;
  },
  set(value) {
    emits('update:modelValue', value);
  }
});
</script>

<style></style>
