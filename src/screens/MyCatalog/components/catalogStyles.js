import { StyleSheet, Dimensions, Platform, StatusBar } from 'react-native';
import { FONTS, COLORS } from '../../../constants';

export const CARD_WIDTH = (Dimensions.get('window').width - 48) / 2;

export const catalogStyles = StyleSheet.create({
    maincontainer: { flex: 1 },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: Platform.OS === 'ios' ? 45 : (StatusBar.currentHeight || 24) + 8,
        paddingBottom: 15,
    },
    backBtn: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
    headerTitle: { fontSize: 18, fontFamily: FONTS.bold },
    content: { flex: 1 },
    listContent: { paddingHorizontal: 16, paddingVertical: 20, paddingBottom: 150 },
    gridRow: { justifyContent: 'space-between' },
    storefrontCard: {
        width: CARD_WIDTH,
        borderRadius: 24,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.05,
        shadowRadius: 15,
        elevation: 6,
        overflow: 'hidden'
    },
    storefrontImageBox: {
        width: '100%',
        aspectRatio: 1.4,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        backgroundColor: '#F3F4F6'
    },
    storefrontImg: { width: '70%', height: '70%', resizeMode: 'contain' },
    floatingStockPill: {
        position: 'absolute',
        top: 8,
        left: 8,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
    },
    floatingStockText: { fontSize: 10, fontFamily: FONTS.bold, color: '#FFFFFF' },
    storefrontInfo: { paddingHorizontal: 10, paddingVertical: 8 },
    storefrontTitle: { fontSize: 13, fontFamily: FONTS.black, marginBottom: 2 },
    storefrontSub: { fontSize: 9, fontFamily: FONTS.semiBold, marginBottom: 6, opacity: 0.6 },
    storefrontPriceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 2 },
    storefrontPrice: { fontSize: 15, fontFamily: FONTS.black },
    storefrontActionBox: { flexDirection: 'row', alignItems: 'center' },
    miniActionBtn: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    priceCapsule: {
        backgroundColor: 'rgba(99, 102, 241, 0.06)',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 10,
    },
    emptyHub: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',

    },
    emptyIconCircle: {
        width: 140,
        height: 140,
        borderRadius: 70,
        backgroundColor: 'rgba(99, 102, 241, 0.05)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(99, 102, 241, 0.1)',
        marginBottom: 20
    },
    emptyText: { fontSize: 20, fontFamily: FONTS.black, marginTop: 10, marginBottom: 8 },
    emptySub: { fontSize: 14, fontFamily: FONTS.medium, textAlign: 'center', opacity: 0.5, lineHeight: 22, paddingHorizontal: 40 },
    footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, paddingBottom: 10 },
    mainActionBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.primary,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 8,
    },
    actionBtnText: { fontSize: 16, fontFamily: FONTS.black, color: '#FFFFFF', marginLeft: 8 },
    modalContent: { alignItems: 'center', padding: 10 },
    dangerIconBox: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(239, 68, 68, 0.1)', justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
    modalTitle: { fontSize: 20, fontFamily: FONTS.black, marginBottom: 10 },
    modalSub: { fontSize: 14, fontFamily: FONTS.medium, textAlign: 'center', marginBottom: 30, paddingHorizontal: 10 },
    modalActionRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%' },
    halfBtn: { flex: 0.48, justifyContent: 'center', alignItems: 'center' },
    halfBtnText: { fontSize: 15, fontFamily: FONTS.bold, color: '#FFFFFF' },
    headerSpacer: { width: 40 },
    headerFilterBtn: {
        width: 44,
        height: 44,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(150,150,150,0.1)',
        position: 'relative'
    },
    filterBadge: {
        position: 'absolute',
        top: -4,
        right: -4,
        backgroundColor: '#ef4444',
        borderRadius: 8,
        minWidth: 16,
        height: 16,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 4,
        borderWidth: 1.5,
        borderColor: '#fff'
    },
    filterBadgeText: {
        color: '#fff',
        fontSize: 8,
        fontFamily: FONTS.bold
    },
    statRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 6,
        paddingTop: 6,
        borderTopWidth: 1,
        borderTopColor: 'rgba(0,0,0,0.03)'
    },
    statItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 10
    },
    statText: {
        fontSize: 10,
        fontFamily: FONTS.bold,
        color: '#6B7280',
        marginLeft: 3
    },
    mrpText: {
        fontSize: 11,
        textDecorationLine: 'line-through',
        opacity: 0.4,
        marginTop: -2
    },
    disabledOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(255,255,255,0.7)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10
    },
    disabledLabel: {
        backgroundColor: '#374151',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6
    },
    disabledLabelText: {
        color: '#fff',
        fontSize: 9,
        fontFamily: FONTS.black,
        textTransform: 'uppercase'
    },
    // Status & Category Filter Bars
    statusBar: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        paddingBottom: 12,
        backgroundColor: 'transparent'
    },
    statusTab: {
        paddingHorizontal: 18,
        paddingVertical: 9,
        borderRadius: 25,
        marginRight: 10,
        borderWidth: 1.5,
        justifyContent: 'center',
        alignItems: 'center'
    },
    activeStatusTab: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
        elevation: 4,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8
    },
    statusTabText: {
        fontSize: 12,
        fontFamily: FONTS.bold,
        letterSpacing: 0.3
    },
    activeStatusTabText: {
        color: '#FFFFFF'
    }
});
