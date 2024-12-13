<!--
 * @Author: Su
 * @Date: 2024-12-12 14:27:48
 * @LastEditTime: 2024-11-18 17:29:20
 * @LastEditors: 
 * @Description: 排序
 * @FilePath: src\components\ft-element\sidenav.vue
-->

<template>
  <div
    :class="`sidenav-sort sideNav-active ft-sidenav  ${props.active ? 'sidenav-active' : ''}`"
    @click="handleClick"
  >
    <div class="sidenav-sort-string">{{ label }}</div>

    <span
      :class="['shot-icon sidenav-sort-icon-top', { 'sideNav-icon-active': modelData === data[0] }]"
    ></span>
    <span
      :class="[
        'shot-icon sidenav-sort-icon-botton',
        { 'sideNav-icon-active': modelData === data[1] }
      ]"
    ></span>
  </div>
</template>

<script setup>
import { defineProps, computed, defineEmits, ref, watch } from 'vue';

const props = defineProps({
  modelValue: {
    type: Number
  },
  label: {
    type: String,
    default: ''
  },
  active: {
    type: Boolean,
    default: false
  },
  data: {
    type: Array,
    default: () => [0, 1]
  },
  size: {
    type: [String, Number],
    default: 5
  }
});
const iconSize = computed(() => {
  return `${props.size}px`;
});
const modelData = ref(props.modelValue);
const emit = defineEmits(['update:modelValue', 'change']);

const handleClick = () => {
  modelData.value = modelData.value === props.data[0] ? props.data[1] : props.data[0];
  emit('change', emit('update:modelValue', modelData.value));
};
watch(props.modelValue, (n) => {
  modelData.value = n;
});
</script>

<style lang="scss" scoped>
.ft-sidenav {
  color: var(--system-text-color);
  height: 100%;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  list-style: none;
  cursor: pointer;
  font-size: 12px;
  padding: 0 5px;
  position: relative;
  margin: 0 10px;
  //   禁止选中
  user-select: none;
  .sidenav-sort-string {
    padding: 0 10px;
  }
  &.sidenav-active .sidenav-sort-string {
    color: var(--system-color);
  }
  .shot-icon {
    position: absolute;
    right: 0px;
    display: inline-block;
    &.sideNav-icon-active {
      color: var(--system-color);
    }
  }
  .sidenav-sort-icon-top {
    width: 0;
    height: 0;
    border-left: v-bind(iconSize) solid transparent; /* 左边框 */
    border-right: v-bind(iconSize) solid transparent; /* 右边框 */
    border-bottom: v-bind(iconSize) solid var(--system-text-color); /* 上边框，颜色为黑色 */
    top: calc(50% - v-bind(iconSize) - 2px);
    &.sideNav-icon-active {
      border-bottom-color: var(--system-color);
    }
  }
  .sidenav-sort-icon-botton {
    width: 0;
    height: 0;
    border-left: v-bind(iconSize) solid transparent; /* 左边框 */
    border-right: v-bind(iconSize) solid transparent; /* 右边框 */
    border-top: v-bind(iconSize) solid var(--system-text-color); /* 下边框，颜色为黑色 */
    bottom: calc(50% - v-bind(iconSize) - 2px);
    &.sideNav-icon-active {
      border-top-color: var(--system-color);
    }
  }
}
</style>
