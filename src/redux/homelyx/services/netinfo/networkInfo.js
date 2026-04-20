import NetInfo from '@react-native-community/netinfo';

export const isOnlineSync = async () => {
    const state = await NetInfo.fetch();
    return state.isConnected;
};
