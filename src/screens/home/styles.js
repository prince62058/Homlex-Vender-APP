import { StyleSheet, Dimensions, Platform, StatusBar } from "react-native";
import { COLORS, FONTS, SIZES } from "../../constants";
const { height, width } = Dimensions.get("window");

export default StyleSheet.create({
    maincontainer: {
        flex: 1,
    },
    innercontainer: {
        alignSelf: 'center',
        width: width,
        paddingTop: 10, // Reduced to eliminate the white gap beneath header
    },

    performanceRowElite: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: width * 0.05,
        marginBottom: 20,
    },
    statTileElite: {
        width: '48%',
        paddingVertical: 10, // 🪄 EVEN MORE COMPACT
        borderRadius: 16,
        alignItems: 'center',
        elevation: 0, // 💅 FLAT DESIGN (NO ELEVATION)
        borderWidth: 0.5,
        borderColor: 'rgba(0,0,0,0.08)', // 🪄 CLEAN BORDER INSTEAD OF SHADOW
        backgroundColor: '#FFF',
    },
    statIconBadge: {
        width: 32, // 🪄 SMALLER
        height: 32, // 🪄 SMALLER
        borderRadius: 16,
        backgroundColor: 'rgba(25, 120, 189, 0.05)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 5,
    },
    statLabelEliteNew: {
        fontSize: 10,
        fontFamily: FONTS.medium,
        color: '#64748b',
        marginBottom: 1,
    },
    statValueEliteNew: {
        fontSize: 16, // 🪄 ULTRA REFINED
        fontFamily: FONTS.black,
    },
    trendRowElite: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(34, 197, 94, 0.06)',
        paddingHorizontal: 5,
        paddingVertical: 1,
        borderRadius: 6,
        marginTop: 6,
    },
    trendTextElite: {
        fontSize: 10,
        fontFamily: FONTS.bold,
        color: '#16a34a',
        marginLeft: 4,
    },
    catalog_shortcut_container: {
        width: '100%',
        marginBottom: 20,
        borderRadius: 24,
        paddingHorizontal: width * 0.04,
    },
    catalog_shortcut: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 20,
        paddingHorizontal: 20,
        borderRadius: 24,
        elevation: 5,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
    },
    shortcut_content: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1, // 🔒 ALLOWS CHILDREN TO BE CONSTRAINED
        paddingRight: 10, // 🔒 BREATHING ROOM BEFORE CHEVRON
    },
    shortcut_icon_box: {
        width: 48,
        height: 48,
        borderRadius: 14,
        backgroundColor: 'rgba(255,255,255,0.25)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    shortcut_text: {
        fontSize: 18,
        fontFamily: FONTS.bold,
        color: '#FFFFFF',
    },
    shortcut_subtext: {
        fontSize: 12,
        fontFamily: FONTS.medium,
        color: 'rgba(255,255,255,0.8)',
        marginTop: 1,
    },
    statusboxPremium: {
        marginHorizontal: width * 0.04,
        borderRadius: 28,
        padding: 20,
        marginBottom: 25,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.04)',
        flexDirection: 'row',
        alignItems: 'center',
        overflow: 'hidden',
    },
    badgeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    activeBadge: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#3b82f6',
        marginRight: 6,
    },
    activeBadgeText: {
        fontSize: 10,
        fontFamily: FONTS.bold,
        color: '#3b82f6',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    statustitlePremium: {
        fontSize: 22,
        fontFamily: FONTS.black,
    },
    statusdetailPremium: {
        fontSize: 13,
        fontFamily: FONTS.medium,
        marginTop: 4,
        lineHeight: 18,
    },
    activeImageContainer: {
        width: 100,
        height: 100,
        justifyContent: 'center',
        alignItems: 'center',
    },
    activeimagePremium: {
        width: 120,
        height: 120,
        resizeMode: 'contain',
        position: 'absolute',
        right: -20,
        bottom: -20,
    },
    textbox: {
        flex: 1,
        paddingRight: 20,
    },
    sectionHeader: {
        paddingHorizontal: width * 0.05,
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 20,
        fontFamily: FONTS.black,
    },
    flatinnerbox: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        paddingHorizontal: width * 0.045,
        paddingBottom: 20,
    },
    stockSection: {
        marginTop: 25,
        marginBottom: 20,
    },
    sectionHeaderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
        paddingHorizontal: width * 0.05, // 📏 ALIGN WITH DASHBOARD HEADERS
    },
    stockListContainer: {
        paddingLeft: width * 0.05,
        paddingRight: 10,
        paddingBottom: 15, // 🧴 BREATHING ROOM FOR SHADOWS
    },
    stockCard: {
        width: 150,
        padding: 16,
        borderRadius: 22,
        marginRight: 15,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.04)',
        elevation: 1, // 🪄 ULTRA-FLAT
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.01,
        shadowRadius: 5,
        backgroundColor: '#FFF',
    },
    stockImageContainer: {
        width: 60,
        height: 60,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    stockImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
    },
    stockBadge: {
        position: 'absolute',
        top: -8,
        right: -8,
        backgroundColor: '#ef4444',
        borderRadius: 12,
        minWidth: 22,
        height: 22,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 5,
        borderWidth: 2,
        borderColor: '#FFF',
        elevation: 2,
    },
    stockBadgeText: {
        color: '#FFF',
        fontSize: 10,
        fontFamily: FONTS.bold,
    },
    stockName: {
        fontSize: 12,
        fontFamily: FONTS.semiBold,
        textAlign: 'center',
        marginBottom: 8,
        width: '100%',
    },
    stockAction: {
        backgroundColor: 'rgba(25, 120, 189, 0.1)',
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 10,
        width: '100%',
        alignItems: 'center',
    },
    stockActionText: {
        color: COLORS.primary,
        fontSize: 11,
        fontFamily: FONTS.bold,
    },
    support_btn: {
        right: 20,
        position: 'absolute',
        bottom: 30,
        borderRadius: 35,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.1)',
    },
    support: {
        width: 70,
        height: 70,
        resizeMode: 'contain',
    },
})