import CryptoJS from "crypto-js";

const STORAGE_KEY = "ww_store";
const SECRET = "wallet-app-local-secret";

export function saveStore(data: object) {
    const encrypted = CryptoJS.AES.encrypt(
        JSON.stringify(data),
        SECRET
    ).toString();
    localStorage.setItem(STORAGE_KEY, encrypted);
}

export function loadStore<T>(): T | null {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    try {
        const bytes = CryptoJS.AES.decrypt(raw, SECRET);
        const text = bytes.toString(CryptoJS.enc.Utf8);
        return JSON.parse(text) as T;
    } catch {
        return null;
    }
}

export function clearStore() {
    localStorage.removeItem(STORAGE_KEY);
}
