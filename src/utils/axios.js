/*
 * @Author: your name
 * @Date: 2021-04-22 17:48:38
 * @LastEditTime: 2024-04-16 09:26:00
 * @LastEditors: su
 * @Description: In User Settings Edit
 * @FilePath: \funcity-ide\src\utils\axios.js
 */
import Axios from 'axios';
import { getToken, setToken, deleteStorageAll } from '@/utils/auth';
import { ElMessage, ElLoading } from 'element-plus';
import { throttle } from 'lodash';
// eslint-disable-next-line import/no-cycle
import router from '@/router';

let loadingInstance = '';
let isExpire = false;
const loadOption = { text: '', background: 'rgba(0,0,0,0.5)', spinner: '' };
const { VITE_APP_BASE_API, VITE_APP_API_BASE_URL } = process.env;
// 开放api 无需token校验
const freeAPI = [
  `${VITE_APP_BASE_API}/user/login`,
  `${VITE_APP_BASE_API}/user/register`,
  `${VITE_APP_BASE_API}/largeScreen/open`,
  `${VITE_APP_BASE_API}/largeScreen/autoPassword`,
  `${VITE_APP_BASE_API}/data/local/getLocalData`,
  `${VITE_APP_BASE_API}/data/db/executeSql`,
  `${VITE_APP_BASE_API}/data/api/connect`,
  `${VITE_APP_BASE_API}/scene/open`,
  `${VITE_APP_BASE_API}/largeScreen/openQuote`,
  `${VITE_APP_BASE_API}/application/isExists`,
  `${VITE_APP_BASE_API}/application/isSuperAdmin`,
  `${VITE_APP_BASE_API}/tCityScenes/open/web/item`,
  `${VITE_APP_BASE_API}/tCityScenes/open`,
  `${VITE_APP_BASE_API}/tCityScenes/auth/open/city`
];

const setRefreshToken = throttle(async (error, code, msg) => {
  // if (isExpire) true;
  if ([401, 403].includes(code)) {
    if (isExpire) return;
    isExpire = true;
    ElMessage.error(`提示: ${msg}`);
    // eslint-disable-next-line no-undef
    deleteStorageAll();
    router.replace({
      path: '/login',
      query: {
        // eslint-disable-next-line no-undef
        redirect: router.currentRoute.fullPath
      }
    });
  } else {
    ElMessage.error(`提示: ${msg}`);
  }
}, 200);

const axios = Axios.create({
  // baseURL: 'https://www.frontop.cloud/54321/',
  baseURL: VITE_APP_API_BASE_URL
  // timeout: 1000 * 60 * 10000 // 请求超时 10分钟
});
// 前置拦截器-发起请求之前的拦截
axios.interceptors.request.use(
  (config) => {
    if (config.config?.showLoading) loadingInstance = ElLoading.service(loadOption);
    const token = getToken();
    const isFree = freeAPI.findIndex((url) => config.url.indexOf(url) !== -1) !== -1;
    if (token && !isFree) {
      // eslint-disable-next-line no-param-reassign
      config.headers['X-Access-Token'] = token;
    }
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
    loadingInstance.close && loadingInstance.close();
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
    if (xAccessToken) setToken(xAccessToken);
    isExpire = false;
    return response;
  },
  (error) => {
    // eslint-disable-next-line no-unused-expressions
    loadingInstance.close && loadingInstance.close();
    if (error.response && error.response.data) {
      const { status } = error.response;
      const { message } = error.response.data;
      // eslint-disable-next-line no-use-before-define
      setRefreshToken(error, status, message);
    } else {
      ElMessage.error(`${error}`);
    }
    return Promise.reject(error);
  }
);

export default axios;
