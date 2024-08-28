<!--
 * @ Author: Your name
 * @ Create Time: 2024-08-26 16:55:22
 * @ Modified by: Your name
 * @ Modified time: 2024-08-28 17:19:38
 * @ Description: 导出
 -->

<template>
  <el-dialog
    title="导出配置"
    custom-class="common-dialog project-dialog export-dialog"
    :top="0"
    :width="550"
    v-model="isVisible"
    :destroy-on-close="true"
    @close="onClose"
  >
  </el-dialog>
</template>

<script setup>
import { ref } from 'vue';

const isVisible = ref(false);
const onClose = () => {};
</script>

<style></style>
