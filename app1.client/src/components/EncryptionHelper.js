import CryptoJS from "crypto-js";

export const encryptPassword = (password) => {
  if (!password) return "";
  
  const key = CryptoJS.enc.Utf8.parse("1234567890123456"); // must match backend
  const iv = CryptoJS.enc.Utf8.parse("\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0"); // 16 zeros
  const encrypted = CryptoJS.AES.encrypt(password, key, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });
  
  return encrypted.toString(); // Base64 string
};
