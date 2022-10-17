<!--
 * @Author: Su
 * @Date: 2021-11-18 11:39:22
 * @LastEditTime: 2022-10-14 12:00:41
 * @LastEditors: su
 * @Description: 
 * @FilePath: \vue3_vite_template\src\components\ftChartBox\src\index.vue
-->
<template>
  <div :class="[`myChart ${name}`]">
    <div ref="myChart" style="zoom: var(--unscale); height: 100%"></div>
  </div>
</template>

<script>
import * as echarts from 'echarts';
import { onMounted, onUnmounted, ref, defineProps, watch } from 'vue';
import { cloneDeep, debounce } from 'lodash';
import autoHover from '@/utils/loop';
import comMap from './getOption';

export default {
  name: 'FtChartBox'
};
</script>

<script setup>
const props = defineProps({
  data: {
    type: Object,
    default: () => {}
  },
  name: { type: String, default: '' },
  isLoop: { type: Boolean, default: false },
  info: { type: Object, default: () => {} },
  length: { type: Number, default: 0 }
});

// const state = reactive({});
let timeTicket = null;
let tootipTimer = null;
let len = props.length;
if (props.data && len === 0) len = props.data.length;
const myChart = ref(null);
let chart = null;
const draw = (option) => {
  chart = echarts.init(myChart.value);
  const newoption = option;
  newoption.tooltip = {
    ...newoption.tooltip,
    confine: true,
    axisPointer: {
      type: 'none'
    }
  };
  chart.hideLoading();
  chart.setOption(newoption);
  if (props.isLoop) {
    if (tootipTimer) tootipTimer.clearLoop();
    tootipTimer = null;
    tootipTimer = autoHover(chart, newoption, len, 3000);
  }
  if (newoption.legend?.type === 'scroll' && chart) {
    tootipTimer = autoHover(chart, newoption, len, 3000, 'legend');
  }
};
const handleStop = () => {
  clearInterval(timeTicket);
  timeTicket = null;
  return true;
};
function init(res) {
  const data = cloneDeep(res);
  const { name } = props;
  draw(comMap.get(name).default(data, props.info));
}

watch(
  () => props.data,
  (n, v) => {
    chart.dispose();
    if (chart) {
      if (n) {
        init(n);
      } else {
        init(v);
      }
    } else {
      init(props.data);
    }
  },
  { deep: true }
);
onMounted(() => {
  if (tootipTimer) tootipTimer.clearLoop();
  tootipTimer = null;
  init(props.data);
  // 增加自适应
  window.addEventListener('resize', () => {
    debounce(() => {
      if (chart) {
        chart.resize();
      }
    }, 1500)();
  });
});
// 销毁
onUnmounted(() => {
  chart.dispose();
  chart = null;
  if (timeTicket) {
    handleStop();
  }
  if (tootipTimer) tootipTimer.clearLoop();
  tootipTimer = null;
});
</script>

<style lang="scss">
.myChart {
  /* width: 100%; */
  height: 100%;
}
.echarts-tooltip {
  text-align: left;
  background-color: rgba(27, 41, 60, 0.9) !important;
  border: 1px solid rgba(27, 41, 60, 1) !important;
  zoom: var(--scale);
}
</style>
