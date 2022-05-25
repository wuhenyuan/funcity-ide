/*
 * @Author: Su
 * @Date: 2021-11-16 20:17:51
 * @LastEditTime: 2022-05-25 10:53:20
 * @LastEditors: su
 * @Description:
 * @FilePath: \fz_constructionIOC\src\views\index.js
 */
// 引入所有views-main下.vue文件
const requireComponent = import.meta.glob('./**/*.vue');
// 引入所有images下.png文件
const modules = import.meta.globEager('./../assets/image/**/*.png');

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
