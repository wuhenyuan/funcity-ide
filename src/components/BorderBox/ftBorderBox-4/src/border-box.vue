<!--
 * @Author: Su
 * @Date: 2021-11-16 17:10:16
 * @LastEditTime: 2022-08-26 16:10:09
 * @LastEditors: yuhan
 * @Description: 左右大框自定义卡片
 * @FilePath: \longnanIOC\src\components\BorderBox\ftBorderBox-4\src\border-box.vue
-->
<template>
  <div
    class="border-box-4"
    id="ft-border-box-4"
    ref="ftBorderBox4"
    :style="{ height: `${height}px`, width: `${width}px` }"
  >
    <div class="border-title">
      <span class="defaultTitle YouSheBiaoTiHei fs-100">{{ title }}</span>
      <span class="divider fs-62">/</span>
      <span class="egTitle SourceHanSansCN-Regular fs-46">{{ egTitle }}</span>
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
import { defineProps, ref, watch } from 'vue';
// import { getAdaptionValue } from '@/utils/util';

export default {
  name: 'borderBox4'
};
</script>
<script setup>
const props = defineProps({
  title: String,
  egTitle: String,
  height: {
    type: Number,
    default: 2660
  },
  width: {
    type: Number,
    default: 3340
  },
  loading: {
    type: Boolean,
    default: false
  }
});
const isLoading = ref(props.loading);
watch(
  () => props.loading,
  (n) => {
    isLoading.value = n;
  }
);
</script>

<style lang="scss" scoped>
#ft-border-box-4 {
  width: 100%;
  height: 100%;
  position: relative;
  box-sizing: border-box;
  // margin-top: 13px;
  // margin-bottom: 20px;
  .border-title {
    width: 100%;
    height: 132px;
    // line-height: 60px;
    background-image: url('../images/borderBox-header-bg.png');
    background-size: 100% 100%;
    text-align: left;
    text-indent: 163px;
    color: #ffffff;
    box-sizing: border-box;
    letter-spacing: 2px;
    .defaultTitle {
      text-shadow: 0 0 80px #009ffc;
    }
    .divider {
      color: #307ca7;
      margin: 0 40px 0 40px;
    }
    .egTitle {
      letter-spacing: 0px;
      color: #85a5bb;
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
