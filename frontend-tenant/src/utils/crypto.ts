/**
 * @file crypto.ts
 * @description AES-256 encryption/decryption with HMAC for secure API payloads.
 */

import CryptoJS from "crypto-js";

const AES_KEY_STRING = (import.meta as any).env.VITE_APP_ENCRYPTION_KEY || "";
const AES_KEY = CryptoJS.enc.Hex.parse(AES_KEY_STRING);
const HMAC_SECRET = (import.meta as any).env.VITE_APP_HMAC_SECRET || "";

/**
 * Encrypts a given payload using AES encryption and HMAC.
 */
export const encryptPayload = (payload: any): string => {
  if (!payload) return "";

  const payloadStr = typeof payload === "string" ? payload : JSON.stringify(payload);
  const iv = CryptoJS.lib.WordArray.random(16);
  const encrypted = CryptoJS.AES.encrypt(payloadStr, AES_KEY, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });

  const hmac = CryptoJS.HmacSHA256(iv.toString() + encrypted.toString(), HMAC_SECRET);
  return `${iv.toString()}:${encrypted.toString()}:${hmac.toString()}`;
};

/**
 * Decrypts an encrypted payload using AES decryption.
 */
export const decryptPayload = (encryptedData: any): any => {
  if (!encryptedData || typeof encryptedData !== "string") return encryptedData;

  try {
    const [ivStr, ciphertext, receivedHmac] = encryptedData.split(":");
    if (!ivStr || !ciphertext || !receivedHmac) return encryptedData;

    const computedHmac = CryptoJS.HmacSHA256(ivStr + ciphertext, HMAC_SECRET);
    if (computedHmac.toString() !== receivedHmac) {
      console.error("HMAC verification failed");
      return null;
    }

    const iv = CryptoJS.enc.Hex.parse(ivStr);
    const decrypted = CryptoJS.AES.decrypt(ciphertext, AES_KEY, {
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    });

    const decryptedStr = decrypted.toString(CryptoJS.enc.Utf8);
    try {
      return JSON.parse(decryptedStr);
    } catch {
      return decryptedStr;
    }
  } catch (error) {
    console.error("Decryption failed", error);
    return null;
  }
};

/**
 * Legacy support for encryptData/decryptData if needed by other files temporarily
 */
export const encryptData = (data: string) => data;
export const decryptData = (data: string) => data;
