<!--
 * @Author: Su
 * @Date: 2022-08-22 15:22:22
 * @LastEditTime: 2022-09-16 11:28:04
 * @LastEditors: su
 * @Description: 自定义柱状图---css
 * @FilePath: \DanLing-IOC\src\components\customBar\ftBar-2\index.vue
-->
<template>
  <div class="custom-bar flex flex-align-center">
    <div class="bar-name SourceHanSansCN-R fs-30">{{ barData.name }}</div>
    <div class="bar-content">
      <div class="bar-base">
        <div :class="`bar-proportion bar-${barData.type || 'default'}`"></div>
      </div>
    </div>
    <span class="fs-40 AlibabaPuHuiTiB bar-val">{{ barData.value }}</span>
    <span class="fs-32 AlibabaPuHuiTiR bar-unit">{{ barData.unit }}</span>
    <span
      v-if="state"
      :class="`fs-22 iconfont icon-${barData.value >= 0 ? 'shangsheng' : 'xiajiang'}`"
    ></span>
  </div>
</template>

<script setup>
import { defineProps, onMounted, ref, watch } from 'vue';

const props = defineProps({
  data: { type: Object, default: () => {} },
  state: { type: Boolean, default: false }
});

const barData = ref(props.data);

const proportion = ref(0);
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
.bar-name {
  margin-right: 17px;
  letter-spacing: 1.5px;
}
.bar-val {
  padding-left: 22px;
}
.bar-unit {
  color: #cae3ff;
  padding: 14px;
}
.bar-content {
  width: 287px;
  height: 47px;
  padding: 0 19px;
  background-color: rgba(0, 136, 255, 0.15);
  border-radius: 14px;
  .bar-base {
    background: rgba(0, 0, 0, 0.3);
    border-radius: 3px;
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
.icon-shangsheng {
  color: #2cfe9e;
}
.icon-xiajiang {
  color: #dd4646;
}
.bar-warning {
  background-image: linear-gradient(90deg, rgba(252, 199, 143, 0) 0%, #fcc78f 100%);
  &::before {
    @include warning-icon;
  }
}
.bar-error {
  background-image: linear-gradient(90deg, rgba(254, 75, 120, 0) 0%, #fe4b79 100%);
  &::before {
    @include error-icon;
  }
}
</style>
