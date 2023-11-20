<!--
 * @Author: Su
 * @Date: 2023-11-14 21:48:28
 * @LastEditTime: 2023-11-16 14:52:20
 * @LastEditors: su
 * @Description: 颜色选择器
 * @FilePath: \funcity-ide\src\components\ft-element\single-color-picker.vue
-->
<template>
  <div class="flex flex-100 flex-align-between">
    <ElConfigProvider :locale="zhCn">
      <el-color-picker
        v-model="data"
        :color-format="format"
        :show-alpha="alpha"
        :predefine="predefineColors"
      />
    </ElConfigProvider>
    <el-input v-model="data" disabled placeholder="" v-if="showInput"></el-input>
  </div>
</template>

<script setup>
import { defineProps, defineEmits, computed, ref } from 'vue';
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
const emits = defineEmits(['update:modelValue']);
const data = computed({
  get() {
    return props.modelValue;
  },
  set(value) {
    emits('update:modelValue', value);
  }
});
</script>

<style></style>
