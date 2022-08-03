<!--
 * @Author: Su
 * @Date: 2022-04-06 10:22:33
 * @LastEditTime: 2022-08-03 14:28:06
 * @LastEditors: su
 * @Description: 自定义卡片外框
 * @FilePath: \vue3_vite_template\src\components\BorderBox\ftBorderBox-2\src\border-box.vue
-->
<template>
  <div :class="[`border-box border-box-${position} border-box-${size}`]">
    <div class="border-title YouSheBiaoTiHei">{{ title }}</div>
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

export default {
  name: 'borderBox2'
};
</script>
<script setup>
const props = defineProps({
  title: String,
  size: {
    type: String,
    default: 'default'
  },
  position: {
    type: String,
    default: 'left'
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
@mixin pseudo {
  position: absolute;
  content: '';
}
.border-box {
  position: relative;
  z-index: 10;
  width: 100%;
  height: 100%;
  margin-bottom: 10px;
  &::before {
    content: '';
    width: 100%;
    height: calc(100% - 10px);
    left: 0%;
    top: 15px;
    position: absolute;
    background-image: url('../images/card-bg-r.png');
    background-size: 100% 100%;
    background-repeat: no-repeat;
    z-index: -1;
  }
  .border-title {
    width: 100%;
    height: 40px;
    line-height: 40px;
    background-image: url('../images/borderBox-header.png');
    background-size: 100% 100%;
    background-repeat: no-repeat;
    letter-spacing: 3px;
    font-size: 30px;
    font-family: YouSheBiaoTiHei;
    font-weight: normal;
    text-align: left;
    color: #ffffff;
    padding-left: 38px;
    box-sizing: border-box;
  }
  .content-main {
    width: calc(100% - 10px);
    // margin-top: -10px;
    height: calc(100% - 40px);
    padding-bottom: 20px;
    box-sizing: border-box;
    padding-left: 10px;
    :deep(.el-loading-mask) {
      background-color: rgba(0, 0, 0, 0.103) !important;
    }
    :deep(.el-loading-spinner) {
      background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAMAAAAp4XiDAAAAP1BMVEUAAACAz/9+yv9+yv99y/9+yv99yv+Ax/9+yv+Ay/+Ayv9+yv9+yv9+yv98yf9+yv9+yv9+yv9+yf9/yv9+yv/sxCe/AAAAFHRSTlMAEMCQcLBgIIBAMPDQ4FDvb6Bfn4Vg8lQAAAEWSURBVEjH7ZRZkoQgDEBNANlaXDr3P+sgxaSmBCxo57Pfp/qyEZm+PEYbROFGDEMJBd2GoIzqroqY0KlIYlR3XczyuXIc98pMjOIn8lYBz8rM3cnONC+eCBtNx/NRdgNSFQujja19eSg0uhFlTa1dcAtF1rmq2PgKizjRSNiaomN/pliU+zVxpkyP9MvU5LkiihO8TvmA1n9SH1k4g0F9UfapSpqnLGavYqB5qhMFHvPIdMKQAsh1PQc2xA1GDLem1bzelJtoh1mqp/k6wzQcSxlXLqyoK4EytlwlvMnCSnirDVpZGP/nznunriBfU143FJscf7biiIODQMFGgd4xvzbELfTwoWK5sH723P4IYVcSpi//wQ93fBpqKz24/gAAAABJRU5ErkJggg==');
      top: 50%;
      background-position: 50% 50%;
      height: 50px;
      -webkit-animation: roll-in-left 4s linear infinite both;
      animation: roll-in-left 4s linear infinite both;
    }
  }
}
.border-box-left {
  &::before {
    background-image: url('../images/card-bg-l.png');
  }
}
.border-box-default {
  width: 100%;
  height: 100%;
}
</style>
