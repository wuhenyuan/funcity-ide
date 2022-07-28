/*
 * @Author: oyzy
 * @Date: 2022-02-28 17:53:42
 * @LastEditTime: 2022-07-28 11:01:14
 * @LastEditors: su
 * @Description:
 * @FilePath: \vue3_vite_template\src\config\index.js
 */
const ApiConfigures = window.ApiConfigure;
// axios 地址
const axiosServerUrl = ApiConfigures.axiosServer_api;
// 静态资源 服务地址
const resourceServerUrl = ApiConfigures.resourceServer_api;
// websocket 地址
const websocketServerUrl = ApiConfigures.websocketServer_api;

export { axiosServerUrl, resourceServerUrl, websocketServerUrl };
