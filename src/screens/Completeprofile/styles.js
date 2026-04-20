import { StyleSheet, Dimensions } from 'react-native'
import { COLORS, FONTS, SIZES } from '../../constants'

const { height, width } = Dimensions.get('window')

export default StyleSheet.create({

    // ── Main Layout ──────────────────────────────────────────
    maincontainer: {
        flex: 1,
        backgroundColor: COLORS.white,
    },
    scrollContent: {
        paddingBottom: 50,
        paddingHorizontal: 18,
    },

    // ── Header Section ───────────────────────────────────────
    headerWrap: {
        marginTop: 30,
        marginBottom: 4,
    },
    headerTitle: {
        fontSize: 28,
        fontFamily: FONTS.bold,
        color: COLORS.black,
        letterSpacing: -0.5,
    },
    headerSubtitle: {
        fontSize: 13,
        fontFamily: FONTS.regular,
        color: COLORS.gray,
        marginTop: 4,
    },

    // ── Progress Bar ─────────────────────────────────────────
    progressBarWrap: {
        flexDirection: 'row',
        gap: 6,
        marginTop: 16,
    },
    progressSeg: {
        flex: 1,
        height: 4,
        borderRadius: 2,
        backgroundColor: COLORS.gray20,
    },
    progressSegDone: {
        backgroundColor: '#1D9E75',
    },
    progressSegActive: {
        backgroundColor: '#378ADD',
    },

    // ── Step Header Card ─────────────────────────────────────
    stepCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.gray20,
        marginTop: 10,
        elevation: 1,
    },
    stepCardActive: {
        borderColor: '#378ADD',
        borderWidth: 1,
        elevation: 4,
    },
    stepCardDone: {
        borderColor: '#1D9E75',
        borderWidth: 1,
    },

    // Step number circle
    stepNumCircle: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
        backgroundColor: COLORS.gray10,
    },
    stepNumCircleActive: {
        backgroundColor: '#E6F1FB',
    },
    stepNumCircleDone: {
        backgroundColor: '#EAF3DE',
    },
    stepNumText: {
        fontSize: 14,
        fontFamily: FONTS.bold,
        color: COLORS.gray,
    },
    stepNumTextActive: {
        color: '#185FA5',
    },
    stepNumTextDone: {
        fontSize: 16,
        color: '#3B6D11',
    },

    // Step title & subtitle
    stepTextWrap: {
        flex: 1,
    },
    stepTitle: {
        fontSize: 15,
        fontFamily: FONTS.semiBold,
        color: COLORS.black,
    },
    stepSubtitle: {
        fontSize: 12,
        fontFamily: FONTS.regular,
        color: COLORS.gray,
        marginTop: 2,
    },

    // Chevron arrow
    chevron: {
        fontSize: 16,
        color: COLORS.gray,
        marginLeft: 8,
    },
    chevronActive: {
        color: '#378ADD',
    },

    // ── Status Badge ─────────────────────────────────────────
    statusBadge: {
        marginTop: 4,
        alignSelf: 'flex-start',
        borderRadius: 99,
        paddingHorizontal: 8,
        paddingVertical: 2,
    },
    statusBadgeApproved: {
        backgroundColor: '#EAF3DE',
    },
    statusBadgeRejected: {
        backgroundColor: '#FCEBEB',
    },
    statusBadgePending: {
        backgroundColor: '#FAEEDA',
    },
    statusTextApproved: {
        fontSize: 11,
        fontFamily: FONTS.medium,
        color: '#3B6D11',
    },
    statusTextRejected: {
        fontSize: 11,
        fontFamily: FONTS.medium,
        color: '#A32D2D',
    },
    statusTextPending: {
        fontSize: 11,
        fontFamily: FONTS.medium,
        color: '#854F0B',
    },

    // ── Collapsible Body ─────────────────────────────────────
    collapseBody: {
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderTopWidth: 0,
        borderColor: '#378ADD',
        borderBottomLeftRadius: 16,
        borderBottomRightRadius: 16,
        paddingHorizontal: 14,
        paddingBottom: 16,
    },

    // ── Step 3 — Selfie ──────────────────────────────────────
    selfieCollapseBody: {
        justifyContent: 'center', alignItems: 'center', 
        paddingBottom: 25,
    },
    selfieHeroCircle: {
        width: 80, height: 80, borderRadius: 40,
        borderWidth: 1.5, borderColor: '#378ADD',
        backgroundColor: '#E6F1FB',
        justifyContent: 'center', alignItems: 'center',
        alignSelf: 'center', marginVertical: 35,
    },
    selfieHeroIcon: {
        width: 40, height: 40,
        resizeMode: 'contain',
    },
    selfieActionBtn: {
        borderWidth: 1, borderStyle: 'dashed', borderColor: '#CCC',
        backgroundColor: '#F8F9F8', borderRadius: 16,
        paddingVertical: 18, marginHorizontal: 20, width: '90%',
        flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10,
        marginBottom: 20,
    },
    selfieActionIcon: {
        width: 22, height: 22,
    },
    selfieActionText: {
        fontSize: 16, fontFamily: FONTS.medium, color: '#111',
    },
    selfiePreviewWrap: {
        width: width * 0.42, alignSelf: 'center', alignItems: 'center', position: 'relative',
    },
    selfieImgBorder: {
        width: '100%', height: width * 0.42,
        borderRadius: width * 0.21,
        borderWidth: 2, borderColor: '#378ADD',
        overflow: 'hidden',
    },
    selfieImg: {
        width: '100%', height: '100%',
    },
    selfieRemoveBtn: {
        position: 'absolute', top: 5, right: 5,
        width: 32, height: 32, borderRadius: 16,
        backgroundColor: '#E24B4A',
        justifyContent: 'center', alignItems: 'center',
        elevation: 6, zIndex: 100,
        shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3, shadowRadius: 3,
    },
    selfieRemoveIcon: {
        width: 14, height: 14, tintColor: 'white',
    },

    // ── Submit Button ─────────────────────────────────────────
    submitBtn: {
        marginTop: 28,
        height: 56,
        borderRadius: 16,
    },

    // ── Success Modal ─────────────────────────────────────────
    modalBox: {
        padding: 32,
        borderRadius: 24,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.gray20,
    },
    modalIconCircle: {
        width: 72,
        height: 72,
        borderRadius: 36,
        backgroundColor: '#EAF3DE',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    modalIcon: {
        width: 44,
        height: 44,
    },
    modalTitle: {
        fontSize: 20,
        fontFamily: FONTS.bold,
        color: COLORS.black,
    },
    modalDesc: {
        fontSize: 13,
        fontFamily: FONTS.regular,
        color: COLORS.gray,
        textAlign: 'center',
        marginTop: 8,
        marginBottom: 24,
        lineHeight: 20,
    },
    modalBtn: {
        width: '100%',
        height: 52,
        borderRadius: 14,
    },

    // ── Bottom Sheet ──────────────────────────────────────────
    bottomSheetInner: {
        paddingVertical: 36,
        paddingHorizontal: 30,
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    bsOption: {
        alignItems: 'center',
    },
    bsIconCircle: {
        width: 68,
        height: 68,
        borderRadius: 34,
        backgroundColor: '#E6F1FB',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    bsIcon: {
        width: 28,
        height: 28,
        tintColor: '#378ADD',
    },
    bsLabel: {
        fontSize: 13,
        fontFamily: FONTS.semiBold,
        color: COLORS.black,
    },

})