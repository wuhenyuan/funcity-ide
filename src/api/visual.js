import request from '@/utils/axios';

// 城市模板--发布
export const cityScenePublish = (sceneId, isPublish = true, versionCode = 1, showLoading = true) =>
  request({
    url: `/bi-system/tCityScenes/publish/${sceneId}/${isPublish}/${versionCode}`,
    method: 'get',
    config: { showLoading }
  });
// 城市模板--查询城市模板信息(发布与非发布)
export const getCityScenesOpen = (sceneId, largeScreenId, versionCode, showLoading = false) => {
  return request({
    url: `/bi-system/tCityScenes/open/${sceneId}/${largeScreenId}/${versionCode}`,
    method: 'get',
    // timeout: 1000,
    config: { showLoading }
  });
};
// 场景-传送
export const getCityScenesSend = (params, showLoading = false) => {
  return request({
    url: `/bi-system/tCityScenes/transmission`,
    method: 'post',
    data: params,
    // timeout: 1000,
    config: { showLoading }
  });
};
// 场景-分享
export const getCityScenesShare = (params, showLoading = false) => {
  return request({
    url: `/bi-system/tCityScenes/share`,
    method: 'post',
    data: params,
    // timeout: 1000,
    config: { showLoading }
  });
};
