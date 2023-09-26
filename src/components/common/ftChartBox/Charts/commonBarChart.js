/*
 * @Author: Su
 * @Date: 2021-11-18 16:46:12
 * @LastEditTime: 2022-08-12 16:57:02
 * @LastEditors: su
 * @Description:
 * @FilePath: \nanhai_constructionIOC\src\components\Charts\commonBarChart.js
 */
import { setLinearColor, getAdaptionValue, getIndexMAx } from '@/utils/util';
import { defaultConfig } from './defaultConfig';

const defaultColor = '#7fa4bd';
const commonBarChart = (optionData, otherData) => {
  const { color, xAxisName, yAxisName } = otherData;
  const chartData = optionData || [];
  let commonColor = '';
  if (color === 'blue') {
    commonColor = setLinearColor({
      xy: [0, 0, 0, 1],
      colors: { 0: 'rgb(0,255,241)', 0.37: 'rgb(23,203,246)', 1: 'rgba(62,112,255,0)' }
    });
  } else if (color === 'green') {
    commonColor = setLinearColor({
      xy: [0, 0, 0, 1],
      colors: { 0: 'rgb(86,219,158)', 1: 'rgba(86,219,158,0)' }
    });
  }
  const indexType = getIndexMAx(chartData, 'value');
  const data = chartData;
  let lightIndex = 0;
  lightIndex = otherData.light === 'max' ? indexType.maxIndex : indexType.minIndex;

  data[lightIndex].itemStyle = {
    color: setLinearColor({
      xy: [0, 0, 0, 1],
      colors: { 0: 'rgb(254,176,129)', 1: 'rgba(254,138,129,0)' }
    })
  };
  // const left = getAdaptionValue(String(indexType.maxNum).length * 20);
  return {
    tooltip: {
      position(pointer, obj, dom, rect, size) {
        return defaultConfig.tooltipPostion1(pointer, obj, dom, rect, size);
      },
      show: true,
      trigger: 'axis',
      extraCssText: defaultConfig.extraCssText,
      formatter: (matter) => {
        const res = matter.constructor === Object ? [matter] : matter;
        let html = `<div style="text-align:center;line-height:${getAdaptionValue(40)}px;">`;
        res.forEach((item) => {
          html += `<span style="color:#7ecaff;fontSize:${getAdaptionValue(
            18
          )}px;font-family:YouSheBiaoTiHei;color:#fff;padding-bottom:${getAdaptionValue(10)}px;">${
            item.value
          }</span><span class="font-size:${getAdaptionValue(
            14
          )}px;font-family:AlibabaPuHuiTiR;padding-left:${getAdaptionValue(10)}px;">${
            item.data.unit || ''
          }</span><br/> `;
        });
        html += '</div>';
        return html;
      },
      axisPointer: {
        type: 'none'
      }
    },
    grid: {
      top: otherData.top || '10%',
      // left: otherData.left || left < 20 ? 20 : left,
      left: 0,
      right: '2%',
      bottom: '10%',
      containLabel: true
    },
    dataZoom: [],
    xAxis: {
      name: xAxisName || '',
      nameTextStyle: {
        ...defaultConfig.textStyle(16),
        align: 'left',
        verticalAlign: 'top',
        padding: [0, getAdaptionValue(10)],
        lineHeight: getAdaptionValue(44)
      },
      nameLocation: 'end',
      nameGap: -getAdaptionValue(20),
      data: data.map((item) => {
        return {
          value: item.name
        };
      }),
      axisLine: {
        show: true,
        lineStyle: {
          color: defaultColor,
          opacity: 0.5
        }
      },
      axisLabel: {
        color: defaultColor,
        fontFamily: 'AlibabaPuHuiTiR',
        fontSize: getAdaptionValue(16),
        interval: 0
      },
      axisTick: {
        show: false
      }
    },
    yAxis: {
      // max: Math.round(Math.max(...data.map((item) => item.value))) * 1.5,
      // minInterval: 1,
      splitNumber: 5,
      boundaryGap: [0, 0.1],
      name: yAxisName || '',
      nameTextStyle: {
        ...defaultConfig.textStyle(16),
        align: 'right',
        verticalAlign: 'top',
        padding: [0, getAdaptionValue(12), getAdaptionValue(10), 0],
        lineHeight: getAdaptionValue(15)
      },
      nameLocation: 'end',
      axisLabel: {
        show: otherData?.yAxisLabel || false,
        color: defaultColor,
        fontSize: getAdaptionValue(19),
        fontFamily: 'AlibabaPuHuiTiR',
        interval: 0
      },
      axisLine: {
        show: false,
        lineStyle: {
          color: defaultColor
        }
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: 'rgb(164,169,172)',
          opacity: '0.2'
        }
      },
      axisTick: {
        show: true,
        length: 0
      }
    },
    series: [
      // 顶部
      {
        type: 'pictorialBar',
        symbol: 'rect',
        symbolSize: [getAdaptionValue(22), getAdaptionValue(5)],
        symbolOffset: [0, getAdaptionValue(-8)],
        zlevel: 4,
        tooltip: {
          show: false
        },
        itemStyle: {
          color: '#ffffff',
          shadowBlur: getAdaptionValue(20),
          shadowColor: 'rgba(0, 214, 255, 1)'
        },
        data: data.map((item) => {
          return {
            value: item.value,
            symbolPosition: 'end'
          };
        })
      },
      {
        type: 'bar',
        barWidth: getAdaptionValue(18),
        itemStyle: {
          color: commonColor
        },
        label: {
          show: false,
          position: 'top',
          textShadowColor: 'transparent',
          color: '#fff',
          formatter: (item) => {
            return `${item.value}${item.data.unit}`;
          },
          width: getAdaptionValue(91),
          height: getAdaptionValue(40),
          lineHeight: getAdaptionValue(40)
        },
        data
      },
      // 分割线
      {
        z: 20,
        type: 'pictorialBar',
        symbol: 'rect',
        symbolRepeat: 'true',
        symbolMargin: '160%',
        symbolClip: true,
        symbolSize: [getAdaptionValue(18), getAdaptionValue(3)],
        itemStyle: {
          color: 'rgba(4,18,40,0.8)'
        },
        data: data.map((pictoria) => {
          return { name: pictoria.name, value: pictoria.value };
        }),
        tooltip: {
          show: false
        }
      }
    ],
    animationDelay: (idx) => {
      // eslint-disable-next-line no-param-reassign
      idx += 0.5;
      // 越往后的数据延迟越大
      return idx * 100;
    },
    animationEasing: 'linear'
  };
};
export default commonBarChart;
