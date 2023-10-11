/*
 * @Author: Su
 * @Date: 2022-04-08 11:21:48
 * @LastEditTime: 2023-10-09 15:58:33
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\utils\auth.js
 */
const TokenKey = 'FunCityIDE_token';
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
 * @description: 获取Active:String=>Object
 */
export const getActive = (key) => JSON.parse(window.localStorage.getItem(key));

/**
 * @description: 设置Active:String=>Object
 */
export const setActive = (key, value) => window.localStorage.setItem(key, JSON.stringify(value));

/**
 * @description: 删除Active:String=>Object
 */
export const deleteActive = (key) => window.localStorage.removeItem(key);

/**
 * @description: 批量设置
 */
export const setStorageAll = (keys, values) =>
  keys.forEach((key, i) => window.localStorage.setItem(key, JSON.stringify(values[i])));
/**
 * @description: 批量删除
 */
export const deleteStorageAll = (keys = ['FunCityIDE_token', 'userInfo', 'nodes', 'seat']) =>
  keys.forEach((key) => window.localStorage.removeItem(key));

//  设置session
export const setSession = (key, val) => {
  sessionStorage.setItem(key, val);
};
//  获取session
export const getSession = (key) => {
  return JSON.parse(sessionStorage.getItem(key));
};
//  删除session
export const deleteSession = (key) => {
  sessionStorage.removeItem(key);
};

//  设置session-verify
export const setVerify = (key, value) => window.sessionStorage.setItem(key, JSON.stringify(value));
export const getVerify = (key) => JSON.parse(window.sessionStorage.getItem(key));
export const deleteVerify = (key) => window.sessionStorage.removeItem(key);
