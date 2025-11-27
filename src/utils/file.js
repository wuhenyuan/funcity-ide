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
import { ElMessage, ElNotification } from 'element-plus';
import JSZip from 'jszip';
import { downloadFile, getFile, getJSFile } from '@/api/asset';
import { fileContent, publicFileList, skytexture } from '@/utils/fileString';
import { deleteActive } from '@/utils/auth';
// eslint-disable-next-line import/no-extraneous-dependencies
import { saveAs } from 'file-saver';
import { getCityConfig } from '@/api/build';
import { roleEquitiesMessage } from '@/option/applicationConfig';
import html2canvas from 'html2canvas';
import { snapdom } from '@zumer/snapdom';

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

// 默认配置
let exportNotify = null;
let outputName = '';
const dist = 'resources/app/dist';
const defaultPage = 'index.html';

// 通知提示
export const setExportNotify = (isShow, name, progress) => {
  if (isShow) {
    if (progress) {
      document.querySelector('.notification-info').innerHTML = `<div>
           <div style="color: #555c75; font-size: 16px; font-weight: 600">导出进度</div>
           ${name} 正在构建 <span style="color: #555c75; font-weight: 600">${progress}%</span>，请稍等!
         </div>`;
      return;
    }
    exportNotify = ElNotification({
      title: '',
      dangerouslyUseHTMLString: true,
      message: `<div class="notification-info">
                  <div style="color: #555c75; font-size: 16px; font-weight: 600">导出进度</div>
                  ${name} 正在构建 <span style="color: #555c75; font-weight: 600">${
        progress || parseInt(String(Math.random() * 10), 10)
      }%</span>，请稍等!
                </div>`,
      customClass: 'el-notification-custom',
      position: 'bottom-right',
      duration: 0 // 显示时间, 毫秒。设为 0 则不会自动关闭
    });
  } else {
    exportNotify.close();
    exportNotify = null;
    ElMessage({
      type: 'success',
      message: '导出完成，如果浏览器提示下载请允许！'
    });
  }
};

// 返回minio匹配的资源路径集合
const returnMinioList = (str) => {
  // 判断当前str是否是字符串 否则将其转换为字符串
  const data = typeof str === 'string' ? str : JSON.stringify(str);
  // 正则匹配 version-test，不包含单引号或双引号
  const regex =
    /version-test[^'"\\]+\.(gif|svg|png|jpg|jpeg|webm|mp4|glb|gltf|hdr|CUBE|db|webp|mov|geojson|ftg|fbx|splat|ply|ksplat)/g;
  // 正则匹配 city-data，不包含单引号或双引号
  const regexCityData =
    /city-data[^'"\\]+\.(gif|svg|png|jpg|jpeg|webm|mp4|glb|gltf|hdr|CUBE|db|webp|mov|geojson|ftg|fbx|splat|ply|ksplat)/g;
  // 筛选并去重，排除天空盒中资源地址未结束的情况
  return [...new Set([...data.matchAll(regex), ...data.matchAll(regexCityData)])]
    .filter((item) => !item[0].includes('version-test/assets/scene/skyTextures/'))
    .map((match) => {
      return match[0].replaceAll('version-test', '');
    });
};

// 下载资源文件zip包
const resDownloadFile = async (folder, fileName, config) => {
  /**
   * @param fileName 需要下载的文件列表名，多个文件，逗号隔开
   * @param type 类型：0-其他下载；1-导出
   * @param id 场景id
   * @param exportType 导出类型 0-应用文件；1-离线文件；2-本地Nginx服务器；3-客户端exe程序；4-三维场景
   * @param domain 场景类型 scene-三维场景；large_screen-大屏应用;city 城市场景
   * @param name 场景名称
   * @param applicationCode 应用编码
   * @returns 输出一个zip包地址
   */
  const params = {
    fileName,
    type: 1,
    id: config.id,
    exportType: config.exportType,
    domain: 'cityScene',
    name: config.name,
    applicationCode: 'City'
  };
  // eslint-disable-next-line no-return-await
  return await downloadFile(params).then(async (res) => {
    if (!res?.data?.result) return;
    if (res.data.code === 984) {
      await roleEquitiesMessage({
        msg: `当前该用户已无导出City次数！`,
        btn: '立即升级',
        cancelBtn: '取消'
      });
      return;
    }
    if (res.data.code === 500) {
      // eslint-disable-next-line consistent-return
      return ElMessage.error(res.data.message);
    }
    // eslint-disable-next-line consistent-return
    return getFile(res.data.result.replace('version-test/', '')).then((file) => file.data);
  });
};
const getPackageAssetsDir = (field) => {
  const assetPaths = {
    package_exe: 'resources/app/dist/assets',
    package_nginx: 'html/assets',
    default: 'assets'
  };
  return assetPaths[field] || assetPaths.default;
};

/**
 * 下载本地资源库
 * * @param {*} { zip, fileNameList }
 * * @return {*}
 */
export const downloadFileForOffline = async ({
  zip,
  config,
  fileNameList,
  publicFileLibrary,
  outputType
}) => {
  const resource = await resDownloadFile('', [...new Set(fileNameList)].join(','), config);
  setExportNotify(true, outputName, parseInt(String(Math.random() * 10 + 80), 10));
  // 存放资源的目录
  const assetsDir = zip.folder(getPackageAssetsDir(outputType));
  const files = new window.File([resource], outputName, { type: 'zip' });
  await assetsDir
    .loadAsync(files)
    .then(() => true)
    .catch(() => false);

  // 本地引用库
  let addTotal = 0; // 文件插入时序
  async function addPublicFileLibrary() {
    // eslint-disable-next-line no-restricted-syntax
    for await (const item of publicFileLibrary) {
      try {
        const data = await getJSFile(item.filepath);
        setExportNotify(true, outputName, parseInt(String(Math.random() * 10 + 90), 10));
        let fileDir =
          outputType === 'package' ? zip : zip.folder(outputType === 'package_exe' ? dist : 'html');
        // 目录分割
        const fileDirArr = item.filedir.split('/');
        // 目录创建
        fileDirArr.forEach((dir) => {
          if (dir) fileDir = fileDir.folder(dir);
        });
        // 目录下添加文件
        fileDir.file(item.filename, data.data);
      } catch (e) {
        console.log('文件异常：', e);
      } finally {
        addTotal += 1;
      }
    }
    // 添加文件结束后执行导出
    if (addTotal === publicFileLibrary.length) {
      await deleteActive('versionCode');
      await setExportNotify(false);
      // 在当前的文件夹级别生成一个完整的Zip文件
      zip.generateAsync({ type: 'blob' }).then((content) => {
        saveAs(content, `${outputName}.zip`);
      });
    }
  }
  await addPublicFileLibrary();
};

// city特制，为了解决老旧模版没有skycloud的IMGURL字段的问题
const updataOldConfig = (scenes) => {
  return scenes.map((scene) => {
    const newscene = scene;
    const skycloudconfig = JSON.parse(newscene.environment.skyCloud);
    skycloudconfig.imageUrl = skycloudconfig.imageUrl
      ? skycloudconfig.imageUrl
      : 'version-test/assets/scene/skyTextures/';
    newscene.environment.skyCloud = JSON.stringify(skycloudconfig);
    return newscene;
  });
};

const outputZip = async (mode, outputType) => {
  const zip = new JSZip();
  let modeStr = JSON.stringify(updataOldConfig(mode.scenes));
  const modeList = [...returnMinioList(modeStr), ...skytexture]; // 返回minio匹配的资源路径集合
  modeStr = modeStr.replaceAll(/(version-test\/)|(metahuman\/public\/)/g, './assets/'); // 统一匹配资源路径
  const publicFileLibrary = [...publicFileList];
  const cdnFile = await getFile('assets/public/cdn-city-draco.zip').then((res) => res.data);
  setExportNotify(true, outputName, parseInt(String(Math.random() * 10 + 50), 10));
  let exportType = 1;
  switch (outputType) {
    case 'package_file':
      exportType = 0;
      break;
    case 'package':
      exportType = 1;
      zip.file(
        'view.js',
        `const option = ${JSON.stringify({
          config: mode.config,
          scenes: JSON.parse(modeStr)
        })}; window.allCptsData = option.component; window.isHiddenLoading = option.isHiddenLoading;`
      );
      zip.file(defaultPage, fileContent(outputName));
      await zip
        .folder('public')
        .loadAsync(cdnFile)
        .then(() => true)
        .catch(() => false);
      break;
    case 'package_exe':
      exportType = 3;
      // eslint-disable-next-line no-case-declarations
      const electronFile = await getFile('assets/public/FrontopBI-win32-x64.zip').then(
        (res) => res.data
      );
      setExportNotify(true, outputName, parseInt(String(Math.random() * 10 + 60), 10));
      // 解压electron基础包并整合
      await zip
        .loadAsync(electronFile)
        .then(() => true)
        .catch(() => false);
      await zip
        .folder('resources/app/dist/public')
        .loadAsync(cdnFile)
        .then(() => true)
        .catch(() => false);
      zip
        .folder(dist)
        .file(
          'view.js',
          `const option = ${modeStr}; window.allCptsData = option.component; window.isHiddenLoading = option.isHiddenLoading;`
        );
      zip.folder(dist).file(defaultPage, fileContent(outputName));
      break;
    case 'package_nginx':
      exportType = 2;
      // eslint-disable-next-line no-case-declarations
      const nginxFile = await getFile('assets/public/FunBI-nginx-x64.zip').then((res) => res.data);
      setExportNotify(true, outputName, parseInt(String(Math.random() * 10 + 60), 10));
      // 解压electron基础包并整合
      await zip
        .loadAsync(nginxFile)
        .then(() => true)
        .catch(() => false);
      await zip
        .folder('html/public')
        .loadAsync(cdnFile)
        .then(() => true)
        .catch(() => false);
      zip
        .folder('html')
        .file(
          'view.js',
          `const option = ${modeStr}; window.allCptsData = option.component; window.isHiddenLoading = option.isHiddenLoading;`
        );
      zip.folder('html').file(defaultPage, fileContent(outputName));
      break;
    default:
      break;
  }
  await downloadFileForOffline({
    zip,
    config: { ...mode.config, exportType },
    fileNameList: modeList,
    publicFileLibrary,
    outputType
  });
};

export const outputExportFile = async (id, name, type, application) => {
  outputName = name || 'FunCity';
  const outputType = type || 'package';
  let data = null;
  const { exportCity, userName } = application.userInfo;
  const { exportCityScenesNum } = application;
  if (JSON.parse(exportCity).length >= exportCityScenesNum && !exportCity.includes(id)) {
    await roleEquitiesMessage({
      msg: `当前该用户【${userName}】已无导出City次数！`,
      btn: '立即升级',
      cancelBtn: '取消'
    });
    return;
  }
  setExportNotify(true, outputName, 0);
  getCityConfig(id).then((res) => {
    data = res.data.result;
    outputZip(data, outputType);
  });
  // await cityScenesQueryById(id).then(async (res) => {
  //   data.config = res.data.result;
  // });
  // await getCityLayersConfigList(id).then(async (res) => {
  //   data.scenes = Array.isArray(res.data.result) ? res.data.result : [res.data.result];
  //   await outputZip(data, outputType);
  // });
};
/**
 * 下载Blob
 * @param {*} blob
 * @param {*} name
 */
export const downloadBlob = (blob, name) => {
  const blobURL = window.URL.createObjectURL(blob);
  const tempLink = document.createElement('a');
  tempLink.style.display = 'none';
  tempLink.href = blobURL;
  tempLink.setAttribute('download', name);
  document.body.appendChild(tempLink);
  tempLink.click();
  tempLink.remove();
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
  const fileType = match ? match[1] : null;
  // 返回小写格式
  return fileType ? fileType.toLowerCase() : null;
};

// 场景截图下载
export const downloadSceneImage = (scale = 1) => {
  const el = document.getElementById(`map-container`);
  const captureWithHtml2Canvas = () => {
    const html2canvasOptions = {
      width: 1920,
      height: document.getElementById('map-container').clientHeight,
      useCORS: true,
      allowTaint: false,
      imageTimeout: 5000,
      scale
    };
    return html2canvas(el, html2canvasOptions).then((canvas) => canvas.toDataURL('image/png'));
  };
  const options = {
    scale,
    embedFonts: true,
    captureArea: el.getBoundingClientRect(),
    quality: 1.0
  };
  try {
    return snapdom(el, options)
      .then((canvas) => canvas.toDataURL('image/png'))
      .catch(() => {
        console.warn('snapdom截图失败，回退到html2canvas');
        return captureWithHtml2Canvas();
      });
  } catch (error) {
    console.warn('snapdom不可用，使用html2canvas');
    return captureWithHtml2Canvas();
  }
};
