<!--
 * @Author: Su
 * @Date: 2023-11-13 15:20:53
 * @LastEditTime: 2023-11-13 16:48:54
 * @LastEditors: su
 * @Description: 
 * @FilePath: \funcity-ide\src\components\ft-element\input.vue
-->
<template>
  <div class="ft-input">
    <el-input
      v-model="state.model"
      :type="type"
      :size="size"
      :clearable="isClearable"
      :placeholder="placeholder"
    >
      <!-- 输入框头部内容 -->
      <template #prefix v-if="prefix"></template>
      <!-- 输入框尾部内容 -->
      <template #suffix v-if="suffix"></template>
      <!-- 输入框前置内容 -->
      <template #prepend v-if="prepend"></template>
      <!-- 输入框后置内容 -->
      <template #append v-if="append"></template>
    </el-input>
  </div>
</template>

<script setup>
import { computed, defineProps, onMounted, reactive, defineExpose } from 'vue';

const props = defineProps({
  model: null,
  type: {
    type: String,
    default: 'text'
  },
  size: {
    type: Number,
    default: 100
  },
  clearable: {
    type: Boolean,
    default: false
  },
  placeholder: {
    type: String,
    default: ''
  }
});
const isClearable = computed(() => props.clearable);
const state = reactive({
  model: props.model
});
onMounted(() => {
  defineExpose({ state });
});
</script>

<style></style>
