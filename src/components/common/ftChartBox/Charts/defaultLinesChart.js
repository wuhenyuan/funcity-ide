import { setLinearColor, getAdaptionValue } from '@/utils/util';
import { axisLabelStyle, tooltip } from '@/config/echartStyleConfig';

const itemStyle = [
  {
    color: setLinearColor({
      xy: [1, 0, 0, 0],
      colors: {
        0: 'rgb(119,230,247)',
        1: 'rgb(23,156,241)'
      }
    })
  },
  {
    color: setLinearColor({
      xy: [1, 0, 0, 0],
      colors: {
        0: 'rgb(254,176,129)',
        1: 'rgb(254,138,129)'
      }
    })
  },
  {
    color: setLinearColor({
      xy: [1, 0, 0, 0],
      colors: {
        0: 'rgb(51,239,153)',
        1: 'rgb(26,164,78)'
      }
    })
  },
  {
    color: setLinearColor({
      xy: [1, 0, 0, 0],
      colors: {
        0: 'rgb(197, 38, 25)',
        1: 'rgb(26,164,78)'
      }
    })
  }
];
const gradientBarAndLineChart = (optionData, otherData = {}) => {
  // const { orient = 'vertical' } = otherData;
  const data = optionData.map((item) => item.data);
  const xAxisData = data[0].map((item) => item.name);
  const seriesData = optionData.map((item, index) => {
    return {
      name: item.name,
      type: item.type,
      barWidth: getAdaptionValue(25),
      label: {
        show: false
      },
      symbol: 'emptyCircle',
      symbolSize: getAdaptionValue(20),
      itemStyle: itemStyle[optionData[0].color || index],
      data: item.data
    };
  });
  return {
    tooltip: {
      ...tooltip,
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {
      show: !optionData[0]?.ylabel,
      top: '0%',
      itemWidth: getAdaptionValue(28),
      itemHeight: getAdaptionValue(19),
      orient: otherData?.orient || 'vertical',
      textStyle: {
        rich: {
          name: {
            fontFamily: 'AlibabaPuHuiTiR',
            fontSize: getAdaptionValue(36),
            color: '#fff',
            lineHeight: getAdaptionValue(30),
            width: getAdaptionValue(optionData[0].name.length * 36 + 50)
          },
          value: {
            fontFamily: 'AlibabaPuHuiTiB',
            fontSize: getAdaptionValue(40),
            color: 'rgb(42,222,255)',
            width: getAdaptionValue(230)
          }
        }
      },
      formatter: (params) => {
        let html = '';
        optionData.forEach((item) => {
          if (item.name === params && item.percent !== '') {
            html = `{name|${params}} {value|${item.value}${item.unit}} {name|同比增速} {value|${item.percent}%}`;
          } else if (item.name === params) {
            html = `{name|${params}} {value|${item.value}${item.unit}} `;
          }
        });
        return html;
      }
    },
    grid: {
      top: optionData[0]?.ylabel ? '10%' : '25%',
      left: '3%',
      right: '4%',
      bottom: '5%',
      containLabel: true
    },
    yAxis: [
      {
        type: 'value',
        axisLabel: {
          ...axisLabelStyle,
          color: 'rgb(127,164,189)',
          fontSize: getAdaptionValue(24),
          formatter: (params) => `${params}${optionData[0]?.ylabel || ''}`
        },
        splitLine: {
          show: true,
          lineStyle: {
            color: 'rgba(202, 220, 254, 0.2)'
          }
        }
      }
    ],
    xAxis: {
      type: 'category',
      nameLocation: 'end',
      nameTextStyle: {
        color: '#cadcfe',
        fontSize: getAdaptionValue(20),
        verticalAlign: 'top',
        align: 'right',
        padding: [getAdaptionValue(10), getAdaptionValue(20), 0, 0]
      },
      axisTick: { show: false },
      axisLabel: {
        color: '#cadcfe',
        fontSize: getAdaptionValue(24)
      },
      data: xAxisData
    },
    series: seriesData
  };
};

export default gradientBarAndLineChart;
