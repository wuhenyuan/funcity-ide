/*
 * @Author: oyzy
 * @Date: 2022-02-28 17:53:42
 * @LastEditTime: 2023-11-28 10:55:44
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\config\index.js
 */
export default {
  COMPNAME: 'ft-echart-',
  undefined: 'ft-echart-',
  map: 'map-',
  NAME: 'list',
  DEAFNAME: 'item',
  password: 'frontop'
};
const { VITE_APP_MINIO_BASE_URL } = process.env;
const pattern = /(data:image)|(http[s]?:\/\/)/;
// minio资源域名公共拼接方法
export const setMinioUrl = (url) => {
  if (!url) return url; // 若为空(null/undefined)直接返回不做判断操作
  if (url && url.slice(0, 2) === './') return url;
  return pattern.test(url) ? url : VITE_APP_MINIO_BASE_URL + url;
};

/**
 * 统一接口base名称：bi-system|user|online
 * @param {*} params
 * @remarks bi-system | online
 */
export const setBaseName = {
  system: '/bi-system',
  systemNew: '/bi-system-new',
  user: '/user',
  order: '/order',
  online: '/online',
  suffix: 'Agg',
  appCode: 'City'
};
