import AsyncStorage from '@react-native-async-storage/async-storage';

export const setSecureItem = async ({ service, value }) => {
    try {
        // ✅ CRITICAL: Ensure value is a string, otherwise native bridge will crash
        const stringValue = typeof value === 'string' ? value : String(value || "");
        await AsyncStorage.setItem(`@SECURE_${service}`, stringValue);
    } catch (e) {
        // console.error("Error setting secure item", e);
    }
};

export const getSecureItem = async ({ service }) => {
    try {
        const value = await AsyncStorage.getItem(`@SECURE_${service}`);
        return { value };
    } catch (e) {
        // console.error("Error getting secure item", e);
        return { value: null };
    }
};

export const deleteSecureItem = async ({ service } = {}) => {
    try {
        if (service) {
            await AsyncStorage.removeItem(`@SECURE_${service}`);
        }
    } catch (e) {
        // console.error("Error deleting secure item", e);
    }
};

export const clearAllSecureItems = async () => {
    try {
        const keys = await AsyncStorage.getAllKeys();
        const secureKeys = keys.filter(key => key.startsWith('@SECURE_'));
        if (secureKeys.length > 0) {
            await AsyncStorage.multiRemove(secureKeys);
        }
    } catch (e) {
        // console.error("Error clearing all secure items", e);
    }
};
