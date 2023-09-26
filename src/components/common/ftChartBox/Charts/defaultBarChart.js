import { getAdaptionValue, setLinearColor } from '@/utils/util';
import { defaultConfig } from './defaultConfig';

const { toopTipBg1 } = defaultConfig;
const defaultBarChart = (data, infos) => {
  const textStyle = (fontSize) => {
    return {
      // 图例文字样式
      color: '#d7eefe',
      fontSize: getAdaptionValue(fontSize || 16),
      fontFamily: 'AlibabaPuHuiTiR'
    };
  };

  return {
    title: {
      text: infos?.title || '',
      left: 'center',
      textStyle: {
        color: '#fff',
        fontFamily: 'YouSheBiaoTiHei',
        fontSize: getAdaptionValue(20),
        fontWeight: 'normal'
      }
    },
    legend: { show: false },
    grid: { top: '20%', right: '5%', bottom: '15%', left: '10%' },
    tooltip: {
      show: true,
      trigger: 'axis',
      position(pointer, obj, dom, rect, size) {
        let limitVal = getAdaptionValue(110);
        const heightVal = pointer[1] - size.contentSize[1] - 20;
        if (dom.clientWidth > limitVal) {
          limitVal = window.innerWidth - dom.clientWidth;
        }
        const screenWidth = document.body.clientWidth;
        if (screenWidth - pointer[0] < dom.clientWidth / 2 + 10) {
          return [pointer[0] - limitVal, heightVal];
        }
        if (pointer[0] > dom.clientWidth / 2 + 10) {
          return [pointer[0] - limitVal / 2, heightVal];
        }
        return [pointer[0], heightVal];
      },
      extraCssText: `background-image:url(${toopTipBg1});background-size:100% 100%;background-repeat: no-repeat;background-position: 0 center ;background-color:transparent;width:${getAdaptionValue(
        110
      )}px;height:${getAdaptionValue(50)}px;padding:${getAdaptionValue(5)}px ${getAdaptionValue(
        20
      )}px;line-height:${getAdaptionValue(15)}px;border:none;text-align:center;`,
      formatter: (res) => {
        let html = `<div style="text-align:center;">`;
        res.forEach((item) => {
          html += `<span style='font-size:${getAdaptionValue(
            14
          )}px;font-family:YouSheBiaoTiHei;color:#fff;'>
          ${infos?.tooltip ? infos?.tooltip[item.dataIndex] : ''}<span><br/>
          <span style="color:#7ecaff;font-size:${getAdaptionValue(
            18
          )}px;font-family:YouSheBiaoTiHei;color:#fff;padding-bottom:${getAdaptionValue(10)}px;">
          ${item.value}</span><span class="font-size:${getAdaptionValue(
            16
          )}px;font-family:AlibabaPuHuiTiR;padding-left:${getAdaptionValue(10)}px;">${
            infos?.yAxisName || ''
          }</span><br/> `;
        });
        html += '</div>';
        return html;
      },
      axisPointer: {
        type: 'none'
      }
    },
    xAxis: {
      type: 'category',
      data: infos?.xData,
      axisTick: {
        show: false
      },
      axisLabel: {
        inside: false,
        interval: infos?.xData.length > 7 ? 2 : 0,
        color: '#7fa4bd',
        fontFamily: 'AlibabaPuHuiTiR',
        fontSize: getAdaptionValue(14)
      },
      axisLine: {
        symbol: 'none',
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.2)'
        }
      }
    },
    yAxis: {
      name: infos?.yAxisName || '万元',
      min: 0,
      type: 'value',
      nameTextStyle: {
        ...textStyle(14),
        verticalAlign: 'top', // top名称显示在坐标轴外，bottom显示在坐标轴内部
        padding: [-getAdaptionValue(10), getAdaptionValue(60), 0, 0]
      },
      //   interval,
      //   splitNumber: 5, // 设置坐标轴的分割段数
      axisLine: {
        show: false
      },
      axisTick: {
        show: false
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: 'rgba(176,193,206,0.2)',
          width: 1,
          type: 'solid'
        }
      },
      axisLabel: {
        inside: false,
        ...textStyle(14)
      }
    },
    series: [
      {
        type: 'bar',
        data,
        yAxisIndex: 0, // 在单个图表实例中存在多个y轴的时候有用
        barWidth: getAdaptionValue(12),
        itemStyle: {
          borderRadius: [getAdaptionValue(5), getAdaptionValue(5), 0, 0],
          // 区域填充渐变颜色
          color: setLinearColor({
            xy: [0, 0, 0, 1],
            colors: { 0: '#33efec', 0.5: '#1da6f5', 1: 'rgba(74, 233, 252, 0)' }
          })
        }
      }
    ]
  };
};
export default defaultBarChart;
