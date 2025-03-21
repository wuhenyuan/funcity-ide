/*
 * @Author: your name
 * @Date: 2022-01-11 18:00:03
 * @LastEditTime: 2025-03-21 09:58:23
 * @LastEditors: su su@frontop.cn
 * @Description: 大屏应用相关接口
 * @FilePath: \funcity-ide\src\api\asset.js
 */
import request from '@/utils/axios';

const {
  NODE_ENV,
  VITE_APP_BASE_API,
  VITE_APP_MINIO_BASE_URL,
  VITE_APP_MINIO_DEFAULT_PREFIX,
  VITE_APP_RESOURCE_BASE_URL
} = process.env || {};
const { WEB_APP_MINIO_BASE_URL, WEB_APP_MINIO_DEFAULT_PREFIX, WEB_APP_RESOURCE_BASE_URL } =
  window.webconfig || {};
// 分组列表数据
export const getAssetsGroup = (base = `/minioGroup`) =>
  request({
    url: `${VITE_APP_BASE_API}${base}/list`,
    method: 'get'
  });

// 新增分组
export const addAssetsGroup = (data, base = `/minioGroup`) =>
  request({
    url: `${VITE_APP_BASE_API}${base}/add`,
    method: 'post',
    data: {
      ...data
    }
  });
// 更新分组
export const editAssetsGroup = (data, base = `/minioGroup`) =>
  request({
    url: `${VITE_APP_BASE_API}${base}/edit`,
    method: 'post',
    data: {
      ...data
    }
  });
// 删除分组
export const deleteAssetsGroup = (data, base = `/minioGroup`) =>
  request({
    url: `${VITE_APP_BASE_API}${base}/delete/${data.id || ''}`,
    method: 'delete'
  });
// 批量删除分组
export const deleteBatchGroup = (data, base = `/minioGroup`) =>
  request({
    url: `${VITE_APP_BASE_API}${base}/deleteBatch`,
    method: 'delete',
    data: {
      ...data
    }
  });
// 素材列表数据
export const getVisualAssetDetailList = (data, base = '/minio') =>
  request({
    url: `${VITE_APP_BASE_API}${base}/page`,
    method: 'post',
    data: {
      ...data
    },
    config: { showLoading: false }
  });
// 获取某个素材详情
export const getVisualAssetsDetail = (data, base = '/minio') =>
  request({
    url: `${VITE_APP_BASE_API}${base}/info/${data.id || ''}`,
    method: 'get'
  });
// 上传素材
export const addVisualAssetsDetail = (data, base = '/minio') =>
  request({
    url: `${VITE_APP_BASE_API}${base}/uploadFile`,
    method: 'post',
    timeout: 0,
    data,
    config: { showLoading: true }
  });
// 更新素材
export const updateVisualAssetsDetail = (data, base = '/minio') =>
  request({
    url: `/online${base}Agg/updateFile`,
    method: 'post',
    timeout: 0,
    data,
    config: { showLoading: true }
  });
// 删除素材
export const deleteVisualAssetDetail = (data, base = '/minio') =>
  request({
    url: `${VITE_APP_BASE_API}${base}/deleteFile/${data.id || ''}`,
    method: 'delete',
    config: { showLoading: true }
  });
// 批量删除素材
export const deleteBatchVisualAssetDetail = (data, base = '/minio') =>
  request({
    url: `${VITE_APP_BASE_API}${base}/deleteBatch`,
    method: 'delete',
    data,
    config: { showLoading: true }
  });
// 复制资产
export const copyVisualAssetDetail = (data, base = '/minio') =>
  request({
    url: `${VITE_APP_BASE_API}${base}/copy/${data.id || ''}`,
    method: 'post',
    config: { showLoading: true }
  });
// 复制文件到某个应用下
export const copyFile = (data, base = '/avue/largeScreen') =>
  request({
    url: `${VITE_APP_BASE_API}${base}/copyFile`,
    method: 'post',
    data: {
      ...data
      //   size: 100,
      //   current: 1
    }
  });
// 文件解压
export const copyFileToVector = (data, base = '/vector-data') =>
  request({
    url: `${VITE_APP_BASE_API}${base}/copyFile?${data}`,
    method: 'post',
    config: { showLoading: true }
  });
// 解析文件-返回GeoJson格式
export const analysisFile = (data, base = '/vector-data') =>
  request({
    url: `${VITE_APP_BASE_API}${base}/analysisFile`,
    method: 'post',
    data,
    config: { showLoading: true }
  });

// 大屏系统资产-系统资产分组列表
export const getMinioLargeSystemGroupList = (data, base = '/minioLargeSystem') =>
  request({
    url: `${VITE_APP_BASE_API}${base}/groupList`,
    method: 'post'
  });
// 大屏系统资产-系统资产分页
export const getMinioLargeSystemPage = (data, base = '/minioLargeSystem') => {
  request({
    url: `${VITE_APP_BASE_API}${base}/page`,
    method: 'post',
    data,
    config: { showLoading: false }
  });
};

// minio三维场景中间表-增加
export const addMinioScene = (data, base = `/minioScene`) => {
  request({
    url: `${VITE_APP_BASE_API}${base}/add`,
    method: 'post',
    data: {
      ...data
    }
  });
};
// minio三维场景中间表-复制
export const copyMinioScene = (data, base = `/minioScene`) =>
  request({
    url: `${VITE_APP_BASE_API}${base}/copy/${data?.id || ''}`,
    method: 'post'
  });
// minio三维场景中间表-删除
export const deleteMinioScene = (data, base = `/minioScene`) =>
  request({
    url: `${VITE_APP_BASE_API}${base}/delete/${data?.id || ''}`,
    method: 'post'
  });
// minio获取文件大屏使用情况-删除
export const minioGetLargeUse = (data, base = '/minio') =>
  request({
    url: `${VITE_APP_BASE_API}${base}/getLargeUse/${data?.id || ''}`,
    method: 'get',
    data: {
      ...data
    }
  });

// 三维系统资产-查询列表-分页
export const getPublicResourcePage = (data, base = '/scene') =>
  request({
    url: `${VITE_APP_BASE_API}${base}/publicResource/page`,
    method: 'post',
    data: {
      ...data
    }
  });
// 资产-拷贝--新增为场景资产
export const getObjectSave = (data, loading = false) =>
  request({
    url: `${VITE_APP_BASE_API}/city/object/save`,
    method: 'post',
    data: {
      ...data
    },
    config: { showLoading: loading }
  });

/**
 * getFile
 * @param {*} url
 * @returns
 */
export const getFile = (url) =>
  request({
    url:
      (WEB_APP_MINIO_BASE_URL || VITE_APP_MINIO_BASE_URL) +
      (WEB_APP_MINIO_DEFAULT_PREFIX || VITE_APP_MINIO_DEFAULT_PREFIX) +
      url,
    method: 'get',
    timeout: 0,
    responseType: 'blob'
  });

/**
 * getJSFile
 * @param {*} url
 * @returns
 */
export const getJSFile = (url) =>
  request({
    url: `${
      NODE_ENV === 'production'
        ? WEB_APP_RESOURCE_BASE_URL || VITE_APP_RESOURCE_BASE_URL
        : // eslint-disable-next-line no-restricted-globals
          location.origin
    }${url}`,
    method: 'get',
    timeout: 0,
    responseType: 'blob'
  });

/**
 * downloadFile
 * @param {*} formData (fileName和folder)
 * @returns 输出一个zip包地址
 */
export const downloadFile = (formData) =>
  request({
    url: '/online/minioAgg/downloadFile',
    method: 'post',
    timeout: 0,
    data: formData
  });
// 打包City应用文件
export const packageCityFile = (moduleId, exportType = 0) =>
  request({
    url: `/online/tCityScenesAgg/package?moduleId=${moduleId}&exportType=${exportType}&applicationCode=City`,
    method: 'get'
  });
/**
 * getZipFile
 * @param {*} url
 * @returns
 */
export const getZipFile = (url) =>
  request({
    url,
    method: 'get',
    timeout: 0,
    responseType: 'blob'
  });
