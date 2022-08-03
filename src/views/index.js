/*
 * @Author: Su
 * @Date: 2021-11-16 20:17:51
 * @LastEditTime: 2022-08-03 11:50:41
 * @LastEditors: su
 * @Description:
 * @FilePath: \vue3_vite_template\src\views\index.js
 */
// 引入所有views-main下.vue文件
const requireComponent = import.meta.glob('./**/*.vue');
// 引入所有images下.png文件
const modulesPng = import.meta.globEager('./../assets/images/**/*.png');
const modulesJpg = import.meta.globEager('./../assets/images/**/*.jpg');

const modules = { ...modulesPng, ...modulesJpg };
// 获取vue文件
const comMap = new Map();
Object.keys(requireComponent).forEach((fileName) => {
  const name = fileName.match(/\/([^/]*)\.\w+$/)[1];
  comMap.set(name, fileName);
});
const getUrl = (name) => {
  return comMap.get(name);
};
// 获取png图片地址
const imageUrlMap = new Map();
Object.keys(modules).forEach((fileName) => {
  const imgName = fileName.match(/\/([^/]*)\.\w+$/)[1];
  imageUrlMap.set(imgName, modules[fileName].default);
});
const getSrc = (name) => {
  return imageUrlMap.get(name);
};
export { requireComponent, getUrl, getSrc };
