<!--
 * @Author: your name
 * @Date: 2021-11-11 16:32:55
 * @LastEditTime: 2022-05-25 11:00:41
 * @LastEditors: su
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \vue3_vite_template\src\components\HeaderMenu\weather.vue
-->
<template>
  <div id="time-weather">
    <!-- <img class="time-weather-bg" :src="weatherTime" alt="" /> -->
    <!-- <video :src="weatherTime" muted autoplay loop></video> -->
    <div class="weather-time flex">
      <!-- 天气 -->
      <div class="weather">
        <span class="fs-20">广州市</span>
        <img :src="cloud" class="weather_icon" />
        <span class="weather_info fs-20">18~20℃</span>
      </div>
      <!-- 时间 -->
      <div class="timer flex fs-20" v-if="state.tiemrData">
        <img :src="date" class="timer_info" />
        <span>{{ state.tiemrData.y }}.{{ state.tiemrData.m }}.{{ state.tiemrData.d }}</span>
        <div class="nowTime fs-40">
          {{ state.tiemrData.h }}<span class="animation_blink">:</span>{{ state.tiemrData.mm }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import { getDateObj } from '../../utils/util';
import cloud from '../../assets/images/icon/cloud.png';
import date from '../../assets/images/icon/date.png';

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
  }, 1000 * 30);
}
onMounted(() => {
  setInterTime();
});
onUnmounted(() => {
  clearTime();
});
</script>

<style scoped lang="scss">
#time-weather {
  width: 7.35rem;
  height: 1rem;
  position: absolute;
  right: 0;
  margin-top: 0.25rem;
  margin-right: 0.16rem;
  // background-image: url('../../assets/images/bg/weather-time.png');
  background-repeat: no-repeat;
  .time-weather-bg {
    width: 100%;
    height: 100%;
  }
  .weather-time {
    align-items: baseline;
    justify-content: flex-end;
    padding-right: 0.6rem;
    margin-top: -0.2rem;
    position: absolute;
    top: 0.15rem;
    right: 0;
  }
  .timer,
  .weather {
    align-items: baseline;
    height: 100%;
    margin-right: 0.3rem;
    color: #e4e4e4;
    font-weight: bold;
    .weather_icon {
      width: 0.3rem;
      height: 0.21rem;
      background-size: contain;
      background-position: 50% 50%;
      padding-left: 0.2rem;
      padding-right: 0.08rem;
    }
    .timer_info {
      width: 0.19rem;
      height: 0.2rem;
      border-left: 1px solid rgba(255, 255, 255, 0.3);
      padding-left: 0.17rem;
      padding-right: 0.08rem;
    }
    .nowTime {
      margin-left: 0.13rem;
    }
  }
}
</style>
