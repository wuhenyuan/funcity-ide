<!--
 * @Author: your name
 * @Date: 2021-04-22 16:58:42
 * @LastEditTime: 2023-09-27 18:00:31
 * @LastEditors: sudongpeng denny@frontop.cn
 * @Description: In User Settings Edit
 * @FilePath: \vue3_vite_template\src\views\home.vue
-->
<template>
  <div id="index">生产界面，<router-link to="/test">测试界面在这</router-link></div>
</template>

<script setup></script>

<style lang="scss" scoped>
#index {
  width: 100%;
  height: 100%;
  position: relative;
  background: #eee;
  #container {
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    position: absolute;
    pointer-events: none;
    overflow: hidden;
    & > * {
      -moz-user-select: none;
      -webkit-user-select: none;
      -ms-user-select: none;
      -khtml-user-select: none;
      user-select: none;
    }
  }
}
</style>
