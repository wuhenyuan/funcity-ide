<!--
 * @Author: Su
 * @Date: 2023-12-06 15:03:11
 * @LastEditTime: 2024-05-29 11:49:20
 * @LastEditors: su
 * @Description: 分享
 * @FilePath: \funcity-ide\src\views\view\index.vue
-->
<template>
  <div class="shareScreenBox">
    <template v-if="state.hasPassword"> </template>
    <template v-else>
      <viewIndex></viewIndex>
    </template>
  </div>
</template>

<script setup>
import viewIndex from '@/views/view/index.vue';
</script>

<style lang="scss" scoped>
.shareScreenBox {
  width: 100%;
  height: 100%;
}
</style>
