/*
 * @Author: Su
 * @Date: 2022-04-08 11:21:48
 * @LastEditTime: 2023-11-07 16:58:37
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\utils\auth.js
 */
const TokenKey = 'bi_token';

/**
 * @description: 获取token
 */
export const getToken = () => window.localStorage.getItem(TokenKey);

/**
 * @description: 存储token
 */
export const setToken = (token) => window.localStorage.setItem(TokenKey, token);

/**
 * @description: 删除token
 */
export const removeToken = () => window.localStorage.removeItem(TokenKey);

/**
 * @description: 通用解析函数 - 兼容字符串类型
 */
const safeParse = (value) => {
  if (value === null) return null;
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
};

/**
 * @description: 获取Active:String=>Object
 */
export const getActive = (key) => safeParse(window.localStorage.getItem(key));

/**
 * @description: 设置Active:String=>Object
 */
export const setActive = (key, value) => {
  window.localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
};

/**
 * @description: 删除Active:String=>Object
 */
export const deleteActive = (key) => window.localStorage.removeItem(key);

/**
 * @description: 批量设置
 */
export const setStorageAll = (keys, values) =>
  keys.forEach((key, i) =>
    window.localStorage.setItem(
      key,
      typeof values[i] === 'string' ? values[i] : JSON.stringify(values[i])
    )
  );

/**
 * @description: 批量删除
 */
export const deleteStorageAll = (keys = ['bi_token', 'userInfo', 'nodes', 'seat']) =>
  keys.forEach((key) => window.localStorage.removeItem(key));

/**
 * @description: 设置session
 */
export const setSession = (key, val) => {
  sessionStorage.setItem(key, typeof val === 'string' ? val : JSON.stringify(val));
};

/**
 * @description: 获取session (兼容字符串)
 */
export const getSession = (key) => safeParse(sessionStorage.getItem(key));

/**
 * @description: 删除session
 */
export const deleteSession = (key) => sessionStorage.removeItem(key);

/**
 * @description: 设置session-verify
 */
export const setVerify = (key, value) =>
  window.sessionStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));

/**
 * @description: 获取session-verify (兼容字符串)
 */
export const getVerify = (key) => safeParse(window.sessionStorage.getItem(key));

/**
 * @description: 删除session-verify
 */
export const deleteVerify = (key) => window.sessionStorage.removeItem(key);
