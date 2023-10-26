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
  console.log('params', params);

  return request({
    url: '/bi-system/tCityScenes/add',
    method: 'post',
    ...params
  });
};

// 场景表-通过id查询
export const cityScenesQueryById = (params) => {
  return request({
    url: '/bi-system/tCityScenes/queryById',
    method: 'get',
    data: params,
    config: { showLoading: true }
  });
};
