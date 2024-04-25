/* eslint-disable no-bitwise */
/*
 * @Author: your name
 * @Date: 2021-05-13 16:35:26
 * @LastEditTime: 2024-04-24 15:51:49
 * @LastEditors: su
 * @Description: In User Settings Edit
 * @FilePath: \funcity-ide\src\utils\util.js
 */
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
// 返回时间格式 自定义时间格式 可拓展
export const getDateTime = (format = 'YYYY-MM-DD HH:mm:ss') => {
  const date = getDateObj();
  const replaceMap = {
    YYYY: date.y,
    yyyy: date.y,
    MM: date.m,
    M: Number(date.m),
    DD: date.d,
    D: Number(date.d),
    HH: date.h,
    h: Number(date.h),
    mm: date.mm,
    m: Number(date.mm),
    ss: date.s,
    s: Number(date.s)
  };

  return Object.entries(replaceMap).reduce((acc, [key, value]) => {
    return acc.replaceAll(key, value);
  }, format);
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
// 数组指定位排序
export function moveSort(arr, fromIndex, toIndex) {
  const element = arr.splice(fromIndex, 1)[0];
  arr.splice(toIndex, 0, element);
  return arr;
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
// a-z排序
export function descSortToLetter(data, val) {
  return data.sort((item1, item2) => {
    return item1[val].localeCompare(item2[val]);
  });
  // return data.sort((a, b) => {
  //   return a[val].toLowerCase().localeCompare(b[val].toLowerCase());
  // });
}
// 中文排序
export function sortChinese(arr) {
  return arr.sort((item1, item2) => {
    return item1.localeCompare(item2, 'zh-CN');
  });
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

// 中文提取
export const getChinese = (res) => {
  return res.match(/[\u4e00-\u9fa5]/g).join('');
};
// 提取数字,并保留小数点后几位
export const getNumber = (res, i = 1) => {
  // 首先提取数字
  const num = parseFloat(res);
  return ceil(num, i) || 0;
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

// 去除字符串前后空格
export const trim = (str) => {
  return str.replace(/^\s+|\s+$/g, '');
};
// 获取文件格式
export const getFileType = (res) => {
  if (!res) return null;
  const regex = /\.(\w+)$/;
  const match = res.match(regex);
  return match ? match[1] : null;
};
// 字符串转json
export const strToJson = (str) => {
  const a1 = str.replace('[', '').replace(']', '');
  const arr = a1.split(',');

  return arr.map((item) => {
    return item.replace(/^\s+|\s+$/g, '');
  });
};
// 判断后四位是否都为0
export const isLastFourDigitsZero = (res) => {
  const regex = /^(\d+)0{4}$/;
  return regex.test(res);
};
// 获取文件名
export const getFileName = (filePath) => {
  const fileNameRegex = /[^\\/]*$/;
  return filePath.match(fileNameRegex)[0];
};
export const mergeData = (data1, data2) => {
  const result = JSON.parse(JSON.stringify(data1));

  function deepMerge(obj1, obj2) {
    // eslint-disable-next-line no-restricted-syntax
    for (const key in obj2) {
      if (typeof obj2[key] === 'object' && obj2[key] !== null && obj1[key]) {
        deepMerge(obj1[key], obj2[key]);
      } else {
        // eslint-disable-next-line no-param-reassign
        obj1[key] = obj2[key];
      }
    }
  }

  deepMerge(result, data2);
  return result;
};
