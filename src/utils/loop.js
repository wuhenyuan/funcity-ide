/* eslint-disable prefer-destructuring */
/**
 * echarts tooltip轮播
 * @param chart ECharts实例
 * @param chartOption echarts的配置信息
 * @param options object 选项 tooltip弹出轮播或legend轮播
 * {
 *  interval    轮播时间间隔，单位毫秒，默认为3000
 *              true表示循环所有series的tooltip，false则显示指定seriesIndex的tooltip
 *  seriesIndex 默认为0，指定某个系列（option中的series索引）循环显示tooltip，
 *              当loopSeries为true时，从seriesIndex系列开始执行。
 * }
 * @returns {{clearLoop: clearLoop}|undefined}
 */
function clearIntervalScroll(myChart, params, scrollType = 'tooltip') {
  if (scrollType === 'tooltip') {
    myChart.dispatchAction({
      type: 'downplay',
      seriesIndex: 0
    });
    myChart.dispatchAction({
      type: 'highlight',
      seriesIndex: 0,
      dataIndex: params
    });
    myChart.dispatchAction({
      type: 'showTip',
      seriesIndex: 0,
      dataIndex: params
    });
  } else if (scrollType === 'legend') {
    myChart.dispatchAction({
      type: 'legendScroll',
      scrollDataIndex: params === 0 ? 1 : params
    });
  }
}
function autoHover(myChart, option, newNum, newTime, scrollType = 'tooltip') {
  let time = newTime;
  let num = newNum;
  // 设置默认值
  const defaultData = {
    time: 3000,
    num: 14
  };
  if (!time) {
    time = defaultData.time;
  }
  if (!num) {
    num = defaultData.num;
  }

  let count = 0;
  let timeTicket = null;

  // 关闭轮播
  function stopAutoShow() {
    if (timeTicket) {
      clearInterval(timeTicket);
      timeTicket = null;
    }
  }

  // function zRenderMouseMove(param) {
  //   if (param.event) {
  //     // 阻止canvas上的鼠标移动事件冒泡
  //     // param.event.cancelBubble = true;
  //   }

  //   stopAutoShow();
  // }
  // 清除定时器
  function clearLoop() {
    if (timeTicket) {
      clearInterval(timeTicket);
      timeTicket = null;
    }

    myChart.off('mousemove', stopAutoShow);
    // myChart.getZr().off('mousemove', zRenderMouseMove);
    // myChart.getZr().off('globalout', zRenderGlobalOut);
  }

  if (timeTicket) clearInterval(timeTicket);
  timeTicket = setInterval(() => {
    clearIntervalScroll(myChart, count, scrollType);

    count += 1;
    if (count >= num) {
      count = 0;
    }
  }, time);
  myChart.on('mouseover', (params) => {
    clearInterval(timeTicket);
    clearIntervalScroll(myChart, params.dataIndex, scrollType);
  });

  myChart.on('mouseout', () => {
    if (timeTicket) clearInterval(timeTicket);
    timeTicket = setInterval(() => {
      clearIntervalScroll(myChart, count, scrollType);

      count += 1;
      if (count >= num) {
        count = 0;
      }
      return true;
    }, time);
  });
  return {
    clearLoop
  };
}
export default autoHover;
