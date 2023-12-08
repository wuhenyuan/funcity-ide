<!--
 * @Author: Su
 * @Date: 2023-12-06 15:03:11
 * @LastEditTime: 2023-12-07 17:59:59
 * @LastEditors: su
 * @Description: 
 * @FilePath: \funcity-ide\src\views\view\index.vue
-->
<template>
  <div class="cityView" ref="cityView">预览</div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();
const cityView = ref(null);
const state = reactive({
  id: null
});
state.id = Number(route.params.id);
const viewId = computed(() => {
  return Number(route.params.id) || window.localStorage.getItem('sceneId');
});
onMounted(() => {
  if (!viewId) {
    router.push('/login');
  }
});
</script>

<style lang="scss" scoped>
.cityView {
  width: 100%;
  height: 100%;
}
</style>
