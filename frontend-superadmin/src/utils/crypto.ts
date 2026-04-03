/**
 * @file crypto.ts
 * @description AES encryption and HMAC verification logic for secure API communication.
 */

import CryptoJS from "crypto-js";

const AES_KEY_STRING = (import.meta as any).env.VITE_APP_ENCRYPTION_KEY || "";
const AES_KEY = CryptoJS.enc.Hex.parse(AES_KEY_STRING);
const HMAC_SECRET = (import.meta as any).env.VITE_APP_HMAC_SECRET || "";

/**
 * Encrypts a given payload using AES encryption and HMAC.
 */
export function encryptWithHMAC(payload: any) {
  if (!AES_KEY_STRING || !HMAC_SECRET) {
    console.warn("Encryption keys missing, passing through raw data.");
    return payload;
  }
  const iv = CryptoJS.lib.WordArray.random(16);
  const encrypted = CryptoJS.AES.encrypt(JSON.stringify(payload), AES_KEY, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });
  const ivBase64 = CryptoJS.enc.Base64.stringify(iv);
  const encryptedBase64 = encrypted.ciphertext.toString(CryptoJS.enc.Base64);
  const hmac = CryptoJS.HmacSHA256(ivBase64 + encryptedBase64, HMAC_SECRET).toString();
  return {
    iv: ivBase64,
    data: encryptedBase64,
    hmac: hmac,
  };
}

/**
 * Decrypts an encrypted payload using AES encryption and HMAC.
 */
export function decryptWithHMAC(encryptedData: any) {
  if (!AES_KEY_STRING || !HMAC_SECRET) return encryptedData;
  const { iv, data, hmac } = encryptedData;
  const hmacToVerify = CryptoJS.HmacSHA256(iv + data, HMAC_SECRET).toString();
  if (hmac !== hmacToVerify) {
    throw new Error("HMAC verification failed. Data may be tampered with.");
  }
  const decrypted = CryptoJS.AES.decrypt(data, AES_KEY, {
    iv: CryptoJS.enc.Base64.parse(iv),
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });
  const decryptedText = decrypted.toString(CryptoJS.enc.Utf8);
  return JSON.parse(decryptedText);
}
