<!--
 * @Author: Su
 * @Date: 2022-09-16 11:20:15
 * @LastEditTime: 2023-09-26 14:27:37
 * @LastEditors: sudongpeng denny@frontop.cn
 * @Description:
 * @FilePath: \DanLing-IOC\src\components\customBar\ftBar-1\index.vue
-->
<template>
  <div class="custom-bar">
    <div class="bar-name SourceHanSansCN-R fs-30 text-left">
      <img :src="getSrc(`top-${state}`)" v-if="state" alt="" />
      {{ barData.name }}
    </div>
    <div class="bar-content flex flex-align-center">
      <div :class="`bar-base barBase-${state}`">
        <svg
          class="bar-bg"
          xmlns="http://www.w3.org/2000/svg"
          xmlns:xlink="http://www.w3.org/1999/xlink"
          width="98%"
          :height="`${getAdaptionValue(23)}`"
        >
          <path fill-rule="evenodd" fill-opacity="0.502" fill="rgb(11, 23, 46)" :d="svgpath" />
        </svg>
        <svg
          class="bar-body"
          xmlns="http://www.w3.org/2000/svg"
          xmlns:xlink="http://www.w3.org/1999/xlink"
          :width="barWidth"
          :height="`${getAdaptionValue(23)}`"
        >
          <defs>
            <linearGradient :id="PSgrad" class="PSgrad" x1="0%" x2="100%" y1="0%" y2="0%">
              <stop offset="0%" :stop-color="linearColor[0]" stop-opacity="1" />
              <stop :offset="barWidth" :stop-color="linearColor[1]" stop-opacity="1" />
            </linearGradient>
          </defs>
          <path x="-7" y="0" fill-rule="evenodd" :fill="`url(#${PSgrad})`" :d="svgpath" />
        </svg>
      </div>
      <span class="fs-40 AlibabaPuHuiTiB bar-val">{{ barData.value.toLocaleString() }}</span>
      <span class="fs-32 AlibabaPuHuiTiR bar-unit" v-if="unit">{{ unit }}</span>
    </div>
  </div>
</template>

<script setup>
import { ceil, uniqueId } from 'lodash';
import { computed, defineProps, onMounted, ref, watch } from 'vue';
import { getSrc } from '@/components/common/index';
import { getAdaptionValue } from '@/utils/util';

const props = defineProps({
  data: { type: Object, default: () => {} },
  state: { type: String, default: 'default' },
  unit: { type: String, default: '' },
  total: { type: Number, default: 1 },
  linearColor: { type: Array, default: () => [] }
});

const PSgrad = computed(() => {
  return uniqueId('PSgrad_');
});
const barData = ref(props.data);
const svgpath = `M1010.000,23.000 L1019.999,-0.000 L1024.999,-0.000 L1024.999,23.000 L1010.000,23.000 ZM989.999,23.000 L999.999,-0.000 L1014.999,-0.000 L1004.999,23.000 L989.999,23.000 ZM969.999,23.000 L980.000,-0.000 L994.999,-0.000 L984.999,23.000 L969.999,23.000 ZM950.000,23.000 L959.999,-0.000 L974.999,-0.000 L964.999,23.000 L950.000,23.000 ZM929.999,23.000 L940.000,-0.000 L954.999,-0.000 L945.000,23.000 L929.999,23.000 ZM910.000,23.000 L919.999,-0.000 L935.000,-0.000 L924.999,23.000 L910.000,23.000 ZM889.999,23.000 L899.999,-0.000 L915.000,-0.000 L905.000,23.000 L889.999,23.000 ZM869.999,23.000 L880.000,-0.000 L894.999,-0.000 L885.000,23.000 L869.999,23.000 ZM850.000,23.000 L859.999,-0.000 L875.000,-0.000 L864.999,23.000 L850.000,23.000 ZM829.999,23.000 L839.999,-0.000 L854.999,-0.000 L845.000,23.000 L829.999,23.000 ZM809.999,23.000 L820.000,-0.000 L834.999,-0.000 L824.999,23.000 L809.999,23.000 ZM790.000,23.000 L799.999,-0.000 L815.000,-0.000 L804.999,23.000 L790.000,23.000 ZM769.999,23.000 L780.000,-0.000 L794.999,-0.000 L785.000,23.000 L769.999,23.000 ZM750.000,23.000 L759.999,-0.000 L775.000,-0.000 L764.999,23.000 L750.000,23.000 ZM729.999,23.000 L739.999,-0.000 L755.000,-0.000 L745.000,23.000 L729.999,23.000 ZM709.999,23.000 L720.000,-0.000 L734.999,-0.000 L725.000,23.000 L709.999,23.000 ZM690.000,23.000 L699.999,-0.000 L715.000,-0.000 L704.999,23.000 L690.000,23.000 ZM669.999,23.000 L679.999,-0.000 L695.000,-0.000 L685.000,23.000 L669.999,23.000 ZM649.999,23.000 L660.000,-0.000 L674.999,-0.000 L664.999,23.000 L649.999,23.000 ZM630.000,23.000 L639.999,-0.000 L655.000,-0.000 L644.999,23.000 L630.000,23.000 ZM609.999,23.000 L619.999,-0.000 L634.999,-0.000 L625.000,23.000 L609.999,23.000 ZM589.999,23.000 L599.999,-0.000 L614.999,-0.000 L604.999,23.000 L589.999,23.000 ZM569.999,23.000 L579.999,-0.000 L595.000,-0.000 L584.999,23.000 L569.999,23.000 ZM549.999,23.000 L559.999,-0.000 L574.999,-0.000 L565.000,23.000 L549.999,23.000 ZM530.000,23.000 L539.999,-0.000 L554.999,-0.000 L544.999,23.000 L530.000,23.000 ZM509.999,23.000 L520.000,-0.000 L535.000,-0.000 L525.000,23.000 L509.999,23.000 ZM490.000,23.000 L500.000,-0.000 L514.999,-0.000 L504.999,23.000 L490.000,23.000 ZM470.000,23.000 L479.999,-0.000 L495.000,-0.000 L484.999,23.000 L470.000,23.000 ZM449.999,23.000 L460.000,-0.000 L474.999,-0.000 L465.000,23.000 L449.999,23.000 ZM430.000,23.000 L440.000,-0.000 L454.999,-0.000 L444.999,23.000 L430.000,23.000 ZM409.999,23.000 L419.999,-0.000 L435.000,-0.000 L424.999,23.000 L409.999,23.000 ZM389.999,23.000 L400.000,-0.000 L414.999,-0.000 L405.000,23.000 L389.999,23.000 ZM370.000,23.000 L379.999,-0.000 L394.999,-0.000 L384.999,23.000 L370.000,23.000 ZM349.999,23.000 L359.999,-0.000 L375.000,-0.000 L364.999,23.000 L349.999,23.000 ZM329.999,23.000 L340.000,-0.000 L354.999,-0.000 L344.999,23.000 L329.999,23.000 ZM310.000,23.000 L319.999,-0.000 L334.999,-0.000 L324.999,23.000 L310.000,23.000 ZM289.999,23.000 L299.999,-0.000 L314.999,-0.000 L304.999,23.000 L289.999,23.000 ZM270.000,23.000 L280.000,-0.000 L294.999,-0.000 L284.999,23.000 L270.000,23.000 ZM249.999,23.000 L259.999,-0.000 L275.000,-0.000 L265.000,23.000 L249.999,23.000 ZM229.999,23.000 L240.000,-0.000 L254.999,-0.000 L245.000,23.000 L229.999,23.000 ZM210.000,23.000 L219.999,-0.000 L235.000,-0.000 L224.999,23.000 L210.000,23.000 ZM189.999,23.000 L199.999,-0.000 L215.000,-0.000 L205.000,23.000 L189.999,23.000 ZM169.999,23.000 L180.000,-0.000 L194.999,-0.000 L185.000,23.000 L169.999,23.000 ZM150.000,23.000 L159.999,-0.000 L175.000,-0.000 L164.999,23.000 L150.000,23.000 ZM129.999,23.000 L139.999,-0.000 L154.999,-0.000 L145.000,23.000 L129.999,23.000 ZM109.999,23.000 L120.000,-0.000 L134.999,-0.000 L124.999,23.000 L109.999,23.000 ZM89.999,23.000 L99.999,-0.000 L115.000,-0.000 L104.999,23.000 L89.999,23.000 ZM69.999,23.000 L79.999,-0.000 L94.999,-0.000 L85.000,23.000 L69.999,23.000 ZM49.999,23.000 L59.999,-0.000 L74.999,-0.000 L64.999,23.000 L49.999,23.000 ZM29.999,23.000 L39.999,-0.000 L55.000,-0.000 L44.999,23.000 L29.999,23.000 ZM10.000,23.000 L20.000,-0.000 L34.999,-0.000 L25.000,23.000 L10.000,23.000 ZM-0.001,23.000 L-0.001,-0.000 L15.000,-0.000 L4.999,23.000 L-0.001,23.000 Z`;
const proportion = ref(0);
const colorArr = [
  ['rgb(255,205,69)', 'rgb(255,229,133)'],
  ['#bfc6cc', '#f1f1f1'],
  ['#d89f62', '#ebc99e']
];

const linearColor = computed(() => {
  let colors = ['rgb(1,170,255)', 'rgb(1,248,255)'];
  if (props.state && props.state <= 3) {
    colors = colorArr[props.state - 1];
  }
  return colors;
});
const barWidth = computed(() => {
  return `${ceil((props.data.value / props.total) * 100, 1)}%`;
});

watch(
  () => props.data,
  (n) => {
    barData.value = n;
  }
);

onMounted(() => {
  proportion.value = `${barData.value.value}%`;
});
</script>

<style lang="scss" scoped>
@mixin baseIcon {
  width: 46px;
  height: 47px;
  background-size: 100% 100%;
}
@mixin warning-icon {
  background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAvCAMAAACrOwigAAAA/FBMVEUAAADwyU/xyVbwyVHvyU7vyU7vyU7vyU7vyU7vyU7vyU7vyU7xyVTvyU7vyU7vyU7vyU7vyU7vyU7vyU7vyU7vyU7vyU7vyU78x47vyU7vyU77x4vvyU7xyVb2yG7vyU/8x4v8x4/8x4/8x4/4yH38x4/1yGz8x4/yyVv8x4/wyVHvyU7vyU78x4/8x4/8x477x4j8x4/6x4T4yHv3yHb8x4/0yGf0yGX8x4/8x478x4/6x4b6x4X5x4L8x4/8x4/4yHn8x4/2yHHzyGHyyVv8x4/5yH78x4/8x4/1yGn8x4/8x4/8x4/8x4/8x4/8x4/8x4/8x4/8x4/8x4/JzznKAAAAVHRSTlMACwcFFhIkLygqGx0PIE01LDI8OEYZP0jvQlHqSl+GVuHcw7ytpIF9Z1xZVEtEEubbx8enmY94dSD00tLMwbWtoZiMbWX+tZ6GfGpiVEkod1c6My92GIdBAAADbklEQVRIx6WV13bbMAyGLZub2lvynnG9spO2SZrRdO/2/d+lFEnbVaz4pjjHxzD1GfoBEGTtP60OLII9YZhw2NjPNgDFFjAkVTcAwgjugRm2jPISRBg8QwPM67urBqJGVWhEjOowpst2M1yvVUd6krOB4dZfHoyHg+H4YLnRxmmJr2Nz7f4ep0fvzzqTztn7o/TDH73KyL+4u07/5W16+pjbrSRJWnY+PU1vX+r4aEsjrp0X6WhmJ5nvB0Hg+1lit0fpV/WIRJviUu18bF7kSRx42KWUutgL4iT/1DzQeteZYEPTvamdBR5FlsU5txCiXpDZ057igZYfWer7S3O6iB0XcQYAgOLDOHKd2J42X8jnVJVDv+V7emnHHrUYgKZRmAkBs6jgL1KZL5Thgc55eJpnDrUANIy6MsOAQPBZPnqj6leIJuody+YsDARtGvVGQzWzUTdMYLlBOGv+ksVnYhGr4G/O7BgjBgW9KbDgIUM4tu9uZbtdoUhpWb1qi+AcaHrLA06DsP1qpbNkkWrQdR57KDLVaGz5IrwX51eyWWJYkJJ+f2f7rlCue7ENX6j37dNzKT6qUQUMOonSUiubUtN6kLWBVg2rt/cvQ4cwKLU8USPw5OK1HBRU04XpvX0WZ8QJ3/Zlacga7+/HL9fRXaX2eFJoh89oTyYDjeuBHp8tisrs4Koyi7t7uV94zVJD+vlGNLWq7mZUtPXksxwpUIuY3o9dKX6nq5AL6TO1J4lRZCvtdWfhy/ClPSOD+4uHY/nbEx9d+C9X89ChHEh+S4tEnXB+JAfELCJbQD3rd8R0kIIXfxAm4IImXmw/9CWCCtLQg/2t2W75mHA1THqcBO232s1lAeitTqDi76+7ie8RMX0AFgbE7Ak6mV2dq6OJqyOT6hIf33RbYrYJ4qwwjoiY7Fb3ZtgonRxInzirwUnbznwPU0IQIRQ7fma3r4emotjmhDS0M+59yluZHziO5ziBn7XySfNDvXR2ldwXhyeXczsJwywME3t+cXL4sxRSGSdrb3VweDSaPHbn3cfOqHf4Q0MNt3RJIbT1v50fp+9evUsH58tNe2lUK9nTC2JVuixcTW+NyTOq0iCGFTcW5pVwHdHKQA2Oo13Y2ixWPUPmvwEgwqyx95ZHmFoRgBAwRPUdv9/E7HPL4hGskPwXtTxE8TCgRFsAAAAASUVORK5CYII=');
}
@mixin error-icon {
  background-image: url('data:image/png;base64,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');
}

.custom-bar {
  width: 100%;
  .bar-name {
    font-family: AlibabaPuHuiTiR;
    font-size: 32px;
    letter-spacing: 2px;
    color: #3bf4ff;
    padding-left: 3%;
  }
  .bar-val {
    padding-left: 22px;
    font-family: AlibabaPuHuiTiB;
    font-size: 45px;
    letter-spacing: 0px;
    color: #ffffff;
    text-shadow: 0 0 13px rgba(17, 88, 231, 1);
  }
  .bar-unit {
    font-family: 'AlibabaPuHuiTiM';
    font-size: 32px;
    letter-spacing: 2px;
    color: #cae3ff;
    margin-left: 1%;
  }
}
.bar-content {
  width: 100%;
  height: 48px;
  padding: 0 19px;
  .bar-base {
    width: 80%;
    height: 100%;
    margin-right: 3%;
    background-image: url('./images/05-4.png');
    background-size: 100% 100%;
    position: relative;
    .bar-bg {
      position: absolute;
      top: 20px;
      left: 20px;
    }
    .bar-body {
      position: absolute;
      top: 20px;
      left: 20px;
    }
  }
  @for $i from 1 to 4 {
    .barBase-#{$i} {
      background-image: url('./images/05-' + $i + '.png');
    }
  }
  .bar-proportion {
    width: v-bind(proportion);
    height: 8px;
    margin-top: calc(47px / 2 - 4px);
    position: relative;
    border-radius: 3px;

    &::before {
      content: '';
      position: absolute;
      right: -23px;
      top: -21px;
      @include baseIcon;
    }
  }
}
</style>
