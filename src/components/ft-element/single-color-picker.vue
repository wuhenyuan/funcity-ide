<!--
 * @Author: Su
 * @Date: 2023-11-14 21:48:28
 * @LastEditTime: 2023-11-29 16:42:56
 * @LastEditors: su
 * @Description: 颜色选择器
 * @FilePath: \funcity-ide\src\components\ft-element\single-color-picker.vue
-->
<template>
  <div class="flex flex-100 flex-align-between">
    <template v-if="type === 'pureColor'">
      <ColorPicker
        :pureColor="modelData"
        :format="format"
        shape="square"
        lang="ZH-cn"
        :roundHistory="true"
        theme="black"
        :disableAlpha="!alpha"
        @update:pureColor="handleChange"
      ></ColorPicker>
    </template>
    <ColorPicker
      v-else
      :pureColor="modelData"
      :gradientColor="modelData"
      :format="format"
      useType="both"
      shape="square"
      lang="ZH-cn"
      :roundHistory="true"
      theme="black"
      @update:pureColor="handleChange"
      @update:gradientColor="handleChange"
    ></ColorPicker>

    <el-input v-model="modelData" disabled placeholder="" v-if="showInput"></el-input>
  </div>
</template>

<script setup>
import { defineProps, defineEmits, watch, ref, onMounted } from 'vue';
// import { ElConfigProvider } from 'element-plus';
// import zhCn from 'element-plus/es/locale/lang/zh-cn';
import { ColorPicker } from 'vue3-colorpicker';
import 'vue3-colorpicker/style.css';

const props = defineProps({
  modelValue: { type: String },
  type: {
    type: String,
    default: 'pureColor' // 纯色 pureColor 渐变 gradientColor
  },
  // 透明度 true 不显示 false 显示
  alpha: { type: Boolean, default: false },
  format: { type: String }, // rgb prgb hex/6/3/4/8 name hsl hsv
  showInput: { type: Boolean, default: true }
});

// const predefineColors = ref(null);
const emits = defineEmits(['change', 'update:modelValue']);
const modelData = ref(props.modelValue);
watch(
  () => props.modelValue,
  (n) => {
    modelData.value = n;
  }
);

const handleChange = (params) => {
  console.log('%c [ params ]-74', 'font-size:13px; background:#3cc2c0; color:#80ffff;', params);
  emits('change', emits('update:modelValue', params));
};
function rgbArrayToRgbString(arr) {
  const r = Math.round(arr[0] * 255);
  const g = Math.round(arr[1] * 255);
  const b = Math.round(arr[2] * 255);
  const a = arr[3] && arr[3] >= 0 ? Math.round(arr[3]) : 1;
  return `rgba(${r}, ${g}, ${b},${a})`;
}

onMounted(() => {
  if (Array.isArray(modelData.value)) {
    modelData.value = rgbArrayToRgbString(modelData.value);
  }
});
</script>

<style lang="scss" scoped>
:deep(.vc-color-wrap) {
  border: 1px solid #393e48 !important;
  background-color: #1b1e25;
  background-image: none !important;
  margin-right: 10px;
  width: 40px;
  height: 30px !important;
  box-sizing: border-box;
  border-radius: 4px;
  padding: 3px !important;
  .el-color-picker__trigger {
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
