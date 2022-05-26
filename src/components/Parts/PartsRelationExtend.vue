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
  name: 'PartsRelationExtend',
  props: {
    chartData: {
      type: Object,
      default: () => {
        return {
          data: [
            { name: '科学研究和技术服务业', value: 6 },
            { name: '批发和零售业', value: 6 },
            { name: '电力、热力、燃气及水生产和供应业', value: 4 },
            { name: '租赁和商务服务业', value: 4 },
            { name: '建筑业', value: 3 },
            { name: '制造业', value: 3 },
            { name: '文化、体育和娱乐业', value: 1 },
            { name: '信息传输、软件和信息技术服务业', value: 1 }
          ],
          links: [
            { source: '科学研究和技术服务业', target: '制造业', value: 11066 },
            { source: '批发和零售业', target: '制造业', value: 6903 },
            { source: '电力、热力、燃气及水生产和供应业', target: '批发和零售业', value: 6696 },
            { source: '批发和零售业', target: '科学研究和技术服务业', value: 5129 },
            {
              source: '电力、热力、燃气及水生产和供应业',
              target: '科学研究和技术服务业',
              value: 4747
            },
            { source: '电力、热力、燃气及水生产和供应业', target: '租赁和商务服务业', value: 4111 },
            { source: '租赁和商务服务业', target: '制造业', value: 2913 },
            { source: '批发和零售业', target: '文化、体育和娱乐业', value: 2328 },
            { source: '批发和零售业', target: '租赁和商务服务业', value: 2300 },
            { source: '建筑业', target: '科学研究和技术服务业', value: 1783 },
            { source: '建筑业', target: '批发和零售业', value: 1645 },
            { source: '租赁和商务服务业', target: '科学研究和技术服务业', value: 965 },
            { source: '电力、热力、燃气及水生产和供应业', target: '建筑业', value: 689 },
            { source: '信息传输、软件和信息技术服务业', target: '科学研究和技术服务业', value: 541 }
          ]
        };
      }
    },
    ratio: {
      type: Number,
      default: () => 0.01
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
          type: 'graph',
          layout: 'circular',
          center: ['50%', '50%'],
          circular: {
            rotateLabel: false
          },
          focusNodeAdjacency: true,
          label: {
            color: '#d1d1d1',
            fontSize: nowSize(20),
            position: 'top',
            formatter: (params) => {
              return `${params.name}`;
            }
          },
          itemStyle: {
            color: '#89b4fc'
          },
          lineStyle: {
            curveness: 0.2
          },
          data: [],
          links: []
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
        options.value.series[0].data = seriesData.data.map((c, i) => {
          return {
            ...c,
            symbolSize: c.value * 5,
            label: {
              show: true,
              position: c.align || 'right',
              distance: c.distance || 5,
              offset: c.offset || [0, 0]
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
              opacity: 0.5,
              width: c.value * props.ratio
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
  width: calc(100% - 2px);
  height: calc(100% - 2px);
  margin: 1px 1px;
  overflow: hidden;
  .chart-canvas {
    width: 100%;
    height: 100%;
    position: relative;
  }
}
</style>
