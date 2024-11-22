<template>
  <el-collapse v-model="state.layerActive" class="layer-collapse">
    <ft-collapse-item name="参数设置" title="参数设置">
      <div class="second_collapse">
        <ft-collapse-item title="模型偏移" switchShow>
          <el-form-item label="x">
            <ft-input
              type="number"
              :step="0.1"
              v-model="state.data.rightSideOptions.offset[0]"
              @change="handleChange('offset[0]', state.data.rightSideOptions.offset[0], _)"
            />
          </el-form-item>
          <el-form-item label="y">
            <ft-input
              type="number"
              :step="0.1"
              v-model="state.data.rightSideOptions.offset[1]"
              @change="handleChange('offset[1]', state.data.rightSideOptions.offset[1], _)"
            ></ft-input>
          </el-form-item>
          <el-form-item label="z">
            <ft-input
              type="number"
              :step="0.1"
              v-model="state.data.rightSideOptions.heightOffset"
              @change="handleChange('heightOffset', state.data.rightSideOptions.heightOffset, _)"
            />
          </el-form-item>
        </ft-collapse-item>
      </div>
      <el-form-item label="url">
        <ft-input
          type="textarea"
          v-model="state.data.rightSideOptions.url"
          placeholder="请输入url"
          @change="handleChange('url', state.data.rightSideOptions.url, _)"
        />
      </el-form-item>
    </ft-collapse-item>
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

<style lang="scss" scoped></style>
