<template>
  <div class="parts-ranking">
    <div ref="chartDomRef" class="chart-canvas"></div>
  </div>
</template>
<script>
import { defineComponent, ref, watch, onMounted } from 'vue';
import * as echarts from 'echarts';
import { debounce, cloneDeep } from 'lodash';
import { nowSize } from '@/utils/util';

export default defineComponent({
  name: 'PartsRanking',
  props: {
    chartData: {
      type: Array,
      default: () => [
        { name: '天河区', value: 150 },
        { name: '海珠区', value: 130 },
        { name: '荔湾区', value: 120 },
        { name: '黄浦区', value: 110 },
        { name: '番禺区', value: 110 },
        { name: '从化区', value: 90 },
        { name: '增城区', value: 85 },
        { name: '南沙区', value: 80 },
        { name: 'A区', value: 75 },
        { name: 'B区', value: 70 }
      ]
    },
    colorType: {
      type: String,
      default: () => 'linear'
    }
  },
  setup(props) {
    const defaultData = ref([
      [5.5, 260, 90],
      [2.5, 350, 80],
      [3.7, 130, 70],
      [7.5, 380, 60],
      [1.5, 100, 58],
      [8.5, 200, 56],
      [7.0, 110, 54],
      [1.0, 350, 52],
      [0, 200, 50],
      [10, 300, 48]
    ]);
    const colorList = ref({
      linear: [
        ['rgba(22,137,226,0.5)', 'rgba(61,231,251,0.5)'],
        ['rgba(62,236,252,0.25)', 'rgba(62,236,252,0.25)'],
        ['rgba(234,178,32,0.25)', 'rgba(250,241,93,0.25)'],
        ['rgba(137,181,252,0.35)', 'rgba(62,67,244,0.35)'],
        ['rgba(137,181,252,0.35)', 'rgba(62,67,244,0.35)']
      ],
      radial: [
        ['rgba(0,0,0,0)', 'rgba(22,137,226,0.5)'],
        ['rgba(0,0,0,0)', 'rgba(13,241,147,0.5)'],
        ['rgba(0,0,0,0)', 'rgba(234,178,32,0.5)'],
        ['rgba(0,0,0,0)', 'rgba(137,180,252,0.5)'],
        ['rgba(0,0,0,0)', 'rgba(137,180,252,0.35)']
      ]
    });
    let chartDom = null;
    const chartDomRef = ref(null);
    const options = ref({
      legend: { show: false },
      grid: {
        top: '2.5%',
        left: '5%',
        right: '5%',
        bottom: '2.5%'
      },
      xAxis: {
        axisLine: { show: false },
        axisLabel: { show: false },
        axisTick: { show: false },
        splitLine: { show: false }
      },
      yAxis: {
        max: 500,
        axisLine: { show: false },
        axisLabel: { show: false },
        axisTick: { show: false },
        splitLine: { show: false }
      },
      series: [
        {
          name: 'Top Ten',
          type: 'effectScatter',
          showEffectOn: 'emphasis',
          rippleEffect: {
            number: 3,
            period: 5,
            scale: 1.5
          },
          symbolSize: (params) => {
            return nowSize(params[2] * 1.5);
          },
          label: {
            show: true,
            rich: {
              top: {
                fontFamily: 'DIN-Bold',
                color: '#ffffff',
                align: 'center',
                padding: [2, 0, 10, 0]
              },
              name: {
                fontFamily: 'AlibabaPuHuiTiM',
                color: '#3ce9ff',
                align: 'center'
              },
              value: {
                fontFamily: 'AlibabaPuHuiTiM',
                color: '#ffffff',
                align: 'center',
                padding: [2, 0, 2, 0]
              }
            }
          },
          emphasis: {
            label: { show: false }
          },
          itemStyle: {
            shadowBlur: 10,
            shadowColor: 'rgba(120, 36, 50, 0)',
            borderWidth: 2,
            borderColor: '#174f5f'
          },
          data: []
        },
        {
          name: 'Top Ten 1',
          type: 'effectScatter',
          showEffectOn: 'render',
          rippleEffect: {
            number: 3,
            period: 5,
            scale: 1.5
          },
          symbolSize: (params) => {
            return nowSize(params[2] * 1.5);
          },
          label: {
            show: true,
            rich: {
              top: {
                fontFamily: 'DIN-Bold',
                color: '#ffffff',
                align: 'center',
                padding: [2, 0, 10, 0]
              },
              name: {
                fontFamily: 'AlibabaPuHuiTiR',
                color: '#3ce9ff',
                align: 'center'
              },
              value: {
                fontFamily: 'AlibabaPuHuiTiR',
                color: '#ffffff',
                align: 'center',
                padding: [2, 0, 2, 0]
              }
            }
          },
          emphasis: {
            label: { show: false }
          },
          itemStyle: {
            shadowBlur: 10,
            shadowColor: 'rgba(120, 36, 50, 0)',
            borderWidth: 2,
            borderColor: '#174f5f'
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
        const seriesData = cloneDeep(defaultData.value);
        data[0].forEach((current, i) => {
          seriesData[i].push(current.name, current.value);
        });
        for (let i = 0; i < options.value.series.length; i += 1) {
          options.value.series[i].data = seriesData.map((c, k) => {
            const visible = !!(k < 3 || i === 0);
            const borderColor = 'rgba(59, 147, 203, 0.23)';
            let colorGradient = colorList.value[props.colorType][4];
            if (k < 4) colorGradient = colorList.value[props.colorType][k];
            const color =
              props.colorType === 'linear'
                ? new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    {
                      offset: 0,
                      color: colorGradient[0]
                    },
                    {
                      offset: 1,
                      color: colorGradient[1]
                    }
                  ])
                : new echarts.graphic.RadialGradient(0.5, 0.5, 0.5, [
                    {
                      offset: 0.25,
                      color: colorGradient[0]
                    },
                    {
                      offset: 1,
                      color: colorGradient[1]
                    }
                  ]);
            return {
              name: c[3],
              value: c,
              symbol: visible ? 'circle' : 'none',
              label: {
                formatter: [`{top|TOP${k + 1}}`, `{name|${c[3]}}`, `{value|${c[4] || ''}}`].join(
                  '\n'
                ),
                align: 'center',
                verticalAlign: 'middle',
                offset: c[4] ? [0, 0] : [0, nowSize(5)],
                rich: {
                  top: {
                    fontSize: nowSize(32) - k
                  },
                  name: {
                    fontSize: nowSize(26) - k > 10 ? nowSize(26) - k : 10
                  },
                  value: {
                    fontSize: nowSize(24) - k > 8 ? nowSize(24) - k : 8
                  }
                }
              },
              itemStyle: {
                color,
                borderColor
              }
            };
          });
        }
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
      options,
      defaultData,
      colorList
    };
  }
});
</script>
<style lang="scss" scoped>
.parts-ranking {
  margin-top: 20px !important;
  flex: 1;
  width: calc(100% - 10px);
  height: calc(100% - 10px);
  margin: 5px 5px;
  overflow: hidden;
  .chart-canvas {
    width: 100%;
    height: 100%;
  }
}
</style>
