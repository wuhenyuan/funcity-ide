/*
 * @Author: wjh
 * @Date: 2022-07-20 18:14:20
 * @LastEditTime: 2022-10-14 10:16:04
 * @LastEditors: su
 * @Description: 用于echart的style默认配置
 * @FilePath: \longnanIOC\src\config\echartStyleConfig.js
 */
import { getAdaptionValue } from '@/utils/util';

const axisLabelStyle = {
  color: 'rgb(202,227,255)',
  fontSize: getAdaptionValue(20),
  fontFamily: 'AlibabaPuHuiTiR'
};

const legendLabelStyle = {
  color: 'rgb(255,255,255)',
  fontSize: getAdaptionValue(24),
  fontFamily: 'SourceHanSansCN-Regular'
};

const grid = {
  top: '27%',
  left: '11%',
  right: '8%',
  bottom: '5%',
  containLabel: true
};

const tooltip = {
  trigger: 'axis',
  className: 'echarts-tooltip echarts-tooltip-dark',
  axisPointer: {
    type: 'shadow'
  },
  textStyle: {
    color: '#fff'
  }
};

const getTitle = (text, otherConfig = {}) => {
  return {
    text,
    textStyle: {
      color: 'rgb(255,255,255)',
      fontSize: getAdaptionValue(30),
      fontFamily: 'AlibabaPuHuiTiR',
      fontWeight: 'normal'
    },
    top: '0%',
    left: 'center',
    ...otherConfig
  };
};
export { axisLabelStyle, legendLabelStyle, grid, getTitle, tooltip };
