<!--
 * @Author: Su
 * @Date: 2023-11-14 21:48:28
 * @LastEditTime: 2023-11-28 10:30:55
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

<style lang="scss" scoped>
:deep(.el-color-picker) {
  border: 1px solid #393e48 !important;
  margin-right: 20px;
  height: 30px !important;
  box-sizing: border-box;
  border-radius: 4px;
  .el-color-picker__trigger {
    padding: 6px !important;
    box-sizing: border-box;
  }
  .el-color-picker__color-inner svg {
    display: none;
  }
}
.el-input {
  // width: 90px;
  height: 30px;
  background-color: #1b1e25;
  border: 1px solid #393e48;
  box-sizing: border-box;
  border-radius: 4px;
}
</style>
