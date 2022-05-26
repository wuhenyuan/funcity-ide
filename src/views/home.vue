<!--
 * @Author: your name
 * @Date: 2021-04-22 16:58:42
 * @LastEditTime: 2022-05-26 10:57:17
 * @LastEditors: su
 * @Description: In User Settings Edit
 * @FilePath: \vue3_vite_template\src\views\home.vue
-->
<template>
  <div id="index">
    <Map></Map>
    <div id="container">
      <HeaderMenu></HeaderMenu>
    </div>
  </div>
</template>

<script setup>
import HeaderMenu from '../components/HeaderMenu/index.vue';
import Map from './map/index.vue';
</script>

<style lang="scss" scoped>
#index {
  width: 100%;
  height: 100%;
  position: relative;
  #container {
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    position: absolute;
  }
}
</style>
