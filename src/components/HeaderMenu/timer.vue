<template>
  <div class="timer-content flex flex-center">
    <span class="iconfont icon-rili fs-18 linear-text"></span>
    <!-- 时间 -->
    <span class="timer-main fs-18 DigifaceWide" v-if="state.tiemrData">
      {{ state.tiemrData.y }}-{{ state.tiemrData.m }}-{{ state.tiemrData.d }}

      {{ state.tiemrData.h }}<span class="blink infinite">:</span>{{ state.tiemrData.mm }}
    </span>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import { getDateObj } from '../../utils/util';

const state = ref({
  timer: null,
  tiemrData: null
});
const clearTime = () => {
  clearInterval(state.value.timer);
  state.value.timer = null;
};
const setTimer = () => {
  state.value.tiemrData = getDateObj();
};
// todo 右侧时间以及天气
function setInterTime() {
  setTimer();
  state.value.timer = setInterval(() => {
    clearTime();
    setInterTime();
  }, 1000);
}
onMounted(() => {
  setInterTime();
});
onUnmounted(() => {
  clearTime();
});
</script>

<style lang="scss" scoped>
.timer-content {
  margin-left: auto;
  margin-right: 27px;
  letter-spacing: 1px;
  height: 63px;
  .iconfont {
    background-image: linear-gradient(0deg, #f772ff 0%, #87bcff 50%, #1fffff 100%);
  }
  .timer-main {
    margin-left: 15px;
  }
}
</style>
