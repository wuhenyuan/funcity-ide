/* eslint-disable no-bitwise */
/*
 * @Author: Su
 * @Date: 2024-03-12 10:27:12
 * @LastEditTime: 2024-05-29 11:43:44
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\utils\file.js
 */
import { getImageFromHdr } from '@/utils/hdrToImage';
import { setMinioUrl } from '@/config';
import JSZip from 'jszip';

export const downloadBase64Image = (base64, fileName) => {
  const a = document.createElement('a');
  a.href = base64;
  a.download = fileName;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};
/**
 * 导出JSON文件的方法，导出并直接进行下载
 *
 * @param {Array|Object|JSONString} 传入导出json文件的数据, 格式为json数组或json对象或者json字符串
 * @param {String}  导出json文件的文件名称
 */
export const exportFileJSON = (data = {}, filename = 'dataJSON.json') => {
  if (typeof data === 'object' || (Array.isArray(data) && typeof data[0] === 'object'))
    // eslint-disable-next-line no-param-reassign
    data = JSON.stringify(data, null, 4);

  // 导出数据
  const blob = new Blob([data], { type: 'text/json' });
  const clickEvent = new MouseEvent('click');
  const a = document.createElement('a');

  a.download = filename;
  a.href = window.URL.createObjectURL(blob);
  a.dataset.downloadurl = ['text/json', a.download, a.href].join(':');
  a.dispatchEvent(clickEvent);
};

/**
 * base64压缩
 * @param {*} str
 * @param {*} characters
 * @returns
 */
export const base64Encode = (str) => {
  let base64 = '';
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  const len = str.length;
  let i = 0;

  while (i < len) {
    const byte1 = str.charCodeAt((i += 1)) & 0xff;
    if (i === len) {
      base64 += characters.charAt(byte1 >> 2);
      base64 += characters.charAt((byte1 & 0x3) << 4);
      base64 += '==';
      break;
    }

    const byte2 = str.charCodeAt((i += 1));
    if (i === len) {
      base64 += characters.charAt(byte1 >> 2);
      base64 += characters.charAt(((byte1 & 0x3) << 4) | ((byte2 & 0xf0) >> 4));
      base64 += characters.charAt((byte2 & 0xf) << 2);
      base64 += '=';
      break;
    }

    const byte3 = str.charCodeAt((i += 1));
    base64 += characters.charAt(byte1 >> 2);
    base64 += characters.charAt(((byte1 & 0x3) << 4) | ((byte2 & 0xf0) >> 4));
    base64 += characters.charAt(((byte2 & 0xf) << 2) | ((byte3 & 0xc0) >> 6));
    base64 += characters.charAt(byte3 & 0x3f);
  }

  return base64;
};
/** base64 转 File 对象
   /* @param data base64
   /* @param filename 自定义文件名
   /* @return File 对象
   */
export const base64ToFile = (data, filename) => {
  const arr = data.split(',');
  const mime = arr[0].match(/:(.*?);/)[1];
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  const suffixArr = mime.split('/');
  let name = '';
  if (suffixArr.length && !filename) {
    const suffix = suffixArr[suffixArr.length - 1];
    // eslint-disable-next-line prefer-template
    name = new Date().getTime() + '-' + Math.floor(Math.random() * 10000) + '.' + suffix;
  }
  // eslint-disable-next-line no-plusplus
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new File([u8arr], name, { type: mime });
};

// file转base64
export const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => resolve(event.target.result);
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
};
export const getHDRUrl = (url) => {
  const isHDR = url.indexOf('.hdr') >= 0;
  let fullUrl = '';
  getImageFromHdr(url).then((res) => {
    fullUrl = res;
  });
  return isHDR ? fullUrl : url;
};
// 返回文件完整链接
export const getFileUrl = (url) => {
  if (typeof url !== 'string') return '';
  return url?.match(/(^http:\/\/|^https:\/\/|^\/\/|data:image\/)/) ? url : setMinioUrl(url);
};

// 返回accept
export const acceptList = (list) => {
  let res = list;
  if (Array.isArray(list)) {
    res = list.join(',');
  }
  return res;
};
// 截取视频第一帧作为封面图 然后转成base64
export function getVideoBase64(url, type = 'jpeg') {
  return new Promise((resolve) => {
    let dataURL = '';
    const video = document.createElement('video');
    video.setAttribute('crossOrigin', 'anonymous'); // 处理跨域
    video.setAttribute('src', url);
    video.setAttribute('preload', 'auto');
    video.addEventListener('loadeddata', () => {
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

export function registerJs(url) {
  return new Promise((resolve, reject) => {
    const id = url.replace(/\/|\./g, '');
    if (document.getElementById(id)) {
      resolve(url);
    } else {
      const dom = document.createElement('script');
      dom.id = id;
      dom.defer = true;
      dom.type = 'text/javascript';
      dom.src = url;
      document.head.appendChild(dom);

      dom.onload = () => {
        resolve(url);
      };
      dom.onerror = (err) => {
        reject(err);
      };
    }
  });
}
/**
 * @method 按需加载多个文件
 * @param list 文件路径
 * */
export async function registerJsList(list) {
  try {
    return await Promise.all(list.map((item) => registerJs(item)));
  } catch (err) {
    console.log(err);
    throw err;
  }
}

// zip解压
export const readAndUnzip = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsArrayBuffer(file);
    reader.onload = async (event) => {
      try {
        const zip = await JSZip.loadAsync(event.target.result);
        resolve(zip);
      } catch (error) {
        reject(error);
      }
    };
  });
};

// 获取文件格式
export const getFileType = (res) => {
  if (!res || typeof res !== 'string') return null;
  const regex = /\.(\w+)$/;
  const match = res.match(regex);
  return match ? match[1] : null;
};
