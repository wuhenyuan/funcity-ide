/*
 * @Author: your name
 * @Date: 2021-04-22 17:48:38
 * @LastEditTime: 2024-04-16 09:25:53
 * @LastEditors: su
 * @Description: In User Settings Edit
 * @FilePath: \funcity-ide\src\funcity\utils\axios.js
 */
import Axios from 'axios';
import { throttle } from 'lodash';

let isExpire = false;

const setRefreshToken = throttle(async (error, code, msg) => {
  // if (isExpire) true;
  if ([401, 403].includes(code)) {
    if (isExpire) return;
    isExpire = true;
    // eslint-disable-next-line no-undef
    deleteStorageAll();
  } else {
    console.log(`提示: ${msg}`);
  }
}, 200);

const axios = Axios.create({});
// const axios = Axios.create({
//   timeout: 1000 * 60 * 10000 // 请求超时 一分钟
// });
// 前置拦截器-发起请求之前的拦截
axios.interceptors.request.use(
  (config) => {
    // eslint-disable-next-line no-param-reassign
    config.headers['Access-Control-Allow-Credentials'] = true;
    // eslint-disable-next-line no-param-reassign
    config.headers['Access-Control-Allow-Origin'] = true;

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 后置拦截器-获取到响应时的拦截
axios.interceptors.response.use(
  (response) => {
    // eslint-disable-next-line no-unused-expressions
    // 链接失效
    if ([946].includes(response.data.code)) {
      // eslint-disable-next-line no-undef
      router.replace({
        path: `/linkLoseEfficacy`
      });
    }
    response.headers['Access-Control-Allow-Origin'] = true;
    // 响应头'X-Access-Token'更新本地
    const xAccessToken =
      response.headers['x-access-token'] || response.headers['X-Access-Token'] || '';
    console.log('更新token: ', xAccessToken);
    isExpire = false;
    return response;
  },
  (error) => {
    // eslint-disable-next-line no-unused-expressions
    if (error.response && error.response.data) {
      const { status } = error.response;
      const { message } = error.response.data;
      // eslint-disable-next-line no-use-before-define
      setRefreshToken(error, status, message);
    } else {
      console.log(`${error}`);
    }
    return Promise.reject(error);
  }
);

export default axios;
