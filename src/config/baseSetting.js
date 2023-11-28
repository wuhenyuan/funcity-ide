/*
 * @Author: your name
 * @Date: 2023-04-23 14:08:27
 * @LastEditTime: 2023-11-28 10:59:04
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\config\baseSetting.js
 */

import IconModal from '@/assets/images/assets-icon-modal.png';
import IconPicture from '@/assets/images/assets-icon-picture.png';
import IconVideo from '@/assets/images/assets-icon-video.png';
import IconChartlet from '@/assets/images/assets-icon-chartlet.png';
// 素材类型
export const materialTypeOptions = [
  {
    value: '1',
    label: '图片', // 场景资产下特殊点，改为“图标”
    icon: IconPicture
  },
  {
    value: '2',
    label: '视频',
    icon: IconVideo
  },
  {
    value: '0',
    label: '模型',
    icon: IconModal
  },
  {
    value: '3',
    label: '材质贴图',
    icon: IconChartlet
  }
];

// 获取素材类型的icon
export function getMaterialTypeIcon(val) {
  return materialTypeOptions.find((item) => item.value === String(val))?.icon || IconPicture;
}

// 截取视频第一帧作为封面图 然后转成base64
export function getVideoBase64(url, type = 'jpeg') {
  return new Promise(function (resolve) {
    let dataURL = '';
    const video = document.createElement('video');
    video.setAttribute('crossOrigin', 'anonymous'); // 处理跨域
    video.setAttribute('src', url);
    video.setAttribute('preload', 'auto');
    video.addEventListener('loadeddata', function () {
      const canvas = document.createElement('canvas');
      const width = video.videoWidth || 400; // canvas的尺寸和图片一样
      const height = video.videoHeight || 240; // 设置默认宽高为  400  240
      canvas.width = width;
      canvas.height = height;
      canvas.getContext('2d').drawImage(video, 0, 0, width, height); // 绘制canvas
      dataURL = canvas.toDataURL(`image/${type}`); // 转换为base64
      resolve(dataURL);
    });
  });
}
