<template>
  <el-collapse v-model="state.layerActive" class="layer-collapse">
    <el-form-item label="方向">
      <ft-slider-input
        v-model="state.data.rightSideOptions.direction"
        :min="0"
        :max="360"
        :step="1"
        show-input
        @change="handleChange('direction', state.data.rightSideOptions.direction, _)"
      />
    </el-form-item>
    <el-form-item label="速度">
      <ft-slider-input
        v-model="state.data.rightSideOptions.speed"
        :min="0"
        :max="1"
        :step="0.1"
        show-input
        @change="handleChange('speed', state.data.rightSideOptions.speed, _)"
      />
    </el-form-item>
    <el-form-item label="透明度">
      <ft-slider-input
        v-model="state.data.rightSideOptions.opacity"
        :min="0"
        :max="1"
        :step="0.01"
        show-input
        @change="handleChange('opacity', state.data.rightSideOptions.opacity, _)"
      />
    </el-form-item>
    <el-form-item label="半径">
      <ft-slider-input
        v-model="state.data.rightSideOptions.radius"
        :min="15000"
        :max="50000"
        :step="1"
        show-input
        @change="handleChange('height', state.data.rightSideOptions.radius, _)"
      />
    </el-form-item>
  </el-collapse>
</template>

<script setup>
import { defineProps, reactive, watch, defineEmits } from 'vue';
import _ from 'lodash';

const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({})
  },
  config: {
    type: Object,
    required: true
  }
});
const state = reactive({ ...props.modelValue });

const emits = defineEmits(['change', 'update:modelValue']);

const handleChange = (key, value) => {
  emits('change', key, value);
};

watch(
  () => props.modelValue,
  (val) => {
    state.data = { ...val.data };
  },
  { deep: true }
);
</script>
<style></style>
