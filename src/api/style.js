import request from '@/utils/axios';

// 城市风格列表
export const cityStyleList = (params) =>
  request({
    url: `/bi-system/cityStyle/list`,
    method: 'post',
    data: params
  });

// 城市风格查询
export const cityStyleChat = (id) =>
  request({
    url: `/bi-system/cityStyle/queryById?id=${id}`,
    method: 'get'
  });
