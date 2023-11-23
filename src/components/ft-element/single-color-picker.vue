<!--
 * @Author: Su
 * @Date: 2023-11-14 21:48:28
 * @LastEditTime: 2023-11-23 16:23:23
 * @LastEditors: su
 * @Description: 颜色选择器
 * @FilePath: \funcity-ide\src\components\ft-element\single-color-picker.vue
-->
<template>
  <div class="flex flex-100 flex-align-between">
    <ElConfigProvider :locale="zhCn">
      <el-color-picker
        v-model="modelData"
        :color-format="format"
        :show-alpha="alpha"
        :predefine="predefineColors"
        @change="handleChange"
      />
    </ElConfigProvider>
    <el-input v-model="modelData" disabled placeholder="" v-if="showInput"></el-input>
  </div>
</template>

<script setup>
import { defineProps, defineEmits, watch, ref } from 'vue';
import { ElConfigProvider } from 'element-plus';
import zhCn from 'element-plus/es/locale/lang/zh-cn';

const props = defineProps({
  modelValue: { type: String },
  type: {
    type: String,
    default: 'pureColor' // 纯色 pureColor 渐变 gradientColor
  },
  alpha: { type: Boolean, default: false },
  format: { type: String },
  showInput: { type: Boolean, default: true }
});

const predefineColors = ref(null);
const emits = defineEmits(['change', 'update:modelValue']);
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

<style></style>
