<!--
 * @Author: Su
 * @Date: 2021-11-16 17:10:16
 * @LastEditTime: 2022-05-31 16:46:03
 * @LastEditors: su
 * @Description: 
 * @FilePath: \nanhai_constructionIOC\src\components\ftBorderBox-3\src\index.vue
-->
<template>
  <div class="border-box-3" id="ft-border-box-3" ref="ftBorderBox3">
    <slot></slot>
    <!-- <div class="span-triangle span-l-t"></div>
    <div class="span-triangle span-l-b"></div> -->
    <div class="span-line span-r-t"></div>
    <div class="span-line span-r-b"></div>
  </div>
</template>

<script>
export default {
  name: 'borderBox3'
};
</script>

<style lang="scss" scoped>
$borderStyle: 1px solid #7ecaff;
$borderTransparent: 1px solid transparent;
#ft-border-box-3 {
  width: 100%;
  height: 77px;
  background: linear-gradient(0deg, rgba(41, 145, 242, 0) 0, rgba(41, 145, 242, 0.8) 100%);
  position: relative;
  box-sizing: border-box;
  .span-line {
    position: absolute;
    width: 10px;
    height: 10px;
  }

  .span-l-t,
  .span-l-b {
    left: 0;
  }
  .span-r-t,
  .span-r-b {
    right: 0;
  }
  .span-l-t {
    top: 0;
    border-top: 0rem solid transparent;
    border-left: $borderStyle;
    border-bottom: $borderTransparent;
  }
  .span-l-b {
    bottom: 0;
    border-top: $borderTransparent;
    border-left: $borderStyle;
    border-bottom: 0rem solid transparent;
  }
  .span-r-t {
    top: 0;
    border-top: $borderStyle;
    border-right: $borderStyle;
  }
  .span-r-b {
    bottom: 0rem;
    border-right: $borderStyle;
    border-bottom: $borderStyle;
  }
  .content_main {
    width: 100%;
    height: 100%;
  }
}
</style>
