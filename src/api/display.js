/*
 * @Author: Su
 * @Date: 2023-10-20 16:57:26
 * @LastEditTime: 2023-11-22 11:58:25
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\api\display.js
 */
import request from '@/utils/axios';
import { setBaseName } from '@/config';

const { online, suffix } = setBaseName;
const { VITE_APP_BASE_API } = process.env;
// 场景-添加
export const cityScenesAdd = (params) => {
  return request({
    url: `${online}/tCityScenes${suffix}/add`,
    method: 'post',
    data: params,
    config: { showLoading: true }
  });
};
// 场景-复制
export const cityScenesCopy = (params) => {
  return request({
    url: `${online}/tCityScenes${suffix}/copy`,
    method: 'post',
    data: params,
    config: { showLoading: true }
  });
};
// 场景-编辑
export const cityScenesEdit = (params, showLoading = true) => {
  return request({
    url: `${VITE_APP_BASE_API}/tCityScenes/edit`,
    method: 'post',
    data: params,
    config: { showLoading }
  });
};
// 场景表-分页列表查询,排序sortType：（操作时间升序：1；操作时间降序：2；创建时间升序：3；创建时间降序：4）
export const cityScenesList = (params) => {
  return request({
    url: `${VITE_APP_BASE_API}/tCityScenes/list`,
    method: 'post',
    data: {
      ...params
    },
    config: { showLoading: true }
  });
};

// 场景表-通过id删除
export const cityScenesDelete = (params) => {
  return request({
    url: `${VITE_APP_BASE_API}/tCityScenes/delete?id=${params}`,
    method: 'post',
    config: { showLoading: true }
  });
};
// 场景表-批量删除
export const cityScenesDeleteBatch = (params) => {
  return request({
    url: `${VITE_APP_BASE_API}/tCityScenes/deleteBatch?ids=${params}`,
    method: 'post',
    data: params,
    config: { showLoading: true }
  });
};
// 城市编辑器图层-初始化接口
export const cityLayersinit = (moduleId, params) => {
  return request({
    url: `${VITE_APP_BASE_API}/cityLayers/init?moduleId=${moduleId}&stateId=0`,
    method: 'post',
    data: { data: params },
    config: { showLoading: true }
  });
};
// 城市模板-查询
export const getCityScenesList = (params, showLoading = false) => {
  return request({
    url: `${VITE_APP_BASE_API}/tCityScenes/queryModel`,
    method: 'post',
    data: {
      ...params
    },
    config: { showLoading }
  });
};
// 城市模板--发布
export const cityScenePublish = (sceneId, isPublish = true, versionCode, showLoading = true) =>
  request({
    url: `${VITE_APP_BASE_API}/tCityScenes/publish/${sceneId}/${isPublish}/${versionCode}`,
    method: 'get',
    config: { showLoading }
  });
// 城市模板--查询城市模板信息(发布与非发布)
export const getCityScenesOpen = (sceneId, largeScreenId, versionCode, showLoading = false) => {
  return request({
    url: `${VITE_APP_BASE_API}/tCityScenes/open/${sceneId}/${largeScreenId}/${versionCode}`,
    method: 'get',
    timeout: 0,
    config: { showLoading }
  });
};

// 分组查询
export const getCityGroupList = () => {
  return request({
    url: `${VITE_APP_BASE_API}/cityGroup/group/list`,
    method: 'get',
    config: { showLoading: true }
  });
};
// 分组新增
export const cityGroupAdd = (params) => {
  return request({
    url: `${VITE_APP_BASE_API}/cityGroup/add`,
    method: 'post',
    data: params,
    config: { showLoading: true }
  });
};
// 删除分组
export const cityGroupDelete = (params, deleted = true) => {
  return request({
    url: `${VITE_APP_BASE_API}/cityGroup/delete/${params}/${deleted}`,
    method: 'delete',
    config: { showLoading: true }
  });
};

// 分组编辑
export const cityGroupUpadte = (params) => {
  return request({
    url: `${VITE_APP_BASE_API}/cityGroup/edit`,
    method: 'put',
    data: params,
    config: { showLoading: true }
  });
};
