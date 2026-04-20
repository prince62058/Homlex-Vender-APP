import { StyleSheet, Dimensions, Platform, StatusBar } from "react-native";
const { height, width } = Dimensions.get("window");
import { COLORS, FONTS, SIZES } from "../../constants";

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
        paddingHorizontal: width * 0.05, // 📏 ALIGN WITH DASHBOARD HEADERS
        marginBottom: 20,
    },
    statTileElite: {
        width: '48%',
        paddingVertical: 10, // 🪄 centered and compact
        borderRadius: 16,
        alignItems: 'center', // 🪄 CENTERED CONTENT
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
        fontSize: 10, // 🪄 REFINED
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
    ongoingServiceBanner: {
        marginHorizontal: width * 0.05, // 🔒 UNIFIED ALIGNMENT (Match Header)
        borderRadius: 28,
        padding: 20,
        marginBottom: 25,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.04)',
        flexDirection: 'row',
        alignItems: 'center',
        overflow: 'hidden',
        elevation: 0, // 💅 FLAT
        shadowOpacity: 0,
    },
    ongoingBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    ongoingBadgeText: {
        fontSize: 10,
        fontFamily: FONTS.bold,
        color: '#3b82f6',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    ongoingTitle: {
        fontSize: 22,
        fontFamily: FONTS.black,
    },
    ongoingSubTitle: {
        fontSize: 13,
        fontFamily: FONTS.medium,
        marginTop: 4,
        lineHeight: 18,
    },
    ongoingIconBox: {
        width: 100,
        height: 100,
        justifyContent: 'center',
        alignItems: 'center',
    },
    activeImageLarge: {
        width: 120,
        height: 120,
        resizeMode: 'contain',
        position: 'absolute',
        right: -20,
        bottom: -20,
    },
    catalog_shortcut_container: {
        width: '100%',
        marginBottom: 20,
        borderRadius: 24,
        paddingHorizontal: width * 0.05, // 🔒 UNIFIED ALIGNMENT (Match Header)
    },
    catalog_shortcut: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 20,
        paddingHorizontal: 20,
        borderRadius: 24,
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
    bookingSection: {
        marginBottom: 30,
        width: '100%',
    },
    sectionHeaderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 14,
        paddingHorizontal: width * 0.05,
    },
    bookingSectionTitle: {
        fontSize: 20,
        fontFamily: FONTS.black,
    },
    bookingList: {
        paddingLeft: width * 0.05,
        paddingRight: 20,
        paddingBottom: 4,
    },
    // ─── Premium Upcoming Booking Card ───────────────────────────────────────
    bookingCard: {
        width: 280,
        borderRadius: 20,
        marginRight: 14,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.06)',
        elevation: 3,
        shadowColor: '#3b82f6',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
    },
    bookingCardAccent: {
        height: 4,
        width: '100%',
        backgroundColor: '#3b82f6',
    },
    bookingCardBody: {
        padding: 14,
    },
    bookingCardRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    bookingImageContainer: {
        width: 56,
        height: 56,
        borderRadius: 14,
        overflow: 'hidden',
        backgroundColor: 'rgba(59,130,246,0.08)',
        marginRight: 12,
        flexShrink: 0,
    },
    bookingImage: {
        width: '100%',
        height: '100%',
    },
    bookingCardInfo: {
        flex: 1,
    },
    bookingName: {
        fontSize: 15,
        fontFamily: FONTS.bold,
        marginBottom: 6,
    },
    bookingMetaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 3,
    },
    bookingTime: {
        fontSize: 11,
        fontFamily: FONTS.medium,
        color: '#64748b',
        marginLeft: 4,
        flex: 1,
    },
    bookingDivider: {
        height: 1,
        backgroundColor: 'rgba(0,0,0,0.05)',
        marginVertical: 10,
    },
    bookingCardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    bookingAmount: {
        fontSize: 18,
        fontFamily: FONTS.black,
    },
    bookingBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
    },
    bookingBadgeText: {
        fontSize: 11,
        fontFamily: FONTS.bold,
    },
    sectionHeader: {
        paddingHorizontal: width * 0.05,
        marginBottom: 15,
        width: '100%',
    },
    flatinnerbox: { // 🪄 RENAMED FROM eliteTileContainer FOR CONSISTENCY
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        width: '100%',
        paddingHorizontal: width * 0.05, // 🔒 UNIFIED ALIGNMENT (Match Header)
        paddingBottom: 20,
    },
    eliteServiceTile: {
        width: '48%',
        padding: 16,
        borderRadius: 28,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.04)',
        elevation: 1, // 🪄 FLAT
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.01,
        shadowRadius: 10,
    },
    eliteIconBox: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    eliteCount: {
        fontSize: 24,
        fontFamily: FONTS.black,
    },
    eliteLabel: {
        fontSize: 12,
        fontFamily: FONTS.bold,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginTop: 2,
    },
    eliteProgressLine: {
        height: 3,
        width: '40%',
        borderRadius: 1.5,
        marginTop: 10,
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
