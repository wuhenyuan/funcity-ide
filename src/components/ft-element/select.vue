<!--
 * @Author: Su
 * @Date: 2023-11-14 18:00:58
 * @LastEditTime: 2023-12-04 10:24:12
 * @LastEditors: su
 * @Description: 
 * @FilePath: \funcity-ide\src\components\ft-element\select.vue
-->
<template>
  <div class="ft-select">
    <el-select
      :multiple="props.multiple"
      v-model="modelData"
      :placeholder="placeholder"
      @change="handleChange"
    >
      <el-option
        v-for="item in dic"
        :key="item.value"
        :disabled="item.disabled"
        :label="item.label"
        :value="item.value"
      >
      </el-option>
    </el-select>
  </div>
</template>

<script setup>
import { defineProps, defineEmits, ref, watch } from 'vue';

const props = defineProps({
  modelValue: { type: String },
  placeholder: { type: String, default: '请选择' },
  dic: { type: Array },
  // 是否可选
  checkbox: { type: Boolean, default: false },
  // 是否多选
  multiple: { type: Boolean, default: false }
});

const emits = defineEmits(['update:modelValue']);
const modelData = ref(props.modelValue);
watch(
  () => props.modelValue,
  (n) => {
    modelData.value = n;
  }
);
const handleChange = (params) => {
  emits('change', emits('update:modelValue', params));
};
</script>

<style lang="scss" scoped>
.ft-select {
  width: 100%;
}
</style>
