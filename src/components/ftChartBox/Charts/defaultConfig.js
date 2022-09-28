/*
 * @Author: Su
 * @Date: 2022-06-23 10:19:55
 * @LastEditTime: 2022-09-28 14:51:05
 * @LastEditors: su
 * @Description:
 * @FilePath: \vue3_vite_template\src\components\ftChartBox\Charts\defaultConfig.js
 */
import { getAdaptionValue } from '@/utils/util';

export const toopTipBg1 = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFsAAAAnCAMAAABXCMQRAAAAP1BMVEUA1v8AAAAAwPkAv/kAwPkAwPoAwfoAw/oAzv0Av/kA0v4Av/kAv/kAwPkAwPkAv/kAv/kAyfwAv/kAv/kAv/klqU/DAAAAFHRSTlNNAOci7tK3kGhhVykN5OKvn35LA9oz3AkAAABgSURBVEjH7cw5DoAwDERRG7In7Ln/WYkQEu1QuJvfuPE86XZJF6to06ZNmzZt2rRp036j/dkTWngWB/zfZUarPg46uRNeiMJVl6QsWeFE8fJafFQ1sXV34RrHxG5b0x/dIjAQPF4xGLkAAAAASUVORK5CYII=`;
// echarts 常用属性
export const defaultConfig = {
  defaultColor: '#7fa4bd',
  extraCssText: `background-image:url(${toopTipBg1});background-repeat: no-repeat;background-position: 0 center ;background-color:transparent;min-width:${getAdaptionValue(
    90
  )}px;height:${getAdaptionValue(40)}px;background-size:contain;border:none;padding:0;`,
  financialLinearColor: [
    {
      colorStops: [
        {
          offset: 0,
          color: '#fbc57c' // 0% 处的颜色
        },
        {
          offset: 0.28,
          color: '#fdd493' // 0% 处的颜色
        },
        {
          offset: 1,
          color: '#ffe3a9' // 100% 处的颜色
        }
      ]
    },
    {
      colorStops: [
        {
          offset: 0,
          color: '#33efeb' // 0% 处的颜色
        },
        {
          offset: 1,
          color: '#3dc1ff' // 100% 处的颜色
        }
      ]
    }
  ],
  textStyle: (fontSize) => {
    return {
      // 文字样式
      color: '#7fa4bd',
      fontSize: getAdaptionValue(fontSize || 16),
      fontFamily: 'AlibabaPuHuiTiR'
    };
  },
  tooltipPostion1: (pointer, obj, dom, rect, size) => {
    let limitVal = getAdaptionValue(95);
    const heightVal = pointer[1] - size.contentSize[1] - 20;
    if (dom.clientWidth > limitVal) {
      limitVal = window.innerWidth - dom.clientWidth;
    }
    const screenWidth = document.body.clientWidth;

    if (screenWidth - pointer[0] < dom.clientWidth / 2 + 10) {
      return [pointer[0] - limitVal, heightVal];
    }
    if (pointer[0] > dom.clientWidth / 2 + 10) {
      let l = pointer[0] - limitVal / 2;
      if (l < 0) l = limitVal + 20;
      return [l, heightVal];
    }
    return [pointer[0], heightVal];
  }
};
