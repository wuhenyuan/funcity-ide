/*
 * @Author: Su
 * @Date: 2021-11-18 11:59:52
 * @LastEditTime: 2022-09-28 11:54:33
 * @LastEditors: su
 * @Description:
 * @FilePath: \vue3_vite_template\src\components\ftChartBox\src\getOption.js
 */
// Charts 存放图表js文件
const requireComponent = import.meta.globEager('@/components/ftChartBox/Charts/*.js');
// 获取vue文件
const options = {};
const comMap = new Map();
Object.keys(requireComponent).forEach((fileName) => {
  const name = fileName.match(/\/([^/]*)\.\w+$/)[1];
  comMap.set(name, requireComponent[fileName]);
  options[name] = requireComponent[fileName];
  delete requireComponent[name];
});

export default comMap;
