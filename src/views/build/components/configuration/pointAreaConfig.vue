<template>
  <el-collapse v-model="state.layerActive" class="layer-collapse">
    <el-collapse-item title="海洋" name="海洋">
      <el-form-item label="颜色">
        <ft-color-picker
          v-model="state.data.rightSideOptions.sea.color"
          format="rgb"
          showInput
          @change="handleChange('sea.color', state.data.rightSideOptions.sea.color, _)"
        />
      </el-form-item>
      <el-form-item label="大小">
        <ft-slider-input
          :min="0"
          :max="5"
          :step="0.1"
          showInput
          v-model="state.data.rightSideOptions.sea.size"
          @change="handleChange('sea.size', state.data.rightSideOptions.sea.size, _)"
        />
      </el-form-item>
      <el-form-item label="间隔">
        <ft-slider-input
          :min="0"
          :max="100"
          :step="0.1"
          showInput
          v-model="state.data.rightSideOptions.sea.interval"
          @change="handleChange('sea.interval', state.data.rightSideOptions.sea.interval, _)"
        />
      </el-form-item>
      <el-form-item label="高度">
        <ft-slider-input
          :min="0"
          :max="10000"
          :step="1"
          showInput
          v-model="state.data.rightSideOptions.sea.height"
          @change="handleChange('sea.height', state.data.rightSideOptions.sea.height, _)"
        />
      </el-form-item>
    </el-collapse-item>
    <el-collapse-item title="陆地" name="陆地">
      <el-form-item label="颜色">
        <ft-color-picker
          v-model="state.data.rightSideOptions.land.color"
          format="rgb"
          showInput
          @change="handleChange('land.color', state.data.rightSideOptions.land.color, _)"
        />
      </el-form-item>
      <el-form-item label="大小">
        <ft-slider-input
          :min="0"
          :max="5"
          :step="0.1"
          showInput
          v-model="state.data.rightSideOptions.land.size"
          @change="handleChange('land.size', state.data.rightSideOptions.land.size, _)"
        />
      </el-form-item>
      <el-form-item label="间隔">
        <ft-slider-input
          :min="0"
          :max="100"
          :step="0.1"
          showInput
          v-model="state.data.rightSideOptions.land.interval"
          @change="handleChange('land.interval', state.data.rightSideOptions.land.interval, _)"
        />
      </el-form-item>
      <el-form-item label="高度">
        <ft-slider-input
          :min="0"
          :max="10000"
          :step="1"
          showInput
          v-model="state.data.rightSideOptions.land.height"
          @change="handleChange('land.height', state.data.rightSideOptions.land.height, _)"
        />
      </el-form-item>
    </el-collapse-item>
  </el-collapse>
</template>

<script setup>
import { defineProps, reactive, defineEmits, watch } from 'vue';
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
