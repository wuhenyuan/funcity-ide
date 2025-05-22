/* eslint-disable no-bitwise */
/*
 * @Author: your name
 * @Date: 2021-05-13 16:35:26
 * @LastEditTime: 2024-05-22 15:10:26
 * @LastEditors: su
 * @Description: In User Settings Edit
 * @FilePath: \funcity-ide\src\utils\util.js
 */
import { ElMessage } from 'element-plus';
import { ceil, cloneDeep, round } from 'lodash';

/**
 * Returns an object with the current year, month, date, hour, minute, second, week, and time difference to the next hour.
 * @returns {Object}
 */
export function getDateObj(time) {
  const now = new Date(time);
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const date = String(now.getDate()).padStart(2, '0');
  const hour = String(now.getHours()).padStart(2, '0');
  const minute = String(now.getMinutes()).padStart(2, '0');
  const second = String(now.getSeconds()).padStart(2, '0');
  const week = ['\u65e5', '\u4e00', '\u4e8c', '\u4e09', '\u56db', '\u4e94', '\u516d'][now.getDay()];
  const timerDifference = now.getMinutes() === 0 ? 60 * 60 : 60 * 60 - now.getMinutes() * 60;

  return {
    year,
    month,
    date,
    hour,
    minute,
    second,
    week,
    timerDifference
  };
}

// Returns a formatted date and time string
export const formatDate = (format = 'YYYY-MM-DD HH:mm:ss', time = Date.now()) => {
  const { year, month, date, hour, minute, second, week } = getDateObj(time);

  const replaceMap = {
    YYYY: year,
    yyyy: year,
    MM: month,
    M: Number(month),
    DD: date,
    D: Number(date),
    HH: hour,
    h: Number(hour),
    mm: minute,
    m: Number(minute),
    ss: second,
    s: Number(second),
    week
  };

  return Object.entries(replaceMap).reduce((acc, [key, value]) => acc.replace(key, value), format);
};

// 取数组平均值
export function getAvgOfArray(arr) {
  let sum = 0;
  arr.forEach((val) => {
    sum += val;
  });
  return ceil(sum / arr.length, 1);
}

export const getDateTimeToString = () => {
  const date_ = new Date();
  const year = date_.getFullYear();
  let month = date_.getMonth() + 1;
  let day = date_.getDate();
  if (month < 10) month = `0${month}`;
  if (day < 10) day = `0${day}`;
  let hours = date_.getHours();
  let mins = date_.getMinutes();
  let secs = date_.getSeconds();
  const msecs = date_.getMilliseconds();
  if (hours < 10) hours = `0${hours}`;
  if (mins < 10) mins = `0${mins}`;
  if (secs < 10) secs = `0${secs}`;
  if (msecs < 10) secs = `0${msecs}`;
  return `${year}${month}${day}${hours}${mins}${secs}`;
};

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
export function limitTextInLine(text, maxCharsPerLine) {
  let limitedText = '';
  const textLength = text.length;
  const numLines = Math.ceil(textLength / maxCharsPerLine);

  for (let lineIndex = 0; lineIndex < numLines; lineIndex += 1) {
    const startIndex = lineIndex * maxCharsPerLine;
    const endIndex = startIndex + maxCharsPerLine;
    const line =
      lineIndex === numLines - 1
        ? text.substring(startIndex)
        : `${text.substring(startIndex, endIndex)}\n`;
    limitedText += line;
  }

  return limitedText;
}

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

export const uuidPassword = (len = 36) => {
  const s = [];
  const hexDigits = '0123456789abcdefghijklmnopqrstuvwxyzGHIJKLMNOPQRSTUVWXYZ';
  for (let i = 0; i < len; i += 1) {
    s[i] = hexDigits.substr(Math.floor(Math.random() * 0x36), 1);
  }
  if (len > 8) {
    s[14] = '4'; // bits 12-15 of the time_hi_and_version field to 0010
    s[19] = hexDigits.substr((s[19] & 0x3) | 0x8, 1); // bits 6-7 of the clock_seq_hi_and_reserved to 01
    // eslint-disable-next-line no-multi-assign
    s[8] = s[13] = s[18] = s[23] = '-';
  }
  return s.join('');
};

// a-z排序
export function descSortToLetter(data, val) {
  return data.sort((item1, item2) => {
    return item1[val].localeCompare(item2[val]);
  });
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
  if (!res || typeof res !== 'string') return null;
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
/**
 * @abstract 合并数据
 * @param {*} 默认数据 最新数据
 * @param {*} 需要合并的数据 旧数据
 * */
export const mergeData = (data1, data2) => {
  if (!data1 || !data2) return false;
  // 不需要更新的key集合
  const keysToCheck = ['filterArr', 'sideUrl', 'topUrl', 'winodwUrl'];
  const result = JSON.parse(JSON.stringify(data1));

  function deepMerge(obj1, obj2) {
    // eslint-disable-next-line no-restricted-syntax
    for (const key in obj2) {
      // 适配色带组件colors对象，避免循环导致重复添加颜色问题
      if (
        typeof obj2[key] === 'object' &&
        key !== 'colors' &&
        obj2[key] !== null &&
        obj1[key] &&
        !keysToCheck.some((item) => item === key)
      ) {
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
export const hasOwn = (obj, keyName) => {
  return Object.prototype.hasOwnProperty.call(obj, keyName);
};
// 写一段复制文本代码
export const copyText = (text) => {
  const oInput = document.createElement('input');
  oInput.value = text;
  document.body.appendChild(oInput);
  oInput.select(); // 选择对象
  document.execCommand('Copy'); // 执行浏览器复制命令
  oInput.remove();
  ElMessage.success('复制成功');
};

/**
 * 判断是否为空
 */
// eslint-disable-next-line consistent-return
export function validatenull(val) {
  // 特殊判断
  if (val && parseInt(val, 10) === 0) return false;
  const list = ['$parent'];
  if (val instanceof Date || typeof val === 'boolean' || typeof val === 'number') return false;
  if (val instanceof Array) {
    if (val.length === 0) return true;
  } else if (val instanceof Object) {
    // eslint-disable-next-line no-param-reassign
    val = cloneDeep(val);
    list.forEach((ele) => {
      // eslint-disable-next-line no-param-reassign
      delete val[ele];
    });
    // eslint-disable-next-line no-restricted-syntax, guard-for-in
    for (const o in val) {
      return false;
    }
    return true;
  } else {
    return val === 'null' || val == null || val === 'undefined' || val === undefined || val === '';
  }
  return false;
}

// eslint-disable-next-line consistent-return
export const handleFunction = (fun) => {
  if (!validatenull(fun)) {
    try {
      // eslint-disable-next-line no-eval
      return eval(fun);
    } catch {
      return () => {
        console.log('eval error!!!!!!!!!!');
      };
    }
  }
};
