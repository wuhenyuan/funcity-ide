<!--
 * @Author: Su
 * @Date: 2024-05-13 17:48:01
 * @LastEditTime: 2024-06-13 16:09:39
 * @LastEditors: su
 * @Description: 
 * @FilePath: \funcity-ide\src\views\build\components\contentMenu.vue
-->
<template>
  <div class="content-menu" :style="menuStyle">
    <div
      v-for="item in state.menuList"
      :key="item.id"
      :class="['menu-list', { disabled: item.disabled }]"
      @click="handleClick(item)"
    >
      <span v-if="item.icon" :class="`iconfont fs-12 ${item.icon}`"></span>
      {{ item.label }}
    </div>
  </div>
</template>

<script setup>
import { reactive, defineProps, defineEmits, computed, watch } from 'vue';

const emits = defineEmits(['click']);
const props = defineProps({
  dataTool: {
    type: Array,
    default: () => [
      { id: 0, label: '复制', icon: 'iconfont-copy' },
      { id: 1, label: '删除', icon: 'iconfont-shanchu' }
    ]
  },
  position: {
    type: Object,
    default: () => {}
  }
});
const menuStyle = computed(() => {
  return {
    left: `${props.position.layerX}px`,
    top: `${props.position.layerY}px`
  };
});
const state = reactive({
  menuList: props.dataTool
});
const handleClick = (params) => {
  if (params.disabled) return;
  emits('click', props.position.data ? { data: props.position.data, ...params } : params);
};
watch(
  () => props.dataTool,
  (newVal) => {
    state.menuList = newVal;
  },
  {
    deep: true,
    immediate: true
  }
);
</script>

<style lang="scss" scoped>
.content-menu {
  min-width: 80px;
  width: fit-content;
  background: var(--panel-bg-color);
  position: absolute;
  color: #b4b7c1;
  box-shadow: inset 0 0 20px 2px #343434;
  z-index: 10;
  border: 1px solid #343434;
  .menu-list {
    height: 20px;
    line-height: 20px;
    z-index: 10000;
    list-style: none;
    padding: 8px 12px;
    text-align: left;
    cursor: pointer;
    position: relative;
    font-size: 12px;
    &:hover {
      background: var(--system-linear-color);
    }
    &.disabled {
      cursor: not-allowed;
      opacity: 0.5;
    }
  }
}
</style>
