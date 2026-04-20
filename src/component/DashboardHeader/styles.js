import { StyleSheet, Platform, StatusBar } from 'react-native';
import { FONTS } from '../../constants';

export default StyleSheet.create({
    slimHeader: {
        paddingTop: Platform.OS === 'ios' ? 45 : (StatusBar.currentHeight || 24) + 12,
        paddingBottom: 16,
        paddingHorizontal: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        marginBottom: 0,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
    },
    userInfoWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1, // take available space
    },
    userNameWrapper: {
        marginLeft: 12,
        flex: 1, // allow truncation
    },
    greetingTextSlim: {
        fontSize: 12,
        fontFamily: FONTS.semiBold,
        color: '#E0E7FF',
        marginBottom: -2,
    },
    userNameTextSlim: {
        fontSize: 18,
        fontFamily: FONTS.black,
        color: '#FFFFFF',
    },
    profileImageWrapper: {
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.3)',
        borderRadius: 24,
        padding: 2,
    },
    profileImagePremium: {
        width: 44,
        height: 44,
        borderRadius: 22,
    },
    activeStatusDot: {
        width: 12,
        height: 12,
        backgroundColor: '#10B981', // green dot for active
        borderRadius: 6,
        position: 'absolute',
        bottom: -2,
        right: -2,
        borderWidth: 2,
        borderColor: '#1e40af',
    },
    headerRightActions: {
        flexDirection: 'column',
        alignItems: 'flex-end',
        justifyContent: 'center',
    },
    locationBadgePremium: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.15)',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        marginTop: 6,
        maxWidth: 100,
    },
    locationTextSlim: {
        fontSize: 10,
        fontFamily: FONTS.semiBold,
        color: '#FFFFFF',
        marginLeft: 2,
    },
    notificationIconBadge: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: 'rgba(255,255,255,0.15)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    activeNotificationDot: {
        width: 8,
        height: 8,
        backgroundColor: '#EF4444',
        borderRadius: 4,
        position: 'absolute',
        top: 6,
        right: 6,
        borderWidth: 1.5,
        borderColor: '#1e40af',
    },
});
