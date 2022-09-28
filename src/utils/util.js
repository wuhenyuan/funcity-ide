/*
 * @Author: your name
 * @Date: 2021-05-13 16:35:26
 * @LastEditTime: 2022-09-28 14:44:22
 * @LastEditors: su
 * @Description: In User Settings Edit
 * @FilePath: \vue3_vite_template\src\utils\util.js
 */
// import { designW, maxW } from '@/config/index';
import { cloneDeep, ceil, round } from 'lodash';

export function getDateObj() {
  const timeStamp = new Date();
  const year = new Date(timeStamp).getFullYear();
  const month =
    new Date(timeStamp).getMonth() + 1 < 10
      ? `0${new Date(timeStamp).getMonth() + 1}`
      : new Date(timeStamp).getMonth() + 1;
  const date =
    new Date(timeStamp).getDate() < 10
      ? `0${new Date(timeStamp).getDate()}`
      : new Date(timeStamp).getDate();
  const hh =
    new Date(timeStamp).getHours() < 10
      ? `0${new Date(timeStamp).getHours()}`
      : new Date(timeStamp).getHours();
  const min =
    new Date(timeStamp).getMinutes() < 10
      ? `0${new Date(timeStamp).getMinutes()}`
      : new Date(timeStamp).getMinutes();
  const ss =
    new Date(timeStamp).getSeconds() < 10
      ? `0${new Date(timeStamp).getSeconds()}`
      : new Date(timeStamp).getSeconds();
  const week = new Date(timeStamp).getDay();
  const weeks = ['日', '一', '二', '三', '四', '五', '六'];
  const getWeek = `星期${weeks[week]}`;
  // 距离下一个小时的时间差
  let timerDifference = 0;
  timerDifference = min === 0 ? 60 : 60 - min;
  timerDifference *= 60;
  return {
    y: year,
    m: month,
    d: date,
    h: hh,
    mm: min,
    s: ss,
    week: getWeek,
    timerDifference: Number(timerDifference)
  };
}
/*
 * @Description:
 * @Autor: cy
 * @Date: 2021-05-24 10:38:42
 * @LastEditors: cy
 * @LastEditTime: 2021-05-24 18:05:47
 */
export function debounce(func, delay) {
  let timeout;
  return () => {
    clearTimeout(timeout);
    const context = this;
    // eslint-disable-next-line prefer-rest-params
    const args = arguments;
    timeout = setTimeout(() => {
      func.apply(context, args);
    }, delay);
  };
}
// 深拷贝
export function deepMerge(obj1, obj2) {
  // let key;
  const obj = obj1;
  Object.keys(obj2).forEach((item) => {
    obj[item] =
      obj[item] && obj[item].toString() === '[object Object]'
        ? deepMerge(obj[item], obj2[item])
        : (obj[item] = obj2[item]);
  });
  return obj;
}
// 渐变路径 默认从左到右渐变颜色
export function setLinearColor(res = { xy: [0, 0, 1, 0], colors: { 0: '#6a25f0', 1: '#1086f4' } }) {
  if (!res.xy) res.xy = [0, 0, 1, 0];
  const colorStops = [];
  const keys = Object.keys(res.colors);
  keys.forEach((item) => {
    colorStops.push({ offset: item, color: res.colors[item] });
  });
  return {
    type: 'linear',
    x: res.xy[0],
    y: res.xy[1],
    x2: res.xy[2],
    y2: res.xy[3],
    colorStops
  };
}
// 换算方法
export function nowSize(val) {
  // 换算方法
  const initWidth = 3840;
  // const initWidth = window.innerWidth;
  // 当前视口宽度
  let nowClientWidth = document.documentElement.clientWidth;
  nowClientWidth = nowClientWidth >= initWidth ? initWidth : nowClientWidth;
  return val * (nowClientWidth / initWidth);
}
/**
 * @method echart转换大小
 * @param Number 需要转换的数字
 * @param Number 设计图宽度
 *
 * */
export const getAdaptionValue = (resizeVal, designWidth = 3328) => {
  const winWidth = document.documentElement.clientWidth;
  return ceil(parseFloat((winWidth * resizeVal) / designWidth), 2);
};
// 取数组平均值
export function getAvgOfArray(arr) {
  let sum = 0;
  arr.forEach((val) => {
    sum += val;
  });
  return ceil(sum / arr.length, 1);
}
// 获取数组最大值的索引
export function getMaxIndex(arr) {
  const newArr = arr.map((res) => Number(res));
  const maxVal = Math.max(...newArr);
  return newArr.indexOf(maxVal);
}
// 获取数组排行前三的索引
export function getTop3Index(arr, val) {
  const data = cloneDeep(arr);
  const arrSort = data.sort((a, b) => {
    return b[val] - a[val];
  });
  return arrSort.splice(0, 3);
}
// 获取数组最小值的索引
export function getMinIndex(arr) {
  let min = arr[0];
  let index = 0;
  for (let i = 0; i < arr.length; i += 1) {
    if (min > arr[i]) {
      min = arr[i];
      index = i;
    }
  }
  return index;
}
// 获取一个随机整数（含范围）
export function getRandomNumber(max, min) {
  return Math.round(Math.random() * (max - min + 1)) + min;
}
// deepClone
export function deepClone(data) {
  return JSON.parse(JSON.stringify(data));
}
/**
 * @method 数组归类
 * @params Array 必选 需要归类的数组
 * @params String 必选 归类名称 根据name来进行筛选归类
 * @params Object 选填 自定义归类后的对象内容{name:h,value:pf}
 * */
export function classifiedArray(data, name, res) {
  const newData = {};
  data.forEach((item) => {
    if (Object.keys(newData).indexOf(item[name]) === -1) {
      newData[item[name]] = [];
    }
    if (res) {
      const keys = Object.keys(res);
      const values = Object.values(res);
      const newRes = {};
      keys.forEach((keysItem, keysIndex) => {
        newRes[keysItem] = item[values[keysIndex]];
      });
      newData[item[name]].push(newRes);
    } else {
      newData[item[name]].push(item);
    }
  });
  return { data: newData, keys: Object.keys(newData), values: Object.values(newData) };
}
// 获取最大值
export function getMaxVal(res, val) {
  return Math.max.apply(
    null,
    res.map((item) => item[val])
  );
}
// 获取总和
export function getReduce(res, val) {
  return res.reduce((total, b) => {
    return Number(total) + Number(b[val] || b);
  }, 0);
}

/**
 * 根据颜色获取通用tooltip
 * case 'green':
      tooltipColor = 'rgb(86,219,158)';
 */
export function getTooltipByColor(color, newUnit, tooltipFixed) {
  const unit = newUnit || '';
  const fixedNum = tooltipFixed || '';
  return {
    trigger: 'axis',
    confine: true,
    position: (point) => {
      // 固定在顶部
      return [point[0] - getAdaptionValue(1), point[1] - getAdaptionValue(100)];
    },
    axisPointer: {
      label: {
        show: true,
        formatter: () => {
          return '▲';
        },
        backgroundColor: 'transparent',
        fontSize: getAdaptionValue(20)
      },
      lineStyle: {
        color: '#ffffff',
        width: getAdaptionValue(1),
        shadowColor: 'rgba(22, 156, 241, 1)',
        shadowBlur: getAdaptionValue(2)
      }
    },
    extraCssText: `box-shadow :inset 0 0 ${getAdaptionValue(
      23
    )}px ${color};color:#fff;padding:0 ${getAdaptionValue(13)}px;border-radius:0;`,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderWidth: 0,
    formatter: (params) => {
      let str = '';
      str += `<p style="color:#fff;font-size:${getAdaptionValue(
        16
      )}px;text-align:center;"><span style="font-family:'YouSheBiaoTiHei';font-size:${getAdaptionValue(
        20
      )}px;">${
        fixedNum ? ceil(parseFloat(params[0].value), fixedNum) : parseFloat(params[0].value)
      } ${unit}</span></p>`;
      return str;
    }
  };
}
/**
 * 输入text 限制每行显示多少字
 * @param {String} data 文字内容
 * @param {Number} num 限制一行显示多少字
 * @returns
 */
export function limitTextInLine(data, num) {
  let newParamsName = '';
  const paramsNameNumber = data.length;
  const provideNumber = num; // 一行显示几个字
  const rowNumber = Math.ceil(paramsNameNumber / provideNumber);
  if (paramsNameNumber > provideNumber) {
    for (let p = 0; p < rowNumber; p += 1) {
      let tempStr = '';
      const start = p * provideNumber;
      const end = start + provideNumber;
      if (p === rowNumber - 1) {
        tempStr = data.substring(start, paramsNameNumber);
      } else {
        tempStr = `${data.substring(start, end)}\n`;
      }
      newParamsName += tempStr;
    }
  } else {
    newParamsName = data;
  }
  return newParamsName;
}
export function getTop3Label() {
  return {
    show: true,
    formatter: (item) => {
      if (item.dataIndex > 2) {
        return `{pad|}{other|${item.dataIndex + 1}}    {otherLabel|${item.name}}{line|}`;
      }
      return `{pad|}{${item.dataIndex + 1}|${item.dataIndex + 1}}    {label${item.dataIndex + 1}|${
        item.name
      }}{line|}`;
    },
    position: 'left',
    offset: [nowSize(-60), nowSize(0)],
    fontSize: nowSize(15),
    align: 'center',
    margin: 0,
    lineHeight: nowSize(27),
    rich: {
      pad: {
        padding: [0, 0, 0, nowSize(320)]
      },
      1: {
        fontFamily: 'AlibabaPuHuiTiM',
        fontSize: nowSize(17),
        backgroundColor: 'rgb(183,87,71)',
        color: '#fff',
        width: nowSize(27),
        height: nowSize(27),
        borderRadius: [27, 27, 27, 27],
        borderWidth: nowSize(1),
        borderColor: 'rgb(255,118,57)',
        shadowColor: 'rgb(255,118,57)',
        shadowBlur: nowSize(4)
      },
      2: {
        fontFamily: 'AlibabaPuHuiTiM',
        fontSize: nowSize(17),
        backgroundColor: 'rgb(173,131,2)',
        color: '#fff',
        width: nowSize(27),
        height: nowSize(27),
        borderRadius: [27, 27, 27, 27],
        borderWidth: nowSize(1),
        borderColor: 'rgb(255,178,67)',
        shadowColor: 'rgb(255,178,67)',
        shadowBlur: nowSize(4)
      },
      3: {
        fontFamily: 'AlibabaPuHuiTiM',
        fontSize: nowSize(17),
        backgroundColor: 'rgb(203,164,43)',
        color: '#fff',
        width: nowSize(27),
        height: nowSize(27),
        borderRadius: [27, 27, 27, 27],
        borderWidth: nowSize(1),
        borderColor: 'rgb(255,222,120)',
        shadowColor: 'rgb(255,222,120)',
        shadowBlur: nowSize(4)
      },
      other: {
        fontFamily: 'AlibabaPuHuiTiM',
        fontSize: nowSize(17),
        backgroundColor: '#000',
        color: '#fff',
        width: nowSize(27),
        height: nowSize(27),
        borderRadius: [27, 27, 27, 27],
        borderWidth: nowSize(1),
        borderColor: 'rgb(62,112,255)',
        shadowColor: 'rgb(62,112,255)',
        shadowBlur: nowSize(4)
      },
      otherLabel: {
        fontFamily: 'AlibabaPuHuiTiR',
        width: nowSize(100),
        height: nowSize(40),
        fontSize: nowSize(19),
        color: '#fff',
        backgroundColor: {
          image:
            'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGkAAAAkCAYAAACKRBSIAAACDUlEQVRoge2bO24UQRCGv1kPtnn5hQmQiCAhQGQcAF/Bl/FGlqO1D+CAQzhFIuYOnAAiwMY8vev1tlXrv83IWkgGD1NDfVJrpe5ZzUx96poOqgq20itgCTjlgnngI7AJjOk4aVDv/Yp+vf/n+xd9SuAAWAdGFRfHtrAKrF2RhOZ+AL16j9Fu6ga5Lrr/BLglQfcrkubskrIiJ5Mk5oEklZ2y0k7GktRT/I1C86MsIM149LHGrLXg73L2p09LlmTb7QZwU3MjmQyaw+J9B7graT81LiWZnLcaduF3mQ1RzZBT22vgNvANeAY8Bo5KXbACvAF2gXvKjUtdPzS0iJ7OBnuW1dKAT0WfHeA58K6a7hZlcfV/j9g/wjbLMhcnPjuwLchL7BQPhCQHhCQHhCQHhCQHhCQHhCQHhCQHhCQHhCQHhCQHhCQHhCQHhCQHhCQHhCQHhCQHhCQHhCQHhCQHhCQHZEn2e6J6u0Pgc1SuNk5S3A/TYFoUeaJa8GlxpC0eAS+AhyqO/Arsq5I1dtv1M1GjxLZVsBb9aXHkE+ADlQpWs/YIeKo5a315CQw7HJg2kRT3DXVWjNUsYeNSUk53Q9WEf4l01zhJca92ukyzWJZUzKj7LpUTo/WlGX4b51I7p0qhHPleVf1RtH/9JDVNTK7E2/zMlzo0nM1ox8zznaZF7Zj2ubG4G7/aMeH4HIe6bVU6ceL2AAAAAElFTkSuQmCC'
        }
      },
      label1: {
        fontFamily: 'AlibabaPuHuiTiR',
        width: nowSize(100),
        height: nowSize(40),
        fontSize: nowSize(19),
        color: '#fff',
        backgroundColor: {
          image:
            'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGkAAAAkCAYAAACKRBSIAAACEUlEQVRoge2bvW7UUBBGjxcTCD8JgaRAooKGAtFR4A5egXfBJaJjH4AiD5E2EjXSPgJPABWQEP5CNps1Gue7wYoWGhPjMXOkq5Wuvbr2HN3xLWay6unDbWAFOOSYJeAD8ASYMXTGk3YvWBbt/p/WL4sc2ALWgWnDxZ5dWAOun5KE5r4Do3ZP0XPaBrktx+vPgUsStNGQdA7I8oacRCUxNyUpH5iWPjKTpJHib2SanyYB1YIHn2ksuhb8XY7+9GlJkmy7nQeWNTeVyaA7LN5XgKuStq9xIsnkvNGwG7/JbIjqhpTaXgGXga/AfeAOsJvrhmvAa+AFcEO5cWXwh4b+MNLZYFxntfHkI2XxHHgAvG2mu4uyuPa/R+wfYZtltV66LOzAdkFeYqd4ICQ5ICQ5ICQ5ICQ5ICQ5ICQ5ICQ5ICQ5ICQ5ICQ5ICQ5ICQ5ICQ5ICQ5ICQ5ICQ5ICQ5ICQ5ICQ5ICQ5IEmy3x+qt9sBPkXlaudUivsO48m+fFgteF0caRd3gUfALRVHfgFeqpI1dtvZM1ejxLO6grUsrDjyLvCeRgWrWbsN3NOctb5sAgcDDkyfqBT3x+qsmKlZwsaJpJTuDlQT/jnSXedUinuz06XOYklStqDuO1dOjNaXbvhtnHPtnCaZcuQ7VfVH0f7ZU6lpYn4q3uZnKdeh4WhBO2aaHzb9ace0z43F3fjVjgl7PwHV4m4x8XGFyQAAAABJRU5ErkJggg=='
        }
      },
      label2: {
        fontFamily: 'AlibabaPuHuiTiR',
        width: nowSize(100),
        height: nowSize(40),
        fontSize: nowSize(19),
        color: '#fff',
        backgroundColor: {
          image:
            'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGkAAAAkCAYAAACKRBSIAAACEUlEQVRoge2bu27UUBCGPy8m4ZoQLgUSFTQUiI4HgLjdKg8U0cEDUPAQNFhCQtqOd+AJoAISwiUhy2YdjfOfYEULjYnxmPmko5WOvTr2fDrjU8xk1cv1V8AK8JMjloCPwAYwY+iMJ+1esCza/T+tXxY58AK4DkwbLnbswhpw9YQkNLcLjNo9Rc9pG+S2HK0/By5I0I2GpDNAljfkJCqJuSlJ+cC09JGZJI0UfyPT/DQJqBY8+Exj0bXg73Lwp09LkmTb7SxwXnNTmQy6w+J9CbgsaXsax5JMzlsNu/G7zIaobkip7TVwEfgG3AfuANu5brgCvAGeANeUG1cGf2joDyOdDZ7WWW08+URZPAYeAO+a6e6cLK797xH7R9hmWa2XLgs7sC3LS+wUD4QkB4QkB4QkB4QkB4QkB4QkB4QkB4QkB4QkB4QkB4QkB4QkB4QkB4QkB4QkB4QkB4QkB4QkB4QkB4QkByRJ9vtD9XZbwOeoXO2cSnHfYjzZkw+rBa+LI+3iNvAQuKXiyK/AM1Wyxm47feZqlNisK1jLwooj7wIfaFSwmrXbwD3NWevLc2B/wIHpE5Xi/kidFTM1S9g4lpTS3b5qwr9EuuucSnFvdrrUWSxJyhbUfefKidH60g2/jXOundMkU458r6r+KNo/fSo1TcxPxNv8LOU6NBwsaMdM88OmP+2Y9rmxuBu/2jFh5xDSw29JUJbtCAAAAABJRU5ErkJggg=='
        }
      },
      label3: {
        fontFamily: 'AlibabaPuHuiTiR',
        width: nowSize(100),
        height: nowSize(40),
        fontSize: nowSize(19),
        color: '#fff',
        backgroundColor: {
          image:
            'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGkAAAAkCAYAAACKRBSIAAACEElEQVRoge2bu27UUBCGP29MuOfCpUCiWWgoEB0PQF6Bl4krRLXhASh4CFokat6BEjdQAQnhkpBls0bj/CdY0UJjYjxmPulopWOvjj2fzvgUM1n1ZvMFsAL84Ihl4APwEJgxdMaTdi9YFu3+n9Yvixx4DlwDpg0Xu3ZhHbhyQhKa2wNG7Z6i57QNcluO1p8DFyToekPSEpDlDTmJSmJuSFI+MC19ZCZJI8XfyDQ/TQKqBQ8+01h0Lfi7HP7p05Ik2XY7A5zX3FQmg+6weF8CLkvavsaxJJPzWsNu/CazIaobUmp7CVwEvgL3gNvATq4b1oBXwBZwVblxZfCHhv4w0tngSZ3VxpOPlMVj4D7wtpnuzsni+v8esX+EbZbVeumysAPbWXmJneKBkOSAkOSAkOSAkOSAkOSAkOSAkOSAkOSAkOSAkOSAkOSAkOSAkOSAkOSAkOSAkOSAkOSAkOSAkOSAkOSAJMl+v6vebhv4FJWrnVMp7tuMJ/vyYbXgdXGkXdwBHgA3VRz5BXiqStbYbafPXI0Sj+oK1rKw4sg7wHsaFaxm7RZwV3PW+vIMOBhwYPpEpbhvqLNipmYJG8eSUro7UE3450h3nVMp7s1OlzqLJUnZgrrvXDkxWl+64bdxzrVzmmTKke9U1R9F+6dPpaaJ+Yl4m5/lXIeGwwXtmGl+2PSnHdM+NxZ341c7Juz+BI+rcM0bcHO4AAAAAElFTkSuQmCC'
        }
      },
      line: {
        width: nowSize(340),
        height: nowSize(40),
        backgroundColor: {
          image:
            'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPoAAAAlCAYAAABrhPTHAAABt0lEQVR4nO3VQUsbURSG4XcaF26K6MJCF1246EJwVYIg/jD9Bf6xbooVaQRBKLorFEUXBm1s9ZaxhzCIGZMpbnLeZzPfDGFy52S+m4qd0gcGQH0cmc3m+ctVKQVJ8+2Nv680/yy6lIBFlxKw6FICFl1KwKJLCVh0KQGLLiVg0aUELLqUgEWXErDoUgIWXUrAoksJWHQpAYsuJWDRpQQsupSARZcSsOhSAhZdSsCiSwlYdCkBiy4lYNGlBCy6lIBFlxKw6FICFl1KwKJLCVh0KQGLLiVg0aUEKnZKHxgA9XHUIX8DNoA74KRjvgG+Ax+B38DZjPkU+AD8AX50zL+An8A74B646JBXYg7XwBLwMGO+i1ksAiXmO2vulb3H55LGFsoe+3HyuXF9nKtdvtQvT7yEB/FCNXNdtOOW3IsCnsaLPynfR+mey+ePm9K/86u41swlitqWX7IQ37EYa3ya38a9L4HleL6neTVyXdb3z+RbYK2xKU7K6y35Ieb6qbExN3O/2m3dsI+A7ZjL1wl5/4WNv57nYct9NmMGbX8gWzGT11pDnYfxmddawzTz/N81TDPP9jXA8C8h0aSau5YUFQAAAABJRU5ErkJggg=='
        }
      }
    }
  };
}
// 升序
export function aseSort(data, val) {
  return data.sort((a, b) => {
    return val ? a[val] - b[val] : a - b;
  });
}
// 降序
export function descSort(data, val) {
  return data.sort((a, b) => {
    return val ? b[val] - a[val] : b - a;
  });
}
export function uuid(hasHyphen) {
  return (
    hasHyphen ? 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx' : 'xxxxxxxxxxxx4xxxyxxxxxxxxxxxxxxx'
  ).replace(/[xy]/g, (c) => {
    // eslint-disable-next-line no-bitwise
    const r = (Math.random() * 16) | 0;
    // eslint-disable-next-line no-bitwise
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}
// 中文排序
export function sortChinese(arr) {
  return arr.sort((item1, item2) => {
    return item1.localeCompare(item2, 'zh-CN');
  });
}
// 获取前X天数组 返回数组年月日
export function getLastTimeArr(dateCount) {
  const dateArray = []; // 日期数组
  const time = 1000 * 60 * 60 * 24;
  const nowTime = new Date().getTime();

  for (let i = 0; i < dateCount; i += 1) {
    const isDate = new Date(nowTime - time * i);
    dateArray.push({ y: isDate.getFullYear(), m: isDate.getMonth() + 1, d: isDate.getDate() }); // 获取日期
  }
  return dateArray;
}
// 获取前X天 返回前X天年月日
export function getLastTime(dateCount) {
  const nowTime = new Date().getTime();
  const time = 1000 * 60 * 60 * 24;
  const isDate = new Date(nowTime - time * dateCount);

  return { y: isDate.getFullYear(), m: isDate.getMonth() + 1, d: isDate.getDate() };
}
// 字符串转base64
export const encode = (str) => {
  // 对编码的字符串转化base64(对字符串进行编码)
  return btoa(encodeURI(str));
};
// base64转字符串
export const decode = (base64) => {
  // 编码转字符串(对base64转编码)
  return decodeURI(atob(base64));
};

export const getChinese = (res) => {
  return res.match(/[\u4e00-\u9fa5]/g).join('');
};
// 提取数字,并保留小数点后几位
export const getNumber = (res, i = 1) => {
  // 首先提取数字
  const num = parseFloat(res);
  return ceil(num, i) || 0;
};
// 获取数字以及单位 单位递增 当前仅支持金额转换 后续功能优化开发中
export const getNumberUnit = (res) => {
  const unitArr = ['亿元', '千万', '百万', '万元', '千元', '元'];
  const numberArr = [100000000, 10000000, 1000000, 100000, 10000, 1000];
  const isUnit = getChinese(res.unit || res);
  const num = getNumber(res.value || res);
  let numberUnit = {};
  let base = null;
  switch (isUnit) {
    case '元':
      base = 1;
      break;
    case '万':
    case '万元':
      base = 10000;
      break;
    default:
      break;
  }
  const stopMsg = '循环终止';
  try {
    unitArr.forEach((item, index) => {
      if (num * base >= numberArr[index]) {
        numberUnit = {
          value: getNumber((num * base) / numberArr[index]) || 0,
          unit: unitArr[index]
        };
        throw stopMsg;
      } else {
        numberUnit = { value: num || 0, unit: isUnit };
      }
    });
  } catch (e) {
    console.log(e);
  }
  return numberUnit;
};
// 获取最大值、最小值 及其下标
export const getIndexMAx = (res, alias) => {
  const arr = alias ? res.map((item) => Number(item[alias])) : res;
  const maxNum = Math.max(...arr);
  const minNum = Math.min(...arr);
  const [maxIndex, minIndex] = [arr.indexOf(maxNum), arr.indexOf(minNum)];
  return { maxNum, minNum, maxIndex, minIndex };
};
// 向上十位数取整数值 eg：87=》100
export const getRound = (res) => {
  return round(res, -2);
};
