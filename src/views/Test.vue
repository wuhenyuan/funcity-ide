<template>
  <div id="container">
    <nav>
      <el-menu class="el-menu-vertical-demo" router mode="horizontal">
        <el-menu-item index="/">Home</el-menu-item>
        <!-- THREE -->
        <el-sub-menu :index="'1'">
          <template #title><span>Test</span></template>
          <el-menu-item
            v-for="(item, index) in navData"
            :index="`/test/${item.path}`"
            :key="`test_${index}`"
          >
            {{ item.name }}
          </el-menu-item>
        </el-sub-menu>
      </el-menu>
    </nav>
    <router-view></router-view>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import testRoute from '@/router/testRoute';

const navData = ref(testRoute);
</script>

<style lang="scss" scoped>
#container {
  position: relative;
  width: 100%;
  height: 100%;
  nav {
    position: relative;
    width: 100%;
    background-color: rgba($color: #ffffff, $alpha: 0.2);
    backdrop-filter: blur(10px);
    :deep(.el-menu) {
      background-color: rgba($color: #000000, $alpha: 0);
    }
    span {
      color: var(--el-menu-text-color);
    }
  }
}
</style>
