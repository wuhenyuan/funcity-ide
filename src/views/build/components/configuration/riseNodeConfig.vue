<template>
  <el-collapse v-model="state.layerActive" class="layer-collapse">
    <el-collapse-item title="基础设置" name="基础设置">
      <el-collapse-item name="中心点" title="中心点">
        <el-form-item label="X">
          <ft-input
            type="number"
            :min="-180"
            :max="180"
            v-model="state.data.rightSideOptions.center.x"
            @change="handleChange('center', state.data.rightSideOptions, _)"
          />
        </el-form-item>
        <el-form-item label="Y">
          <ft-input
            type="number"
            :min="-180"
            :max="180"
            v-model="state.data.rightSideOptions.center.y"
            @change="handleChange('center', state.data.rightSideOptions, _)"
          />
        </el-form-item>
        <el-form-item label="Z">
          <ft-input
            type="number"
            v-model="state.data.rightSideOptions.center.z"
            @change="handleChange('center', state.data.rightSideOptions, _)"
          />
        </el-form-item>
      </el-collapse-item>
      <el-form-item label="水平范围">
        <ft-slider-input
          v-model="state.data.rightSideOptions.range"
          :min="0"
          :max="100"
          :showInput="true"
          @change="handleChange('range', state.data.rightSideOptions, _)"
        ></ft-slider-input>
      </el-form-item>
      <el-form-item label="垂直范围">
        <ft-slider-input
          v-model="state.data.rightSideOptions.height"
          :min="0"
          :max="100"
          :showInput="true"
          @change="handleChange('height', state.data.rightSideOptions, _)"
        ></ft-slider-input>
      </el-form-item>
      <el-form-item label="粒子数量">
        <ft-slider-input
          v-model="state.data.rightSideOptions.count"
          :min="0"
          :max="50000"
          :step="100"
          :showInput="true"
          @change="handleChange('count', state.data.rightSideOptions.count, _)"
        ></ft-slider-input>
      </el-form-item>
      <el-form-item label="粒子大小">
        <ft-slider-input
          v-model="state.data.rightSideOptions.size"
          :min="0"
          :max="100"
          :showInput="true"
          @change="handleChange('size', state.data.rightSideOptions.size, _)"
        ></ft-slider-input>
      </el-form-item>
      <el-form-item label="粒子速度">
        <ft-slider-input
          v-model="state.data.rightSideOptions.speed"
          :min="0"
          :max="1"
          :step="0.01"
          :showInput="true"
          @change="handleChange('speed', state.data.rightSideOptions.speed, _)"
        ></ft-slider-input>
      </el-form-item>
      <el-form-item label="粒子颜色">
        <ft-color-ribbon
          v-model="state.data.rightSideOptions.colors"
          @change="handleChange('colors', state.data.rightSideOptions.colors, _)"
        />
      </el-form-item>
      <el-form-item label="随视图缩放">
        <el-checkbox
          v-model="state.data.rightSideOptions.fitView"
          @change="handleChange('fitView', state.data.rightSideOptions.fitView, _)"
        ></el-checkbox>
      </el-form-item>
    </el-collapse-item>
  </el-collapse>
</template>

<script setup>
import { defineProps, reactive, defineEmits, watch } from 'vue';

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
