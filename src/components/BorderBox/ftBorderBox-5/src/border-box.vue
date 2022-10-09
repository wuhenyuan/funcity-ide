<!--
 * @Author: Su
 * @Date: 2021-11-16 17:10:16
 * @LastEditTime: 2022-08-26 16:00:48
 * @LastEditors: yuhan
 * @Description: 左右大框自定义卡片
 * @FilePath: \longnanIOC\src\components\BorderBox\ftBorderBox-5\src\border-box.vue
-->
<template>
  <div
    class="border-box-5"
    id="ft-border-box-5"
    ref="ftBorderBox5"
    :style="{
      height: `${config.height}px`,
      width: `${config.width}px`
    }"
  >
    <div
      class="border-title MicrosoftYaHei-Bold fs-60"
      :style="{
        backgroundImage: `url(${getSrc(config.titleBg)})`
      }"
    >
      <span class="defaultTitle">{{ title }}</span>
      <div class="titleBtns flex" v-if="props.titleBtns.length > 0">
        <span
          :class="`btn MicrosoftYaHei fs-36 ${config.activeBtn === btn.key ? 'active' : ''}`"
          v-for="(btn, btnIndex) in props.titleBtns"
          :key="btnIndex"
          @click="handleClickTitleBtn(btnIndex)"
          >{{ btn.value }}</span
        >
      </div>
    </div>
    <div
      class="content-main"
      v-loading="isLoading"
      element-loading-background="rgba(122, 122, 122, 0.8)"
    >
      <slot v-if="!isLoading"></slot>
    </div>
  </div>
</template>
<script>
import { defineProps, ref, watch, defineEmits } from 'vue';
// import { getAdaptionValue } from '@/utils/util';
import { getSrc } from '@/views/index';

export default {
  name: 'borderBox5'
};
</script>
<script setup>
const props = defineProps({
  title: String,
  size: {
    type: String,
    default: 'short'
  },
  height: {
    type: Number,
    default: 600
  },
  width: {
    type: Number,
    default: 1529
  },
  loading: {
    type: Boolean,
    default: false
  },
  titleBtns: {
    type: Array,
    default: () => []
  },
  activeBtn: {
    type: String,
    default: '2'
  }
});
const emits = defineEmits(['titleBtnCb']);
const isLoading = ref(props.loading);
const config = ref({
  width: 0,
  height: 0,
  titleBg: 'borderBox5-header-bg-short',
  activeBtn: '2'
});
const handleClickTitleBtn = (index) => {
  config.value.activeBtn = props.titleBtns[index].key;
  emits('titleBtnCb', { activeBtn: config.value.activeBtn });
};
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
watch(
  () => props.size,
  (n) => {
    switch (n) {
      case 'short':
        config.value.width = 1532;
        config.value.titleBg = 'borderBox5-header-bg-short';
        break;
      case 'long':
        config.value.width = 3317;
        config.value.titleBg = 'borderBox5-header-bg-long';
        break;
      default:
        break;
    }
  },
  {
    immediate: true
  }
);
watch(
  () => props.activeBtn,
  (n) => {
    config.value.activeBtn = n;
  },
  {
    immediate: true
  }
);
watch(
  () => props.loading,
  (n) => {
    isLoading.value = n;
  }
);
</script>

<style lang="scss" scoped>
#ft-border-box-5 {
  width: 100%;
  height: 100%;
  position: relative;
  box-sizing: border-box;
  // margin-top: 13px;
  // margin-bottom: 20px;
  .border-title {
    width: 100%;
    height: 79px;
    line-height: 60px;
    background-size: 100%;
    background-position: 3px 14px;
    text-align: left;
    text-indent: 40px;
    box-sizing: border-box;
    position: relative;
    .defaultTitle {
      letter-spacing: 2px;
      color: #ffffff;
      font-style: italic;
      font-stretch: normal;
      text-shadow: 0 0px 40px #00feff;
    }
    .titleBtns {
      position: absolute;
      right: 0;
      top: 0;
      .btn {
        display: inline-block;
        margin-left: 12px;
        width: 188px;
        height: 63px;
        color: #00b0ff;
        letter-spacing: 0px;
        text-align: center;
        text-indent: 0;
        background-image: url('@/assets/images/background/borderBox5-header-btn-bg.png');
        background-size: 100% 100%;
      }
      .active {
        background-image: url('@/assets/images/background/borderBox5-header-btn-bg-active.png');
        color: #fff;
      }
    }
  }
  .content-main {
    width: 100%;
    height: calc(100% - 82px);
    box-sizing: border-box;
    pointer-events: auto;
  }
}
</style>
