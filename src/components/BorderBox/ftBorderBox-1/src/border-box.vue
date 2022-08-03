<!--
 * @Author: Su
 * @Date: 2022-04-06 10:22:33
 * @LastEditTime: 2022-08-03 14:25:38
 * @LastEditors: su
 * @Description: 自定义卡片外框
 * @FilePath: \vue3_vite_template\src\components\BorderBox\ftBorderBox-1\src\border-box.vue
-->
<template>
  <div :class="[`border-box border-box-${position} border-box-${size}`]">
    <div class="border-title YouSheBiaoTiHei">{{ title }}</div>
    <div class="content-main">
      <slot></slot>
    </div>
  </div>
</template>
<script>
import { defineProps } from 'vue';

export default {
  name: 'borderBox1'
};
</script>
<script setup>
defineProps({
  title: String,
  size: {
    type: String,
    default: 'default'
  },
  position: {
    type: String,
    default: 'left'
  }
});
</script>

<style lang="scss" scoped>
.border-box {
  position: relative;
  z-index: 10;
  width: 100%;
  height: 100%;
  &::before {
    position: absolute;
    width: 100%;
    height: 100%;
    content: '';
    background-image: url('../images/k-L1.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    z-index: -1;
    left: 0;
    bottom: 0;
  }
  .border-title {
    background-image: url('../images/k-1.png');
    background-repeat: no-repeat;
    background-size: 98.5% 100%;
    background-position-y: -5px;
    width: 100%;
    height: 59px;
    line-height: 50px;
    letter-spacing: 1.2px;
    font-size: 24px;
    font-family: YouSheBiaoTiHei;
    font-weight: 400;
    color: #ffffff;
    padding-left: 60px;
    box-sizing: border-box;
  }
  .content-main {
    margin-top: -10px;
    height: calc(100% - 50px);
  }
}
.border-box-default {
  width: 100%;
  height: 100%;
}
.border-box-small {
  &::before {
    background-image: url('../images/K-R2.png');
  }
  .border-title {
    background-image: url('../images/k-2.png');
  }
}
.border-box-full {
  &::before {
    background-image: url('../images/k-full.png');
  }
}
.border-box-right::before {
  transform: rotateY(180deg);
}
</style>
