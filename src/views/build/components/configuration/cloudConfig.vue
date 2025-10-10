<template>
  <el-collapse v-model="state.layerActive" class="layer-collapse">
    <el-form-item label="方向">
      <ft-slider-input
        :min="0"
        :max="360"
        :step="1"
        showInput
        v-model="state.data.rightSideOptions.direction"
        @change="handleChange('direction', state.data.rightSideOptions.direction, _)"
      />
    </el-form-item>
    <el-form-item label="速度">
      <ft-slider-input
        :min="0"
        :max="1"
        :step="0.1"
        showInput
        v-model="state.data.rightSideOptions.speed"
        @change="handleChange('speed', state.data.rightSideOptions.speed, _)"
      />
    </el-form-item>
    <el-form-item label="透明度">
      <ft-slider-input
        :min="0"
        :max="1"
        :step="0.01"
        showInput
        v-model="state.data.rightSideOptions.opacity"
        @change="handleChange('opacity', state.data.rightSideOptions.opacity, _)"
      />
    </el-form-item>
    <el-form-item label="半径">
      <ft-slider-input
        :min="150000"
        :max="200000"
        :step="1"
        showInput
        v-model="state.data.rightSideOptions.radius"
        @change="handleChange('radius', state.data.rightSideOptions.radius, _)"
      />
    </el-form-item>
  </el-collapse>
</template>

<script setup>
import { defineProps, reactive, watch } from 'vue';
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

// const emits = defineEmits(['change', 'update:modelValue']);

const handleChange = (key, value) => {
  window.earth.earth.effects[state.data.id].object.effectUpdate(key, value);
  // window.earth.earth[]
  // emits('change', key, value);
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
