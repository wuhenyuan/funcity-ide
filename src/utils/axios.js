/*
 * @Author: your name
 * @Date: 2021-04-22 17:48:38
 * @LastEditTime: 2025-03-21 10:25:36
 * @LastEditors: su su@frontop.cn
 * @Description: In User Settings Edit
 * @FilePath: \funcity-ide\src\utils\axios.js
 */
import Axios from 'axios';
import { getToken, setToken, deleteStorageAll } from '@/utils/auth';
import { ElMessage, ElLoading } from 'element-plus';
import { throttle } from 'lodash';
import { redirectByCode } from '@/utils/redirect';
import { setBaseName } from '@/config';

let loadingInstance = '';
let isExpire = false;
const loadOption = { text: '', background: 'rgba(0,0,0,0.5)', spinner: '' };
const { system } = setBaseName;
const VITE_APP_API_BASE_URL = getEnv('VITE_APP_API_BASE_URL');

// 开放api 无需token校验
const freeAPI = [
  `${system}/user/login`,
  `${system}/user/register`,
  `${system}/largeScreen/open`,
  `${system}/largeScreen/autoPassword`,
  `${system}/data/local/getLocalData`,
  `${system}/data/db/executeSql`,
  `${system}/data/api/connect`,
  `${system}/scene/open`,
  `${system}/largeScreen/openQuote`,
  `${system}/application/isExists`,
  `${system}/application/isSuperAdmin`,
  `${system}/tCityScenes/open/web/item`,
  `${system}/tCityScenes/open`,
  `${system}/tCityScenes/auth/open/city`
];

const setRefreshToken = throttle(async (error, code, msg) => {
  // if (isExpire) true;
  if ([401].includes(code)) {
    if (isExpire) return;
    isExpire = true;
    ElMessage.error(`提示: ${msg}`);
    // eslint-disable-next-line no-undef
    deleteStorageAll();
    redirectByCode(code);
  } else {
    ElMessage.error(`提示: ${msg}`);
  }
}, 200);

const axios = Axios.create({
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
    redirectByCode(response.data.code);

    // 链接失效
    // if ([946].includes(response.data.code)) {
    //   redirectByCode(response.data.code);
    // }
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
