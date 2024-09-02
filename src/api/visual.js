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
    timeout: 0,
    config: { showLoading }
  });
};
