/*
 * @Author: oyzy
 * @Date: 2022-02-28 17:53:42
 * @LastEditTime: 2022-07-15 10:43:40
 * @LastEditors: su
 * @Description:
 * @FilePath: \vue3_vite_template\src\config\index.js
 */
const ApiConfigures = window.ApiConfigure;
// axios 地址
const axiosServerUrl = ApiConfigures.axiosServer_api;
// 静态资源 服务地址
const resourceServerUrl = ApiConfigures.resourceServer_api;

export { axiosServerUrl, resourceServerUrl };
