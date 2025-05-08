<template>
  <el-collapse v-model="state.layerActive" class="layer-collapse">
    <el-form-item label="url">
      <ft-input
        type="textarea"
        v-model="state.data.rightSideOptions.url"
        placeholder="请输入url"
        @change="handleChange('url', state.data.rightSideOptions.url, _)"
      />
    </el-form-item>
    <!-- <el-form-item label="token">
      <ft-input
        type="textarea"
        v-model="state.data.rightSideOptions.token"
        placeholder="请输入token"
        @change="handleChange('token', state.data.rightSideOptions.token, _)"
      />
    </el-form-item> -->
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
