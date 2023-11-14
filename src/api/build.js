/*
 * @Author: Su
 * @Date: 2023-10-26 16:30:12
 * @LastEditTime: 2023-11-13 09:56:05
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\api\build.js
 */
import request from '@/utils/axios';

export const cityScenesSave = (
  params = {
    id: 0,
    config: {},
    name: '',
    updatedTime: '',
    imgUrl: '',
    thumbnailUrl: '',
    backgroundUrl: ''
  }
) => {
  return request({
    url: '/bi-system/tCityScenes/edit',
    method: 'post',
    data: params,
    config: { showLoading: true }
  });
};

// 场景表-通过id查询
export const cityScenesQueryById = (params) => {
  return request({
    url: `/bi-system/tCityScenes/queryById?id=${params}`,
    method: 'get',
    config: { showLoading: true }
  });
};
// 城市编辑器图层-获取所有树列表
export const getAllCityLayers = (moduleId = '65c33cd916eb443488832d0368813aac') => {
  return request({
    url: `/bi-system/cityLayers/getAllCityLayers?moduleId=${moduleId}`,
    method: 'get',
    config: { showLoading: true }
  });
};
