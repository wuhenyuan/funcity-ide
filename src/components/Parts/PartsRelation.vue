<template>
  <div class="parts-relation">
    <div ref="chartDomRef" :class="['chart-canvas', chartData.icon]"></div>
  </div>
</template>
<script>
import { defineComponent, ref, watch, onMounted } from 'vue';
import * as echarts from 'echarts';
import { debounce, cloneDeep } from 'lodash';
import { nowSize } from '@/utils/util';

export default defineComponent({
  name: 'PartsRelation',
  props: {
    chartData: {
      type: Object,
      default: () => {
        return {
          data: [
            { name: '深圳-宝安区', value: 2, align: 'left' },
            { name: '深圳-福田区', value: 1, align: 'left' },
            { name: '惠州-惠城区', value: 1, align: 'left' },
            { name: '东莞', value: 2, align: 'left' },
            { name: '珠海-斗门区', value: 1, align: 'left' },
            { name: '佛山-顺德区', value: 3, align: 'left' },
            { name: '深圳-龙岗区', value: 1, align: 'left' },
            { name: '广州-黄埔区', value: 1, align: 'left' },
            { name: '深圳市南山区', value: 1 },
            { name: '深圳市龙岗区s', value: 3 },
            { name: '珠海市香洲区', value: 1 },
            { name: '中山市', value: 1 },
            { name: '广州市越秀区', value: 2 },
            { name: '东莞市s', value: 1 }
          ],
          links: [
            { source: '深圳-宝安区', target: '深圳-南山区', value: 14820 },
            { source: '深圳-福田区', target: '深圳-龙岗区s', value: 5719 },
            { source: '惠州-惠城区', target: '深圳-龙岗区s', value: 4189 },
            { source: '东莞', target: '深圳-南山区', value: 4170 },
            { source: '珠海-斗门区', target: '珠海-香洲区', value: 3195 },
            { source: '东莞', target: '广州-越秀区', value: 3153 },
            { source: '佛山-顺德区', target: '中山', value: 2722 },
            { source: '深圳-龙岗区', target: '深圳-龙岗区s', value: 2717 },
            { source: '广州-黄埔区', target: '广州-越秀区', value: 2579 },
            { source: '深圳-宝安区', target: '东莞s', value: 2203 }
          ]
        };
      }
    }
  },
  setup(props) {
    let chartDom = null;
    const chartDomRef = ref(null);
    const colorList = ref([
      '#91cc75',
      '#fac858',
      '#fc8452',
      '#ee6666',
      '#ea7ccc',
      '#5470c6',
      '#159ede',
      '#7eda91',
      '#2af1e7',
      '#9feeff'
    ]);
    const options = ref({
      series: [
        {
          name: 'test',
          type: 'sankey',
          layout: 'none',
          left: nowSize(120),
          right: nowSize(120),
          focusNodeAdjacency: 'allEdges',
          draggable: false,
          label: {
            color: '#d1d1d1',
            fontSize: nowSize(19),
            formatter: (params) => {
              return `${params.name.replace(/(s)/g, '')}`;
            }
          },
          itemStyle: {
            color: 'rgba(137,180,252,1)'
          },
          data: [],
          links: []
        }
      ]
    });

    const createChart = () => {
      if (chartDomRef.value) {
        chartDom = echarts.init(chartDomRef.value);
        // console.log(options.value);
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
        options.value.series[0].data = seriesData.data.map((c, i) => {
          return {
            ...c,
            label: {
              position: c.align || 'right'
            },
            itemStyle: {
              color: colorList.value[i] ? colorList.value[i] : '#89b4fc'
            }
          };
        });
        options.value.series[0].links = seriesData.links.map((c) => {
          return {
            ...c,
            lineStyle: {
              color: 'source',
              opacity: 0.5
            }
          };
        });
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
      colorList
    };
  }
});
</script>
<style lang="scss" scoped>
.parts-relation {
  flex: 1;
  width: calc(100% - 10px);
  height: calc(100% - 0px);
  margin: 0px 5px 0px 5px;
  overflow: hidden;
  .chart-canvas {
    width: 100%;
    height: 100%;
    position: relative;
  }
}
</style>
