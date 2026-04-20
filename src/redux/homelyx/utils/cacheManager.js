// Simple In-Memory Cache Manager
const memoryCache = new Map();

export const saveToMemoryCache = (key, data, ttlMinutes) => {
    const expiresAt = new Date().getTime() + ttlMinutes * 60000;
    memoryCache.set(key, { data, expiresAt });
};

export const getFromMemoryCache = (key) => {
    const cached = memoryCache.get(key);
    if (!cached) return null;
    if (new Date().getTime() > cached.expiresAt) {
        memoryCache.delete(key);
        return null;
    }
    return cached.data;
};

export const clearMemoryCache = (key) => memoryCache.delete(key);
export const clearAllMemoryCache = () => memoryCache.clear();
export const clearAllAsyncCache = () => {};
