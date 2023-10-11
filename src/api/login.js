/*
 * @Author: blue
 * @Date: 2023-07-04 10:00:00
 * @LastEditTime: 2023-10-11 10:18:07
 * @LastEditors: su
 * @Description: 登录相关接口
 * @FilePath: \funcity-ide\src\api\login.js
 */
import request from '@/utils/axios';

// export const login = (data) => {
// console.log('%c [ data ]-12', 'font-size:13px; background:#c0ee2e; color:#ffff72;', data);
// return request({
//   url: '/bi-system/user/login',
//   method: 'post',
//   data,
//   config: { showLoading: true }
// });
// };
export function loginApi(data) {
  return request({
    url: '/bi-system/user/login',
    method: 'post',
    data: { ...data },
    config: { showLoading: true }
  });
}

export const logout = () => {
  return request({
    url: '/bi-system/user/logout',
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
//     url: '/bi-system/user/register',
//     method: 'post',
//     data: params,
//     config: { showLoading: true }
//   });
// }
export function registerUser(params) {
  return request({
    url: '/bi-system/application/register',
    method: 'put',
    data: params,
    config: { showLoading: true }
  });
}
export function updateUserPassword(params) {
  return request({
    url: `/bi-system/user/modifyPassword`,
    method: 'post',
    data: params
  });
}
export function sendCaptcha(params) {
  return request({
    url: '/bi-system/user/sendCaptcha',
    method: 'post',
    data: {
      ...params
    }
  });
}
export function resetPassword(params) {
  return request({
    url: '/bi-system/user/resetPassword',
    method: 'post',
    data: {
      ...params
    }
  });
}
export function isExists(params) {
  return request({
    url: '/bi-system/application/isExists',
    method: 'post',
    data: {
      ...params
    }
  });
}
