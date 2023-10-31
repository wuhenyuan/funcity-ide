<template>
  <div class="map-control flex flex-center">
    <div
      class="control-list"
      v-for="item in state.list"
      :key="item.id"
      :title="item.name"
      @click="handleClick(item)"
    >
      <i :class="`list-item iconfont ${item.icon}`" v-if="item.icon"></i>
      <span class="list-item" v-if="item.label">{{ item.label }}</span>
    </div>
  </div>
</template>

<script setup>
import { reactive, defineProps, watch, ref } from 'vue';

const isWatchZoom = ref(false);

const props = defineProps({
  targetMap: undefined
});
const state = reactive({
  list: [
    { id: 1, name: '还原', icon: 'iconfont-shuaxin', isGroup: false },
    { id: 2, name: '层级', icon: '', label: 16, isGroup: false },
    { id: 1, name: '放大', icon: 'iconfont-addIcon', isGroup: true },
    { id: 1, name: '缩小', icon: 'iconfont-subtract', isGroup: true }
  ]
});

const zoom = (val) => {
  const { funcity } = window;
  if (!funcity) return new Error('funcity is not found;');
  const { map } = funcity;
  map.setZoom(map.getZoom() + val);
  return true;
};

const handleClick = (params) => {
  if (params.name === '放大') {
    zoom(1);
  }
  if (params.name === '缩小') {
    zoom(-1);
  }
  if (params.name === '还原') {
    const { funcity } = window;
    if (!funcity) return new Error('funcity is not found;');
    console.log('funcity.defaultView', funcity.defaultView);
    const { map, defaultView } = funcity;
    if (map && defaultView) {
      map.animateTo(funcity.defaultView, {
        duration: 1000
      });
    }
  }
  return false;
};

watch(
  () => props.targetMap,
  (n) => {
    if (n && !isWatchZoom.value) {
      const map = n;
      map.on('zooming', () => {
        state.list[1].label = Number(map.getZoom().toFixed(1));
      });
      isWatchZoom.value = true;
    }
  },
  { immediate: true }
);
</script>

<style lang="scss" scoped>
.map-control {
  position: fixed;
  pointer-events: auto;
  top: 50px;
  right: 352px;
  width: -webkit-fit-content;
  width: -moz-fit-content;
  width: fit-content;
  height: 24px;
  border: 1px solid #383b47;
  box-shadow: 0 2px 3px rgb(0 0 0 / 65%);
  -webkit-box-shadow: 0 2px 3px rgb(0 0 0 / 65%);
  background-color: #232630;
  padding-left: 12px;
  .list-item {
    margin-right: 12px;
    cursor: pointer;
    color: #b4b7c1;
    &:hover {
      color: #06ffff;
    }
  }
}
</style>
