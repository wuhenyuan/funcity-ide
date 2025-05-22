/*
 * @Author: su su@frontop.cn
 * @Date: 2025-03-21 10:14:35
 * @LastEditors: su su@frontop.cn
 * @LastEditTime: 2025-03-21 10:22:59
 * @FilePath: \funcity-ide\src\api\visual.js
 * @Description: 预览接口
 */
import request from '@/utils/axios';
import { setBaseName } from '@/config';

const { system, online } = setBaseName;
// 城市模板--发布
export const cityScenePublish = (sceneId, isPublish = true, versionCode = 1, showLoading = true) =>
  request({
    url: `${system}/tCityScenes/publish/${sceneId}/${isPublish}/${versionCode}`,
    method: 'get',
    config: { showLoading }
  });
// 城市模板--查询城市模板信息(发布与非发布)
export const getCityScenesOpen = (sceneId, largeScreenId, versionCode, showLoading = false) => {
  return request({
    url: `${system}/tCityScenes/open/${sceneId}/${largeScreenId}/${versionCode}`,
    method: 'get',
    // timeout: 1000,
    config: { showLoading }
  });
};
// 场景-传送
export const getCityScenesSend = (params, showLoading = true) => {
  return request({
    url: `${online}/tCityScenesAgg/transmission`,
    method: 'post',
    data: params,
    // timeout: 1000,
    config: { showLoading }
  });
};
// 场景-分享
export const getCityScenesShare = (params, showLoading = false) => {
  return request({
    url: `${system}/tCityScenes/share`,
    method: 'post',
    data: params,
    // timeout: 1000,
    config: { showLoading }
  });
};
// 场景-发布后访问校验
export const getOpenCheck = (params, showLoading = false) => {
  return request({
    url: `${online}/tCityScenesAgg/openCheck`,
    method: 'post',
    data: params,
    config: { showLoading }
  });
};
// 访问分享的city
export const getOpenCity = (params, showLoading = false) => {
  return request({
    url: `${online}/tCityScenesAgg/auth/open/city`,
    method: 'post',
    data: params,
    config: { showLoading }
  });
};
// 新增三维场景用例
export const addSceneTest = (data, showLoading = true) =>
  request({
    url: `${system}/city/api/save`,
    method: 'post',
    data,
    config: { showLoading }
  });
// 更新三维场景用例
export const updateSceneTest = (data, showLoading = true) =>
  request({
    url: `${system}/city/api/update`,
    method: 'put',
    data,
    config: { showLoading }
  });
// 查询api用例列表
export const getSceneTestList = (sceneId, type, showLoading = true) =>
  request({
    url: `${system}/city/api/list`,
    method: 'get',
    config: { showLoading }
  });
// 删除三维场景内的用例
export const deleteSceneTest = ({ id }, showLoading = true) =>
  request({
    url: `${system}/city/api/delete/${id}/`,
    method: 'delete',
    config: { showLoading }
  });
