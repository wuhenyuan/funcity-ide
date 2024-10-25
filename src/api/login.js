/*
 * @Author: blue
 * @Date: 2023-07-04 10:00:00
 * @LastEditTime: 2023-10-11 10:18:07
 * @LastEditors: su
 * @Description: 登录相关接口
 * @FilePath: \funcity-ide\src\api\login.js
 */
import request from '@/utils/axios';

const { VITE_APP_BASE_API } = process.env;
/**
 * 发起用户登录请求的API函数
 *
 * @param {Object} data - 包含用户登录信息的对象。
 * @param {string} data.username - 用户名，用于登录的用户名。
 * @param {string} data.password - 密码，用于登录的密码。
 *
 * @returns {Promise} 返回一个Promise对象，表示请求的结果。请求成功时，Promise解析并返回服务器响应数据；请求失败时，Promise拒绝并返回错误信息。
 */
export function loginApi(data) {
  return request({
    url: '/user/user/login',
    method: 'post',
    data: { ...data },
    config: { showLoading: true }
  });
}

// export const logout = () => {
//   return request({
//     url: `${VITE_APP_BASE_API}/user/logout`,
//     method: 'post',
//     config: { showLoading: true }
//   });
// };
/**
 * 登出
 * @param {*}
 * @remarks bi-system | user
 */
export const logout = () => {
  return request({
    url: `user/user/logout`,
    method: 'post',
    config: { showLoading: true }
  });
};
// 获取角色权益
export const getRoleRight = () => {
  return request({
    url: '/user/roleEquities/infoByApplicationCode/City',
    method: 'get',
    config: { showLoading: true }
  });
};
// 获取应用下用户菜单树
export const getUserMenuTree = () => {
  return request({
    url: '/user/menu/application/userTree/City',
    method: 'post',
    config: { showLoading: true }
  });
};
/* ------------------------ 分割线 ------------------------ */

/**
 * @description: user register api
 */
// export function registerUser(params) {
//   return request({
//     url: '${VITE_APP_BASE_API}/user/register',
//     method: 'post',
//     data: params,
//     config: { showLoading: true }
//   });
// }
export function registerUser(params) {
  return request({
    url: `${VITE_APP_BASE_API}/application/register`,
    method: 'put',
    data: params,
    config: { showLoading: true }
  });
}
export function updateUserPassword(params) {
  return request({
    url: `${VITE_APP_BASE_API}/user/modifyPassword`,
    method: 'post',
    data: params
  });
}
export function sendCaptcha(params) {
  return request({
    url: `${VITE_APP_BASE_API}/user/sendCaptcha`,
    method: 'post',
    data: {
      ...params
    }
  });
}
export function resetPassword(params) {
  return request({
    url: `${VITE_APP_BASE_API}/user/resetPassword`,
    method: 'post',
    data: {
      ...params
    }
  });
}
export function isExists(params) {
  return request({
    url: `${VITE_APP_BASE_API}/application/isExists`,
    method: 'post',
    data: {
      ...params
    }
  });
}
