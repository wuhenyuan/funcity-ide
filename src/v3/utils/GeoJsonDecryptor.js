/**
 * 创建一个 GeoJsonDecryptor 实例。
 * @param {string} [prefix='ftb'] - 用于标识加密文件的前缀。
 * @param {number} [parts=10] - 将字节数组拆分为多少部分进行解密。
 * @class GeoJsonDecryptor
 * @classdesc 一个用于解密二进制数据并将其转换为 GeoJSON 格式的类。
 */

export default class GeoJsonDecryptor {
  constructor(prefix = 'ftb', parts = 10) {
    this.prefix = prefix;
    this.parts = parts;
    this.geojson = null;
  }

  /**
   * 加载并解密指定 URL 的文件。
   * @param {string} url - 加载的文件的 URL。
   * @returns {Promise<Object|null>} 解密后的 GeoJSON 数据，如果加载或解密失败则返回 null。
   */
  async loadFromString(text) {
    const enc = new TextEncoder();
    return this.load(enc.encode(text).buffer);
  }

  async load(input) {
    const buf = await this.toArrayBuffer(input);
    const start = performance.now();
    await this.decryptAndConvertToGeoJSON(buf, typeof input === 'string' ? input : undefined);
    const decryptTime = performance.now() - start;
    return { decrypte: this.geojson, decryptTime };
  }

  async toArrayBuffer(input) {
    if (input == null) throw new Error('load() 需要 URL 或数据本体');

    // 直接数据
    if (input instanceof ArrayBuffer) return input;

    if (ArrayBuffer.isView(input)) {
      // Uint8Array / DataView / Float32Array ...
      return input.buffer.slice(input.byteOffset, input.byteLength + input.byteOffset);
    }

    // Promise 支持
    if (typeof input === 'object' && typeof input.then === 'function') {
      return this.toArrayBuffer(await input);
    }

    // 兜底：把字符串转成字节
    if (typeof input === 'string') {
      const enc = new TextEncoder();
      return enc.encode(input).buffer;
    }

    throw new Error('不支持的输入类型：请传 URL / ArrayBuffer / Blob / TypedArray / string');
  }

  // async loadFile(url) {
  //   try {
  //     const response = await fetch(url);
  //     const arrayBuffer = await response.arrayBuffer();
  //     // 开始计时解密操作
  //     const startTime = performance.now();
  //     await this.decryptAndConvertToGeoJSON(arrayBuffer, url);
  //     const endTime = performance.now();
  //     // 计算解密时间
  //     const decryptTime = endTime - startTime;
  //     const decrypte = this.geojson;
  //     // console.log(`GeoJSON 解密时间: ${decryptTime} ms`);
  //     return { decrypte, decryptTime }; // 返回解密后的GeoJSON数据
  //     // console.timeEnd(`Loading + Decryption Time for ${url}`); // 结束计时并输出时间
  //   } catch (error) {
  //     console.error('文件加载失败：', error);
  //     // alert('无法加载文件，请检查URL是否正确。');
  //     return null;
  //   }
  // }

  /**
   * 解密并将ftg转换为 GeoJSON 格式。
   * @param {ArrayBuffer} arrayBuffer - 要解密的二进制数据。
   */
  async decryptAndConvertToGeoJSON(arrayBuffer) {
    const bytes = new Uint8Array(arrayBuffer);

    // 1. 检查并移除前缀
    const prefixLength = this.prefix.length;
    if (bytes.length < prefixLength) throw new Error('密文长度不足，无法匹配前缀');
    const prefixText = new TextDecoder().decode(bytes.subarray(0, prefixLength));
    if (prefixText !== this.prefix) {
      // 无前缀：把整个 buffer 当作“明文 JSON”
      const plainText = new TextDecoder('utf-8').decode(bytes);
      try {
        this.geojson = JSON.parse(plainText);
        return this.geojson;
      } catch (e) {
        // 明文也不是有效 JSON
        throw new Error('非加密前缀且不是有效的 GeoJSON 文本');
      }
    }
    // 2. 移除前缀
    const bytesWithoutPrefix = bytes.slice(prefixLength);

    // 3. 调用splitByteArray方法将字节数组切割为多个部分
    const partsArray = GeoJsonDecryptor.splitByteArray(bytesWithoutPrefix, this.parts);

    // 4. 创建一个新的字节数组用于保存解密后的数据
    const result = new Uint8Array(bytesWithoutPrefix.length);

    // 5. 反转子数组并重组原始数据
    let len = 0;
    for (let i = 0; i < this.parts; i += 1) {
      // console.log('反转前的子数组:', partsArray[i]);
      partsArray[i] = GeoJsonDecryptor.reverseArray(partsArray[i]); // 解密 - 再次反转子数组
      // console.log('反转后的子数组:', ass);
      result.set(partsArray[i], len);
      len += partsArray[i].length;
    }

    // 6. 将解密后的字节数组转换为字符串（假设解密后是有效的GeoJSON文本）

    // 5) 还原文本 → JSON
    const geojsonText = new TextDecoder('utf-8').decode(result);
    try {
      this.geojson = JSON.parse(geojsonText);
      return this.geojson;
    } catch (error) {
      console.error('解析GeoJSON失败：', error);
      throw new Error('解密后不是有效的 GeoJSON');
    }
  }

  /**
   * 反转给定的数组。
   * @param {Uint8Array} arr - 要反转的数组。
   * @returns {Uint8Array} 反转后的数组。
   */

  static reverseArray(arr) {
    // const result = cloneDeep(arr); // 创建数组的副本
    const result = arr;
    const length = result.length - 1;
    for (let i = 0; i < Math.floor(length / 2); i += 1) {
      const temp = result[i];
      result[i] = result[length - i];
      result[length - i] = temp;
    }

    // console.log('反转后的数组:', result);
    return result;
  }

  /**
   * 将字节数组拆分为指定数量的部分。
   * @param {Uint8Array} array - 要拆分的字节数组。
   * @param {number} parts - 拆分的部分数量。
   * @returns {Uint8Array[]} 拆分后的数组。
   */
  static splitByteArray(array, parts) {
    const { length } = array;
    const partSize = Math.floor(length / parts);
    const remainder = length % parts;

    const result = new Array(parts);

    for (let i = 0; i < parts; i += 1) {
      const start = i * partSize + Math.min(i, remainder);
      const end = start + partSize + (i < remainder ? 1 : 0);
      result[i] = array.slice(start, end);
    }
    // console.log('切割后的数组:', result);
    return result;
  }
  /**
   * 下载 GeoJSON 数据为文件。
   *
   * 创建一个包含格式化 GeoJSON 数据的 Blob 对象，并生成一个临时 URL 用于触发下载。文件名从给定的 URL 中提取，默认为 `'result'`。
   *
   * @param {Object} geojson - 要下载的 GeoJSON 数据，通常是一个 JSON 对象。
   * @param {string} url - 用于生成文件名的 URL。文件名将从 URL 的最后一部分中提取，并去掉扩展名。
   */
  // static downloadGeoJSON(geojson, url) {
  //   // 创建一个 Blob 对象，包含格式化的 GeoJSON 数据
  //   const blob = new Blob([JSON.stringify(geojson, null, 2)], { type: 'application/json' });

  //   // 使用 URL.createObjectURL 为 Blob 对象创建一个临时 URL
  //   const objectUrl = URL.createObjectURL(blob);

  //   // 从 URL 中提取文件名（去掉路径和扩展名），默认为 'result'
  //   const fileName = url.split('/').pop().split('.')[0] || 'result';

  //   // 创建一个 <a> 元素用于触发下载
  //   const a = document.createElement('a');
  //   a.href = objectUrl;
  //   a.download = `${fileName}.geojson`; // 动态生成下载文件名

  //   // 触发点击事件以下载文件
  //   a.click();

  //   // 释放 URL 对象，避免内存泄漏
  //   URL.revokeObjectURL(objectUrl);
  // }
  /**
   * 下载 GeoJSON 数据为文件。
   *
   * 创建一个包含格式化 GeoJSON 数据的 Blob 对象，并生成一个临时 URL 用于触发下载。文件将被命名为 `result.geojson`。
   *
   * @param {Object} geojson - 要下载的 GeoJSON 数据，通常是一个 JSON 对象。
   *
   */
  // static downloadGeoJSON(geojson) {
  //   const blob = new Blob([JSON.stringify(geojson, null, 2)], { type: 'application/json' });
  //   const url = URL.createObjectURL(blob);

  //   const a = document.createElement('a');
  //   a.href = url;
  //   a.download = `result.geojson`;
  //   a.click();
  //   URL.revokeObjectURL(url);
  // }
}
