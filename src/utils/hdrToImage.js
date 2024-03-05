/* eslint-disable no-return-await */
/* eslint-disable import/prefer-default-export */
/* eslint-disable no-restricted-properties */
import { decodeRGBE } from '@derschmale/io-rgbe';
// 读取Hdr文件
const ReadHdrFile = (buffer) => {
  const hdri = decodeRGBE(new DataView(buffer));
  const { data } = hdri;
  const tgt = new Uint8ClampedArray((data.length / 3) * 4);
  const gamma = 1.0 / 2.2;
  const exposure = 1;
  for (let i = 0, j = 0; i < data.length; i += 3) {
    tgt[j] = Math.pow(data[i] * exposure, gamma) * 0xff;
    tgt[j + 1] = Math.pow(data[i + 1] * exposure, gamma) * 0xff;
    tgt[j + 2] = Math.pow(data[i + 2] * exposure, gamma) * 0xff;
    tgt[j + 3] = 0xff;
    j += 4;
  }

  const imageData = new ImageData(tgt, hdri.width, hdri.height);
  const imgDataToImage = (imagedata) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = imagedata.width;
    canvas.height = imagedata.height;
    ctx?.putImageData(imagedata, 0, 0);

    canvas.remove();
    return canvas.toDataURL();
  };
  return imgDataToImage(imageData);
};

export const getImageFromHdr = async (url) => {
  const blob = await fetch(url)
    .then((response) => response.blob())
    .then((res) => new Blob([res]));
  return await new Promise((resolve) => {
    const reader = new FileReader();
    reader.readAsArrayBuffer(blob);
    reader.onload = (event) => {
      const buffer = event.target.result;
      const img = ReadHdrFile(buffer);
      resolve(img);
    };
  });
};
