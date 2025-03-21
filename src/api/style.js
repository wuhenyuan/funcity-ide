/*
 * @Author: Su
 * @Date: 2024-02-04 17:32:19
 * @LastEditTime: 2024-02-21 14:23:06
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\api\style.js
 */
import request from '@/utils/axios';
import { setBaseName } from '@/config';

const { system } = setBaseName;
// 城市风格列表
export const cityStyleList = (params) =>
  request({
    url: `${system}/cityStyle/list`,
    method: 'post',
    data: params
  });

// 城市风格查询
export const cityStyleChat = (id) =>
  request({
    url: `${system}/cityStyle/queryById?id=${id}`,
    method: 'get'
  });
