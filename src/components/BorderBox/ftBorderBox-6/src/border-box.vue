<!--
 * @Author: Su
 * @Date: 2021-11-16 17:10:16
 * @LastEditTime: 2022-10-09 11:14:13
 * @LastEditors: su
 * @Description: 左右大框自定义卡片
 * @FilePath: \longnanIOC\src\components\BorderBox\ftBorderBox-6\src\border-box.vue
-->
<template>
  <div
    class="border-box-6"
    ref="ftBorderBox5"
    :style="{
      height: `${getAdaptionValue(config.height)}px`,
      width: `${getAdaptionValue(config.width)}px`
    }"
  >
    <div
      class="content-main-6"
      v-loading="isLoading"
      element-loading-background="rgba(122, 122, 122, 0.8)"
    >
      <slot></slot>
    </div>
    <div class="border-bg span-l-t"></div>
    <div class="border-bg span-l-b"></div>
    <div class="border-bg span-r-t"></div>
    <div class="border-bg span-r-b"></div>
  </div>
</template>
<script>
import { defineProps, ref, watch } from 'vue';
import { getAdaptionValue } from '@/utils/util';

export default {
  name: 'borderBox6'
};
</script>
<script setup>
const props = defineProps({
  title: String,
  height: {
    type: Number,
    default: 600
  },
  width: {
    type: Number,
    default: 700
  }
});
const config = ref({
  width: 0,
  height: 0,
  titleBg: 'borderBox5-header-bg-short',
  activeBtn: '2'
});

watch(
  () => [props.width, props.height],
  ([nw, nh]) => {
    config.value.width = nw;
    config.value.height = nh;
  },
  {
    immediate: true
  }
);
</script>

<style lang="scss" scoped>
.border-box-6 {
  width: 100%;
  height: 100%;
  position: relative;
  box-sizing: border-box;
  padding: 20px 30px;
  box-sizing: border-box;
  border-top: 1px dashed rgb(0, 234, 255);
  border-bottom: 1px dashed rgb(0, 234, 255);

  .content-main-6 {
    // margin: 20px 30px;
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    pointer-events: auto;
    background-color: rgba(25, 61, 118, 0.5);
    background-image: linear-gradient(
      -45deg,
      transparent 25%,
      rgba(25, 61, 118, 0.1) 0,
      rgba(25, 61, 118, 0.1) 50%,
      transparent 0,
      transparent 75%,
      rgba(25, 61, 118, 0.1) 0
    );
    background-size: 20px 20px;
    background-repeat: repeat !important;
  }
  .border-bg {
    width: 92px;
    height: 74px;
    position: absolute;
    background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFwAAABKCAYAAAA2YDPeAAAACXBIWXMAAAsTAAALEwEAmpwYAAAFHGlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgNS42LWMxNDUgNzkuMTYzNDk5LCAyMDE4LzA4LzEzLTE2OjQwOjIyICAgICAgICAiPiA8cmRmOlJERiB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPiA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIiB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iIHhtbG5zOmRjPSJodHRwOi8vcHVybC5vcmcvZGMvZWxlbWVudHMvMS4xLyIgeG1sbnM6cGhvdG9zaG9wPSJodHRwOi8vbnMuYWRvYmUuY29tL3Bob3Rvc2hvcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RFdnQ9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZUV2ZW50IyIgeG1wOkNyZWF0b3JUb29sPSJBZG9iZSBQaG90b3Nob3AgQ0MgMjAxOSAoV2luZG93cykiIHhtcDpDcmVhdGVEYXRlPSIyMDIyLTEwLTA4VDE3OjQ0OjQzKzA4OjAwIiB4bXA6TW9kaWZ5RGF0ZT0iMjAyMi0xMC0wOVQwOTo0NToxMyswODowMCIgeG1wOk1ldGFkYXRhRGF0ZT0iMjAyMi0xMC0wOVQwOTo0NToxMyswODowMCIgZGM6Zm9ybWF0PSJpbWFnZS9wbmciIHBob3Rvc2hvcDpDb2xvck1vZGU9IjMiIHBob3Rvc2hvcDpJQ0NQcm9maWxlPSJzUkdCIElFQzYxOTY2LTIuMSIgeG1wTU06SW5zdGFuY2VJRD0ieG1wLmlpZDowZDY3YmYxOS1hZjYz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');
  }
  .span-l-t {
    top: -6px;
    left: -4px;
  }
  .span-l-b {
    bottom: -6px;
    left: -4px;
    transform: rotateX(180deg);
  }
  .span-r-t {
    top: -6px;
    right: -4px;
    transform: rotateY(180deg);
  }
  .span-r-b {
    bottom: -6px;
    right: -4px;
    transform: rotate(180deg);
  }
}
</style>
