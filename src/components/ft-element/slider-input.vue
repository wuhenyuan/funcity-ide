<!--
 * @Author: Su
 * @Date: 2023-11-13 11:42:38
 * @LastEditTime: 2023-11-13 19:28:18
 * @LastEditors: su
 * @Description: 
 * @FilePath: \funcity-ide\src\components\ft-element\slider-input.vue
-->
<template>
  <el-slider
    :show-tooltip="false"
    v-model="dataModel"
    :step="formData.step"
    :min="formData.min"
    :max="formData.max"
    @change="handleChange(dataModel)"
  />
  <el-input-number
    v-model="dataModel"
    :step="formData.step"
    :min="formData.min"
    :max="formData.max"
    controls-position="right"
    @change="handleChange(dataModel)"
  ></el-input-number>
</template>

<script setup>
import { defineProps, defineExpose, ref, watch } from 'vue';

const props = defineProps({
  // 最外层数据--包含表单结构数据
  formData: {
    type: Object,
    default: () => {}
  },
  model: {
    type: Object,
    default: () => {}
  }
});
const dataModel = ref(null);
watch(
  () => props.model,
  (n) => {
    dataModel.value = n;
  },
  { immediate: true }
);
// watch(
//   () => props.formData,
//   (n) => {
//     console.log('%c [ n ]-53', 'font-size:13px; background:#ec153b; color:#ff597f;', n);
//   },
//   { immediate: true }
// );

defineExpose({
  updata() {
    return dataModel.value; // 暴露出去父组件可以拿到data的数据
  },
  getData(res) {
    dataModel.value = res; // 父组件传递来的值赋值给data
  },
  handleChange() {}
});
</script>

<style></style>
