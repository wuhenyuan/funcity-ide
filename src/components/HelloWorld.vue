<!--
 * @Author: your name
 * @Date: 2021-04-22 16:14:10
 * @LastEditTime: 2021-04-23 09:56:18
 * @LastEditors: your name
 * @Description: In User Settings Edit
 * @FilePath: \vite_harp_template\src\components\HelloWorld.vue
-->
<template>
  <h1>{{ msg }}</h1>

  <p>
    <a href="https://vitejs.dev/guide/features.html" target="_blank"> Vite Documentation </a>
    |
    <a href="https://v3.vuejs.org/" target="_blank">Vue 3 Documentation</a>
  </p>

  <button @click="state.count++">count is: {{ state.count }}</button>
  <p>
    Edit
    <code>components/HelloWorld.vue</code> to test hot module replacement.
  </p>
</template>

<script setup>
import { defineProps } from 'vue';

defineProps({
  msg: String
});
</script>

<style scoped>
a {
  color: #42b983;
}
</style>
