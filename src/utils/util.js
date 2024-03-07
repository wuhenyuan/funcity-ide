/* eslint-disable no-bitwise */
/*
 * @Author: your name
 * @Date: 2021-05-13 16:35:26
 * @LastEditTime: 2024-03-06 17:05:29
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
/**
 *
 * @param {*} str
 * @param {*} characters
 * @returns
 */
export const base64Encode = (str) => {
  let base64 = '';
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  const len = str.length;
  let i = 0;

  while (i < len) {
    const byte1 = str.charCodeAt((i += 1)) & 0xff;
    if (i === len) {
      base64 += characters.charAt(byte1 >> 2);
      base64 += characters.charAt((byte1 & 0x3) << 4);
      base64 += '==';
      break;
    }

    const byte2 = str.charCodeAt((i += 1));
    if (i === len) {
      base64 += characters.charAt(byte1 >> 2);
      base64 += characters.charAt(((byte1 & 0x3) << 4) | ((byte2 & 0xf0) >> 4));
      base64 += characters.charAt((byte2 & 0xf) << 2);
      base64 += '=';
      break;
    }

    const byte3 = str.charCodeAt((i += 1));
    base64 += characters.charAt(byte1 >> 2);
    base64 += characters.charAt(((byte1 & 0x3) << 4) | ((byte2 & 0xf0) >> 4));
    base64 += characters.charAt(((byte2 & 0xf) << 2) | ((byte3 & 0xc0) >> 6));
    base64 += characters.charAt(byte3 & 0x3f);
  }

  return base64;
};

/** base64 转 File 对象
   /* @param data base64
   /* @param filename 自定义文件名
   /* @return File 对象
   */
export const base64ToFile = (data, filename) => {
  const yasuo = base64Encode(data);
  console.log('%c [ yasuo ]-285', 'font-size:13px; background:#9b82f3; color:#dfc6ff;', yasuo);
  const arr = data.split(',');
  const mime = arr[0].match(/:(.*?);/)[1];
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  const suffixArr = mime.split('/');
  let name = '';
  if (suffixArr.length && !filename) {
    const suffix = suffixArr[suffixArr.length - 1];
    // eslint-disable-next-line prefer-template
    name = new Date().getTime() + '-' + Math.floor(Math.random() * 10000) + '.' + suffix;
  }
  // eslint-disable-next-line no-plusplus
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new File([u8arr], name, { type: mime });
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

/**
 * 导出JSON文件的方法，导出并直接进行下载
 *
 * @param {Array|Object|JSONString} 传入导出json文件的数据, 格式为json数组或json对象或者json字符串
 * @param {String}  导出json文件的文件名称
 */
export const exportFileJSON = (data = {}, filename = 'dataJSON.json') => {
  if (typeof data === 'object' || (Array.isArray(data) && typeof data[0] === 'object'))
    // eslint-disable-next-line no-param-reassign
    data = JSON.stringify(data, null, 4);

  // 导出数据
  const blob = new Blob([data], { type: 'text/json' });
  const clickEvent = new MouseEvent('click');
  const a = document.createElement('a');

  a.download = filename;
  a.href = window.URL.createObjectURL(blob);
  a.dataset.downloadurl = ['text/json', a.download, a.href].join(':');
  a.dispatchEvent(clickEvent);
};
export const downloadBase64Image = (base64, fileName) => {
  const a = document.createElement('a');
  a.href = base64;
  a.download = fileName;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};
// 去除字符串前后空格
export const trim = (str) => {
  return str.replace(/^\s+|\s+$/g, '');
};
