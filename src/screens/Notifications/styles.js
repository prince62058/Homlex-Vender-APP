import { StyleSheet } from 'react-native';
import { COLORS, FONTS, SIZES } from '../../constants';

export default StyleSheet.create({
    container: {
        flex: 1,
    },
    listContent: {
        paddingTop: 10,
        paddingBottom: 40,
        paddingHorizontal: 20,
    },
    notificationItem: {
        flexDirection: 'row',
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    textContainer: {
        flex: 1,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 4,
    },
    title: {
        fontSize: 15,
        fontFamily: FONTS.bold,
        flex: 1,
        marginRight: 8,
    },
    timestamp: {
        fontSize: 11,
        fontFamily: FONTS.medium,
    },
    body: {
        fontSize: 13,
        fontFamily: FONTS.regular,
        lineHeight: 18,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
        marginTop: 100,
    },
    emptyTitle: {
        fontSize: 18,
        fontFamily: FONTS.bold,
        marginTop: 20,
        marginBottom: 10,
    },
    emptySubtitle: {
        fontSize: 14,
        fontFamily: FONTS.medium,
        textAlign: 'center',
        opacity: 0.7,
    },
});
