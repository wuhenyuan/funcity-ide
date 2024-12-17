/*
 * @Date: 2024-11-25 15:13:58
 * @LastEditors: su su@frontop.cn
 * @LastEditTime: 2024-11-25 15:45:40
 * @FilePath: \funcity-ide\src\views\build\components\configuration\index.js
 * @Description: 组件配置 后续优化，文件名模糊大小写
 */

// 引入所有views-main下.vue文件
const requireComponent = import.meta.glob('./*.vue');

// 获取vue文件，并处理异常
const comMap = new Map();

try {
  Object.keys(requireComponent).forEach((fileName) => {
    const match = fileName.match(/\/([^/]*)\.\w+$/);
    if (match) {
      const name = match[1];
      comMap.set(name.toLowerCase(), fileName);
    } else {
      console.warn(`文件名格式不符合预期: ${fileName}`);
    }
  });
} catch (error) {
  console.error('读取文件时发生错误: ', error);
}

const getUrl = (name) => {
  // name 可能是大小写不敏感的，需要统一转为小写
  const url = comMap.get(name.toLowerCase());
  if (!url) {
    console.error(`未找到对应的URL: ${name}`);
    return null; // 或者根据需要返回一个默认值
  }
  return url;
};

export { requireComponent, getUrl };
