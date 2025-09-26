import CryptoJS from 'crypto-js';

// 使用AesUtil.genAesKey()生成,需和后端配置保持一致
const aesKey = 'frontopFunToolBI';
const aesIv = 'frontopDevelopBI';

/**
 * AES加密 ：字符串 key iv  返回base64
 */
export function Encrypt(data) {
  const dataBytes = CryptoJS.enc.Utf8.parse(data);
  const keyBytes = CryptoJS.enc.Utf8.parse(aesKey);
  const ivBytes = CryptoJS.enc.Utf8.parse(aesIv);
  const encrypted = CryptoJS.AES.encrypt(dataBytes, keyBytes, {
    iv: ivBytes,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7
  });
  return CryptoJS.enc.Base64.stringify(encrypted.ciphertext);
}

/**
 * AES 解密 ：字符串 key iv  返回base64
 *  */
export function Decrypt(data) {
  const keyBytes = CryptoJS.enc.Utf8.parse(aesKey);
  const ivBytes = CryptoJS.enc.Utf8.parse(aesIv);
  const decrypted = CryptoJS.AES.decrypt(data, keyBytes, {
    iv: ivBytes,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7
  });
  return CryptoJS.enc.Utf8.stringify(decrypted);
}
