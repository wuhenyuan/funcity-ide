<template>
  <div class="parts-circle">
    <div ref="chartDomRef" :class="['chart-canvas', chartData.icon]"></div>
  </div>
</template>
<script>
import { defineComponent, ref, watch, onMounted } from 'vue';
import * as echarts from 'echarts';
import { debounce, cloneDeep } from 'lodash';
import { nowSize } from '@/utils/util';

export default defineComponent({
  name: 'PartsCircle',
  props: {
    chartData: {
      type: Object,
      default: () => {
        return {
          name: '幼儿园步行5分钟覆盖率',
          value: '44.3',
          icon: 'kindergarten'
        };
      }
    }
  },
  setup(props) {
    let chartDom = null;
    const chartDomRef = ref(null);
    const options = ref({
      legend: { show: false },
      animationDelay: 100,
      animationDuration: 1000 * 5,
      polar: {
        radius: ['80%', '90%'],
        center: ['50%', '50%']
      },
      angleAxis: {
        max: 100,
        show: false,
        startAngle: 90
      },
      radiusAxis: {
        type: 'category',
        show: true,
        axisLabel: {
          show: false
        },
        axisLine: {
          show: false
        },
        axisTick: {
          show: false
        }
      },
      title: {
        text: '',
        subtext: '%',
        left: 'center',
        top: 'center',
        itemGap: 0,
        textStyle: {
          color: '#ffffff',
          fontSize: nowSize(48),
          fontFamily: 'DIN-Bold'
        },
        subtextStyle: {
          color: '#d1d1d1',
          fontSize: nowSize(24),
          fontFamily: 'DIN-Bold'
        }
      },
      series: [
        {
          name: 'test',
          type: 'bar',
          roundCap: true,
          coordinateSystem: 'polar',
          showBackground: true,
          backgroundStyle: {
            color: '#064377'
          },
          hoverOffset: 0,
          label: {
            show: false
          },
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: '#4dadfe'
              },
              {
                offset: 1,
                color: '#21f8fe'
              }
            ]),
            shadowColor: 'rgba(0,137,255,1.0)',
            shadowBlur: 20
          },
          data: []
        }
      ]
    });

    const createChart = () => {
      if (chartDomRef.value) {
        chartDom = echarts.init(chartDomRef.value);
        chartDom.setOption(options.value);
      }
    };

    const debounceRerender = debounce(() => {
      if (chartDom) {
        chartDom.dispose();
        chartDom = null;
      }
      createChart();
    }, 200);

    watch(
      [() => props.chartData],
      (data) => {
        const seriesData = cloneDeep(data[0]);
        options.value.title.text = seriesData.value;
        options.value.series[0].data = [seriesData.value];
        debounceRerender();
      },
      { deep: true, immediate: true }
    );

    onMounted(() => {
      // 增加自适应
      window.addEventListener('resize', () => {
        debounceRerender();
      });
    });

    return {
      chartDomRef,
      options
    };
  }
});
</script>
<style lang="scss" scoped>
.parts-circle {
  flex: 1;
  width: calc(100% - 10px);
  height: calc(100% - 10px);
  margin: 5px 5px;
  overflow: hidden;
  .chart-canvas {
    width: 100%;
    height: 100%;
    position: relative;
    &::before,
    &::after {
      content: '';
      width: 100%;
      height: 100%;
      background: url('../../assets/images/service/Circles_4.png') no-repeat;
      background-size: contain;
      background-position: -1px 1px;
      position: absolute;
      top: 0;
      left: 0;
      z-index: 0;
    }
    &::after {
      width: 80%;
      height: 80%;
      background-image: url('../../assets/images/service/kindergarten.png');
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      z-index: -1;
    }
    &.kindergarten::after {
      background-image: url('../../assets/images/service/kindergarten.png');
    }
    &.primary-school::after {
      background-image: url('../../assets/images/service/primary-school.png');
    }
    &.middle-school::after {
      background-image: url('../../assets/images/service/middle-school.png');
    }
    &.hospital::after {
      background-image: url('../../assets/images/service/hospital.png');
    }
    &.library::after {
      background-image: url('../../assets/images/service/library.png');
    }
    &.sport::after {
      background-image: url('../../assets/images/service/sport.png');
    }
    &.supermarket::after {
      background-image: url('../../assets/images/service/supermarket.png');
    }
  }
}
</style>
