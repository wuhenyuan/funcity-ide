import request from '@/utils/axios';

/* 三维场景--场景系统资产 */
export const getPublicResourceDetailList = (data, showLoading = true) =>
  request({
    url: `/bi-system/scene/publicResource/page`,
    method: 'post',
    data,
    config: { showLoading }
  });
