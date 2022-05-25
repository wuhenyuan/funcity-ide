<!--
 * @Author: Su
 * @Date: 2022-05-10 15:33:26
 * @LastEditTime: 2022-05-25 10:13:58
 * @LastEditors: su
 * @Description: 自定义无限滚动
 * @FilePath: \vue3_vite_template\src\components\scrollLoop.vue
-->
<template>
  <el-scrollbar
    :always="true"
    class="table-list-content table-list-scrollbar vue-scroll-blue"
    @mouseenter="clearUp()"
    @mouseleave="scrollUp('mouse')"
    @scroll="handleScrollBar"
    ref="customScroll"
  >
    <slot></slot>
  </el-scrollbar>
</template>
<script setup>
import {
  ref,
  defineProps,
  onMounted,
  onUnmounted,
  onBeforeUnmount,
  onDeactivated,
  nextTick
} from 'vue';

const props = defineProps({
  // 是否滚动 默认false不滚动
  isLoop: {
    type: Boolean,
    default: () => false
  },
  // 时间
  interval: {
    type: Number,
    default: () => 30
  }
});
const rollTimes = ref(0);
const timer = ref(null);
const customScroll = ref(null);

const clearUp = () => {
  if (timer.value) {
    clearInterval(timer.value);
    timer.value = null;
  }
};
const handleScrollBar = (res) => {
  rollTimes.value = res.scrollTop;
};
const scrollUp = () => {
  if (!props.isLoop) return;
  clearUp();
  timer.value = setInterval(() => {
    customScroll.value.wrap.scrollTop = rollTimes.value;
    if (
      rollTimes.value >=
      customScroll.value.wrap.scrollHeight - customScroll.value.wrap.clientHeight
    ) {
      rollTimes.value = 0;
      scrollUp();
    }
    rollTimes.value += 1;
  }, props.interval);
};
onMounted(() => {
  nextTick(() => {
    if (
      props.isLoop &&
      customScroll.value.wrap.scrollHeight !== customScroll.value.wrap.clientHeight
    )
      scrollUp();
  });
});
onBeforeUnmount(() => {
  clearUp();
});
onDeactivated(() => {
  clearUp();
});
onUnmounted(() => {
  clearUp();
});
</script>
<style lang="scss" scoped></style>
