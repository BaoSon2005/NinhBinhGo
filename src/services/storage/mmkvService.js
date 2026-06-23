import { createMMKV } from 'react-native-mmkv';

const memory = new Map();
let nativeStorage;
let nativeStorageFailed = false;

const getNativeStorage = () => {
  if (nativeStorage || nativeStorageFailed) return nativeStorage;

  try {
    nativeStorage = createMMKV({ id: 'ninh-binh-go' });
  } catch (error) {
    nativeStorageFailed = true;
    if (__DEV__) console.warn('MMKV chưa sẵn sàng, đang dùng bộ nhớ tạm.', error);
  }

  return nativeStorage;
};

export const mmkvService = {
  getString(key) {
    return getNativeStorage()?.getString(key) ?? memory.get(key);
  },
  setString(key, value) {
    const stringValue = String(value);
    const storage = getNativeStorage();
    if (storage) storage.set(key, stringValue);
    else memory.set(key, stringValue);
  },
  remove(key) {
    const storage = getNativeStorage();
    if (storage) storage.remove(key);
    memory.delete(key);
  },
  getJSON(key, fallback = null) {
    const raw = this.getString(key);
    if (!raw) return fallback;
    try {
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  },
  setJSON(key, value) {
    this.setString(key, JSON.stringify(value));
  },
};

export const zustandStorage = {
  getItem: (name) => mmkvService.getString(name) ?? null,
  setItem: (name, value) => mmkvService.setString(name, value),
  removeItem: (name) => mmkvService.remove(name),
};
