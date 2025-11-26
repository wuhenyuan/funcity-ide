<template>
  <el-collapse v-model="state.layerActive" class="layer-collapse">
    <el-form-item label="渲染优先级">
      <ft-slider-input
        v-model="state.data.rightSideOptions.renderOrder"
        :min="0"
        :max="10"
        :step="1"
        show-input
        @change="handleChange('renderOrder', state.data.rightSideOptions.renderOrder)"
      />
    </el-form-item>
    <el-form-item label="色彩空间">
      <ft-select
        v-model="state.data.rightSideOptions.colorSpace"
        :dic="colorSpaceType"
        @change="handleChange('colorSpace', state.data.rightSideOptions.colorSpace)"
      ></ft-select>
    </el-form-item>
    <el-collapse-item name="定位" title="定位">
      <el-form-item
        v-for="(key, i) in state.data.rightSideOptions.position"
        :key="i"
        :label="state.positonLabel[i]"
      >
        <ft-input
          v-model="state.data.rightSideOptions.position[i]"
          :step="i === 2 ? 0.01 : 0.0001"
          type="number"
          show-input
          @change="handleChange('roPosition', state.data.rightSideOptions.position)"
        />
      </el-form-item>
    </el-collapse-item>
    <el-collapse-item name="旋转" title="旋转">
      <el-form-item
        v-for="(key, i) in state.data.rightSideOptions.rotation"
        :key="i"
        :label="state.positonLabel[i]"
      >
        <ft-slider-input
          v-model="state.data.rightSideOptions.rotation[i]"
          :min="-360"
          :max="360"
          :step="1"
          type="input"
          show-input
          @change="handleChange('roRotation', state.data.rightSideOptions.rotation)"
        />
      </el-form-item>
    </el-collapse-item>
    <el-collapse-item name="缩放" title="缩放">
      <el-form-item
        v-for="(key, i) in state.data.rightSideOptions.scale"
        :key="i"
        :label="state.positonLabel[i]"
      >
        <ft-input
          v-model="state.data.rightSideOptions.scale[i]"
          type="number"
          show-input
          @change="handleChange('roScale', state.data.rightSideOptions.scale)"
        />
      </el-form-item>
    </el-collapse-item>
    <ft-collapse-item
      v-model:disabled="state.data.rightSideOptions.isAnimationPlay"
      title="默认动画"
      :is-disabled="true"
      switch-show
      @handleVisible="handleChange('isAnimationLoop', state.data.rightSideOptions.isAnimationPlay)"
    >
      <el-form-item label="是否循环">
        <el-switch
          v-model="state.data.rightSideOptions.isAnimationLoop"
          @change="handleChange('isAnimationLoop', state.data.rightSideOptions.isAnimationLoop)"
        />
      </el-form-item>
    </ft-collapse-item>
  </el-collapse>
</template>

<script setup>
import { defineProps, reactive, defineEmits, watch } from 'vue';
import { colorSpaceType } from '@/option/layerConfig';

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

<style lang="scss" scoped></style>
