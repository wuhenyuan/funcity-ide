<template>
  <div id="container">
    <div class="box">
      <!-- <ft-linearColor v-model="state.colors" /> -->
      <ft-color-ribbon v-model="state.colors" />
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue';

const state = reactive({
  colors: { 0.3: 'rgba(0, 200, 255, 1)', 0.7: 'rgba(200, 0, 255, 1)' }
});
</script>

<style lang="scss" scoped>
#container {
  position: relative;
  width: 100%;
  height: 100%;
  background: #000;
  box-sizing: border-box;
  margin: 0 auto;
  .box {
    position: absolute;
    left: 45%;
    top: 40%;
    width: 300px;
    height: 20px;
  }
  :deep(.vc-color-wrap) {
    width: 100%;
    height: 14px;
    overflow: hidden;
    display: flex;
    margin-left: 10px;
    align-items: center;
  }
}
</style>
