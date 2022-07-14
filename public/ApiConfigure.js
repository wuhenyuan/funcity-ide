/*
 * @Author: oyzy
 * @Date: 2022-02-28 17:49:38
 * @LastEditTime: 2022-07-14 18:13:14
 * @LastEditors: wenrongz 2920356983@qq.com
 * @Description:
 * @FilePath: \nanhai_constructionIOC\public\ApiConfigure.js
 */
const temp = {};
const isDev = true; // 注意：生产部署环境改为false
if (isDev) {
  // 开发环境配置

  // axios 后台地址
  temp.axiosServer_api = '/bi-external/';

  // 静态资源地址
  temp.resourceServer_api = 'http://10.0.3.10/fc_gongdiIOC';
} else {
  // 生产部署环境配置

  // axios 后台地址
  temp.axiosServer_api = '/bi-external/';

  // 静态资源地址
  temp.resourceServer_api = 'http://10.0.3.10/hanlan_construction';
}

window.ApiConfigure = {
  axiosServer_api: temp.axiosServer_api,
  resourceServer_api: temp.resourceServer_api,
  baseurl_name: temp.baseurl_name,
  designWidth: 3840,
  designHeight: 1280,
  maxWidth: 3840
};
