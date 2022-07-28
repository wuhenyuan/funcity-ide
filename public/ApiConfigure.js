/*
 * @Author: oyzy
 * @Date: 2022-02-28 17:49:38
 * @LastEditTime: 2022-07-28 11:00:37
 * @LastEditors: su
 * @Description:
 * @FilePath: \vue3_vite_template\public\ApiConfigure.js
 */
const temp = {};
const isDev = true; // 注意：生产部署环境改为false
if (isDev) {
  // 开发环境配置

  // axios 后台地址
  temp.axiosServer_api = '/bi-external/';

  // 静态资源地址
  temp.resourceServer_api = 'http://10.0.3.10/fc_gongdiIOC';
  // websocket 地址
  temp.websocketServer_api = 'ws://10.0.3.243:9080/websocket';
} else {
  // 生产部署环境配置

  // axios 后台地址
  temp.axiosServer_api = '/bi-external/';

  // 静态资源地址
  temp.resourceServer_api = 'http://10.0.3.10/hanlan_construction';
  // websocket 地址
  temp.websocketServer_api = 'ws://10.0.3.243:9080/websocket';
}

window.ApiConfigure = {
  axiosServer_api: temp.axiosServer_api,
  resourceServer_api: temp.resourceServer_api,
  websocketServer_api: temp.websocketServer_api
};
