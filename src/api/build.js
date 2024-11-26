/*
 * @Author: Su
 * @Date: 2023-10-26 16:30:12
 * @LastEditTime: 2024-06-06 16:24:30
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\api\build.js
 */
import request from '@/utils/axios';

const { VITE_APP_BASE_API } = process.env;
/**
 *  大屏封面-上传资源 关联资产库
 * fileType 文件类型 1.个人大屏文件,2.个人页面资产,3.个人场景资产,4.城市编辑器资产
 * resourceType	资源类型 0.三维模型,1.图片,2.视频，3.材质贴图，4.GEOJSON,5.压缩包(zip)
 * {
 * fileType：4,
 * file:'',
 * name:'',
 * resourceType:''
 * }
 * */
export const minioUploadFile = (params, loading = true) =>
  request({
    url: `/online/minioAgg/uploadFile`,
    method: 'post',
    data: params,
    config: { showLoading: loading }
    // headers: {
    //   'Content-Type': 'multipart/form-data'
    // }
  });
/**
 * 城市编辑器-上传资源
 * id 场景id
 * resourceType 资源类型 0.三维模型,1.图片,2.视频，3.材质贴图,4.geoJson
 */
export const vectorUploadFile = (params) =>
  request({
    url: `${VITE_APP_BASE_API}/vector-data/uploadFile`,
    method: 'post',
    data: params,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
export const getVisualAssetUsedSize = (data, base = '/minioAgg') =>
  request({
    url: `/online${base}/size/${data}`,
    method: 'get'
  });
export const cityScenesSave = (
  params = {
    id: 0,
    config: {},
    name: '',
    updatedTime: '',
    imgUrl: '',
    thumbnailUrl: '',
    backgroundUrl: '',
    styleType: 1,
    autoSavePic: true,
    viewSaving: true,
    waterMark: {}
  },
  showLoading = true
) => {
  return request({
    url: `${VITE_APP_BASE_API}/tCityScenes/edit`,
    method: 'post',
    data: params,
    config: { showLoading }
  });
};

// 场景表-通过id查询
export const cityScenesQueryById = (params) => {
  return request({
    url: `${VITE_APP_BASE_API}/tCityScenes/queryById?id=${params}`,
    method: 'get',
    config: { showLoading: false }
  });
};
// 城市编辑器图层-获取所有树列表
export const getAllCityLayersInExport = (
  moduleId = '65c33cd916eb443488832d0368813aac',
  stateId = 0
) => {
  return request({
    url: `${VITE_APP_BASE_API}/cityLayers/getAllCityLayers?moduleId=${moduleId}&stateId=${stateId}`,
    method: 'get',
    config: { showLoading: false }
  });
};
// 城市编辑器图层-获取所有树列表
export const getAllCityLayers = (
  moduleId = '65c33cd916eb443488832d0368813aac',
  stateId = 0,
  showLoading = false
) => {
  return request({
    url: `/online/tCityScenesAgg/getAllCityLayers?moduleId=${moduleId}&stateId=${stateId}`,
    method: 'get',
    config: { showLoading }
  });
};
// 城市编辑器图层-编辑---我的数据
export const getAllCityLayersEdit = (params, loading = false) => {
  return request({
    url: `${VITE_APP_BASE_API}/cityLayers/edit`,
    method: 'post',
    data: params,
    config: { showLoading: loading }
  });
};
// 城市编辑器图层-复制
/**
 * id 图层id
 * stateId 状态id
 * sourceStateId 源状态id
 */
export const getAllCityLayersCopy = (id, stateId = 0, sourceStateId) => {
  return request({
    url: `${VITE_APP_BASE_API}/cityLayers/copy?id=${id}&stateId=${stateId}&sourceStateId=${sourceStateId}&historyName=复制图层`,
    method: 'post',
    config: { showLoading: true }
  });
};
// 城市编辑器图层历史-按时间倒序查询
export const getQueryByTimeList = (params) => {
  return request({
    url: `${VITE_APP_BASE_API}/cityLayersHistory/queryByTimeList`,
    method: 'post',
    data: params,
    config: { showLoading: true }
  });
};
// 城市编辑器图层-添加
export const getLayersAdd = (params) => {
  return request({
    url: `${VITE_APP_BASE_API}/cityLayers/add`,
    method: 'post',
    data: params,
    config: { showLoading: true }
  });
};
// 城市编辑器图层-通过id删除
export const getLayersDelete = (params) => {
  return request({
    url: `${VITE_APP_BASE_API}/cityLayers/delete`,
    method: 'post',
    data: params,
    config: { showLoading: true }
  });
};
// 排序
export const getLayersSort = (params) => {
  return request({
    url: `${VITE_APP_BASE_API}/cityLayers/sort`,
    method: 'post',
    data: params,
    config: { showLoading: false }
  });
};
// 查询区域数据
export const getCityDistrict = (params) => {
  return request({
    url: `${VITE_APP_BASE_API}/cityCode/getCityDistrict?areaCode=${params}`,
    method: 'post',
    config: { showLoading: false }
  });
};
// 查询热门城市数据
export const getHotCity = () => {
  return request({
    url: `${VITE_APP_BASE_API}/cityCode/hotCity`,
    method: 'post',
    config: { showLoading: false }
  });
};
// 获取未购买的区域列表
export const getNotPurchaseArea = (moduleId, showLoading = false) => {
  return request({
    url: `/online/tCityScenesAgg/getNotPurchaseCityArea?moduleId=${moduleId}`,
    method: 'get',
    config: { showLoading }
  });
};
// 创建城市数据订单
export const createOrder = (data) => {
  Object.assign(data, { applicationCode: 'City' });
  return request({
    url: `/online/orderAgg/createCityDataOrder`,
    data,
    method: 'post',
    config: { showLoading: false }
  });
};

// 获取微信支付信息
export const getWxCode = (data) => {
  const { _t, orderNo, wayTrade, payChannelId } = data;
  return request({
    url: `/order/pay/qrPay?_t=${_t}&orderNo=${orderNo}&wayTrade=${wayTrade}&payChannelId=${payChannelId}`,
    method: 'get',
    config: { showLoading: false }
  });
};

// 获取支付宝网页
export const getPayCode = (data) => {
  const { _t, orderNo, wayTrade, payChannelId } = data;
  return request({
    url: `/order/pay/pagePay?_t=${_t}&orderNo=${orderNo}&wayTrade=${wayTrade}&payChannelId=${payChannelId}`,
    method: 'get',
    config: { showLoading: false }
  });
};

// 轮询支付状态
export const pollPay = (code) => {
  return request({
    url: `/order/order/getByOrderNo/${code}`,
    method: 'get',
    config: { showLoading: false }
  });
};

// // 场景-查询详细状态列表
// export const getCityLayersSceneList = (moduleId) => {
//   return request({
//     url: `${VITE_APP_BASE_API}/tCityLayersRelation/list?moduleId=${moduleId}`,
//     method: 'get',
//     config: { showLoading: false }
//   });
// };
// 场景-查询状态列表
export const getCityLayersConfigList = (moduleId) => {
  return request({
    url: `${VITE_APP_BASE_API}/cityLayers/getAllStateCityLayers?moduleId=${moduleId}`,
    method: 'get',
    config: { showLoading: false }
  });
};

// 场景-查询状态配置列表
export const getCityLayersRelationList = (moduleId) => {
  return request({
    url: `${VITE_APP_BASE_API}/tCityLayersRelation/list?moduleId=${moduleId}`,
    method: 'get',
    config: { showLoading: false }
  });
};

// 场景-状态改名
export const getCityLayersRelationEdit = (data) => {
  return request({
    url: `${VITE_APP_BASE_API}/tCityLayersRelation/edit`,
    data,
    method: 'put',
    config: { showLoading: false }
  });
};
// 场景-新增状态
export const getCityLayersRelationAdd = (data) => {
  return request({
    url: `${VITE_APP_BASE_API}/cityLayers/copyStateInfo`,
    method: 'post',
    data,
    config: { showLoading: true }
  });
};
// 场景-状态排序
export const getCityLayersRelationSort = (data) => {
  return request({
    url: `${VITE_APP_BASE_API}/tCityLayersRelation/sort`,
    method: 'post',
    data,
    config: { showLoading: false }
  });
};
export const getCopyLayers2StateTable = (data) => {
  return request({
    url: `${VITE_APP_BASE_API}/cityLayers/copyLayers2StateTable`,
    method: 'post',
    data,
    config: { showLoading: true }
  });
};
// 场景-查询状态详情
export const getCityLayersRelationSearch = (id) => {
  return request({
    url: `${VITE_APP_BASE_API}/tCityLayersRelation/queryById?id=${id}`,
    method: 'get',
    config: { showLoading: false }
  });
};
// 场景-删除状态及其内容
export const getCityLayersRelationDelete = (id) => {
  return request({
    url: `${VITE_APP_BASE_API}/tCityLayersRelation/delete?id=${id}`,
    method: 'delete',
    config: { showLoading: false }
  });
};
// 打包city配置
export const getCityConfig = (moduleId) =>
  request({
    url: `${VITE_APP_BASE_API}/tCityScenes/offlineConfig?moduleId=${moduleId}`,
    method: 'get'
  });
