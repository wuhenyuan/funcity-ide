/*
 * @Author: Su
 * @Date: 2022-06-20 15:09:46
 * @LastEditTime: 2022-06-20 15:11:37
 * @LastEditors: su
 * @Description: http请求
 * @FilePath: \nanhai_constructionIOC\src\utils\http.js
 */
import axios from '@/utils/axios';
/**
 * get方法，对应get请求
 * @param {String} url [请求的url地址]
 * @param {Object} params [请求时携带的参数]
 */
export function get(url, params = {}) {
  return new Promise((resolve, reject) => {
    axios
      .get(`${url}`, {
        ...params
      })
      .then((res) => {
        resolve(res.data);
      })
      .catch((err) => {
        reject(err.data);
      });
  });
}

/**
 * post方法，对应post请求
 * @param {String} url [请求的url地址]
 * @param {Object} params [请求时携带的参数]
 * @param {Object} headers [请求头]
 */
export function post(url, params, headers) {
  return new Promise((resolve, reject) => {
    axios
      .post(`${url}`, params, headers)
      .then((res) => {
        resolve(res.data || res);
      })
      .catch((err) => {
        reject(err.data || err.Data);
      });
  });
}
/**
 * put方法，对应put请求
 * @param {String} url [请求的url地址]
 * @param {Object} params [请求时携带的参数]
 */
export function put(url, params) {
  return new Promise((resolve, reject) => {
    axios
      .put(url, params)
      .then((res) => {
        resolve(res.data || res);
      })
      .catch((err) => {
        reject(err.data || err.Data);
      });
  });
}

/**
 * 打开唯一窗口：如果窗口已存在，则直接聚焦；否则新开一个。
 * @param {string} url 要打开的 URL
 * @param {string} key 唯一标识窗口的 key，例如 "cityView_123" 如果当前未传key 则默认使用 url 作为 key
 */
export function openUniqueWindow(url, key) {
  // 保证 key 始终是字符串，避免偶尔传数字导致行为不一致
  const winName = String(key || url);

  // 打开或复用同名窗口
  const win = window.open(url, winName);

  if (win) {
    // 部分浏览器需要主动 focus
    win.focus();
  }

  return win;
}
