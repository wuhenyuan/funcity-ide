<!--
 * @Author: Su
 * @Date: 2023-11-13 11:42:38
 * @LastEditTime: 2023-11-28 11:59:45
 * @LastEditors: su
 * @Description: 
 * @FilePath: \funcity-ide\src\components\ft-element\slider-input.vue
-->
<template>
  <div class="flex ft-slider flex-justify-between flex-100">
    <el-slider
      :show-tooltip="false"
      v-model="modelData"
      :step="step"
      :min="min"
      :max="max"
      :range="range"
      :show-stop="showStop"
      @change="handleChange"
    />
    <el-input-number
      v-if="showInput && !range"
      v-model="modelData"
      :step="step"
      :min="min"
      :max="max"
      controls-position="right"
      :controls="controls"
      @change="handleChange"
    />
    <el-input v-else size="small" disabled v-model="rangModelData" />
  </div>
</template>

<script setup>
import { defineProps, defineEmits, ref, watch, onMounted, computed } from 'vue';

const props = defineProps({
  modelValue: {
    type: [Number, Array]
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
  },
  controls: { type: Boolean, default: true },
  range: { type: Boolean, default: false },
  showStop: { type: Boolean, default: false }
});
const emits = defineEmits(['change', 'update:modelValue']);

const modelData = ref(props.modelValue);
const rangModelData = computed(() => {
  let val = '';
  if (props.range) {
    val = modelData.value?.toString().replaceAll(',', '-') || 0;
  }
  return val;
});
watch(
  () => props.modelValue,
  (n) => {
    modelData.value = n;
  }
);
const handleChange = (params) => {
  emits('change', emits('update:modelValue', params));
};
onMounted(() => {});
</script>

<style lang="scss" scoped>
.el-input {
  width: 90px;
  background-color: #1b1e25;
  border: 1px solid #393e48;
  box-sizing: border-box;
  border-radius: 4px;
}
</style>
