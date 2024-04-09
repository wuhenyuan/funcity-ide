/* eslint-disable no-bitwise */
/*
 * @Author: your name
 * @Date: 2021-05-13 16:35:26
 * @LastEditTime: 2024-04-09 15:39:46
 * @LastEditors: cy
 * @Description: In User Settings Edit
 * @FilePath: \funcity-ide\src\utils\util.js
 */

// 字符串转json
// eslint-disable-next-line import/prefer-default-export
export const strToJson = (str) => {
  const a1 = str.replace('[', '').replace(']', '');
  const arr = a1.split(',');

  return arr.map((item) => {
    return item.replace(/^\s+|\s+$/g, '');
  });
};
