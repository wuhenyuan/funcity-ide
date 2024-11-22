<template>
  <el-collapse v-model="state.layerActive" class="layer-collapse">
    <ft-collapse-item name="参数设置" title="参数设置">
      <el-form-item label="最大缓存数">
        <ft-select
          v-model="state.data.rightSideOptions.maxGPUMemory"
          :dic="maxGPUMemory"
          placeholder="请选择"
          @change="handleChange('maxGPUMemory', state.data.rightSideOptions.maxGPUMemory)"
        />
      </el-form-item>
      <el-form-item label="模型精度">
        <ft-select
          v-model="state.data.rightSideOptions.maximumScreenSpaceError"
          :dic="loadingAccuracy"
          placeholder="请选择"
          @change="
            handleChange(
              'maximumScreenSpaceError',
              state.data.rightSideOptions.maximumScreenSpaceError
            )
          "
        />
      </el-form-item>
      <div class="second_collapse">
        <ft-collapse-item title="模型偏移" switchShow>
          <el-form-item label="x">
            <ft-input
              type="number"
              :step="0.1"
              v-model="state.data.rightSideOptions.offset[0]"
              @change="handleChange('offset[0]', state.data.rightSideOptions.offset[0])"
            />
          </el-form-item>
          <el-form-item label="y">
            <ft-input
              type="number"
              :step="0.1"
              v-model="state.data.rightSideOptions.offset[1]"
              @change="handleChange('offset[1]', state.data.rightSideOptions.offset[1])"
            ></ft-input>
          </el-form-item>
          <el-form-item label="z">
            <ft-input
              type="number"
              :step="0.1"
              v-model="state.data.rightSideOptions.heightOffset"
              @change="handleChange('heightOffset', state.data.rightSideOptions.heightOffset)"
            />
          </el-form-item>
        </ft-collapse-item>
      </div>
      <el-form-item label="url">
        <ft-input
          type="textarea"
          v-model="state.data.rightSideOptions.url"
          placeholder="请输入url"
          @change="handleChange('url', state.data.rightSideOptions.url)"
        />
      </el-form-item>
    </ft-collapse-item>
  </el-collapse>
</template>

<script setup>
import { defineProps, reactive, defineEmits, watch } from 'vue';
import { maxGPUMemory, loadingAccuracy } from '@/option/layerConfig';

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
