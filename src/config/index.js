/*
 * @Author: oyzy
 * @Date: 2022-02-28 17:53:42
 * @LastEditTime: 2022-06-28 18:57:11
 * @LastEditors: wenrongz 2920356983@qq.com
 * @Description:
 * @FilePath: \yidongIOC\src\config\index.js
 */
const ApiConfigures = window.ApiConfigure;
// axios 地址
const axiosServerUrl = ApiConfigures.axiosServer_api;
// 静态资源 服务地址
const resourceServerUrl = ApiConfigures.resourceServer_api;
// 设计稿宽度
const designW = ApiConfigures.designWidth;
// 设计稿高度
const designH = ApiConfigures.designHeight;
// 允许的最大宽度（建议与设计稿宽度保持一致）
const maxW = ApiConfigures.maxWidth;

export { axiosServerUrl, resourceServerUrl, designW, designH, maxW };
