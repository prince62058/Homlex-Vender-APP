import { StyleSheet, Dimensions } from "react-native";
const { height, width } = Dimensions.get("window")
import { COLORS, FONTS, SIZES } from "../../constants";

export default StyleSheet.create({
    maincontainer: {
        flex: 1,
    },
    innercontainer: {
        alignSelf: 'center',
        width: width * 0.94,
    },
    // modal
    modalbox: {
        paddingVertical: SIZES.height * .03,
        width: width * 0.9,
        borderRadius: 24,
        alignSelf: 'center',
    },
    modalIndicator: {
        width: 40,
        height: 5,
        borderRadius: 2.5,
        alignSelf: 'center',
        marginVertical: 12,
    },
    titletext: {
        fontSize: 18,
        fontFamily: FONTS.bold,
        width: SIZES.width * 0.9,
        alignSelf: 'center',
        marginVertical: 10,
    },
    maskimg: {
        height: height * 0.12,
        width: width * 0.25,
        resizeMode: 'contain',
        marginVertical: 10,
    },
    btnstyle: {
        width: width * 0.8,
        height: 54,
        borderRadius: 16,
        marginTop: 20,
    },
    btnstyle1: {
        width: width * 0.92,
        height: 54,
        borderRadius: 16,
        marginTop: 20,
    },
    // resend
    resendbox: {
        flexDirection: 'row',
        alignSelf: 'center',
        marginVertical: height * 0.01,
    },
    resendtext: {
        fontSize: 13,
        fontFamily: FONTS.regular,
    },
    timing: {
        fontSize: 13,
        fontFamily: FONTS.bold,
        color: COLORS.danger,
    },
    // otp
    otpCheck: {
        width: width * 0.8,
        height: 80,
        alignSelf: 'center',
        marginVertical: 10,
    },
    underlineStyleBase: {
        width: 55,
        height: 60,
        borderWidth: 1.5,
        borderRadius: 12,
        color: COLORS.primary,
        fontFamily: FONTS.bold,
        fontSize: 22,
        textAlign: 'center',
        backgroundColor: 'rgba(25, 120, 189, 0.05)',
    },
    underlineStyleHighLighted: {
        borderColor: COLORS.primary,
        borderWidth: 2,
    },
    noDataIcon: {
        width: SIZES.width * .6,
        height: SIZES.width * .6
    },
    noDataMain: {
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1
    },
    noText: {
        fontSize: 16,
        fontFamily: FONTS.semiBold,
        marginTop: 10,
        letterSpacing: 0.5,
    },
    plusIcon: {
        width: 32,
        height: 32,
        tintColor: COLORS.primary,
    },
    plusTouch: {
        width: 80,
        height: 80,
        borderWidth: 1.5,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 16,
        borderStyle: 'dashed',
        borderColor: COLORS.primary,
        marginTop: 15,
        marginRight: 12,
        backgroundColor: 'rgba(25, 120, 189, 0.05)',
    },
    imageCont: {
        width: SIZES.width * .9,
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
    },
    selectedImg: {
        width: 80,
        height: 80,
        borderRadius: 16,
        marginRight: 12,
    },
    crossTouch: {
        backgroundColor: COLORS.danger,
        width: 24,
        height: 24,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 12,
        position: 'absolute',
        zIndex: 2,
        right: 4,
        top: -8,
        borderWidth: 2,
        borderColor: COLORS.white
    },
    crossIcon: {
        width: 10,
        height: 10,
        tintColor: COLORS.white,
    },
    imageModalMain: {
        paddingVertical: 10,
        borderRadius: 20,
        alignItems: 'center',
        overflow: 'hidden',
    },
    singleImage: {
        width: width * 0.9,
        height: height * 0.7,
        borderRadius: 15,
        backgroundColor: COLORS.black,
    },
    cross: {
        width: 20,
        height: 20,
    },
    backgroundVideo: {
        width: width * 0.9,
        height: height * 0.7,
    },
    aditionalTouch: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
    },
    checkBok: {
        width: 22,
        height: 22,
    },
    aditionalText: {
        fontFamily: FONTS.semiBold,
        fontSize: 14,
        marginLeft: 10,
    },
    sparePartsMain: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    sparePartsText: {
        fontFamily: FONTS.medium,
        fontSize: 14,
        width: width * 0.35,
    },
    inputField: {
        borderWidth: 1,
        flex: 1,
        height: 48,
        paddingHorizontal: 15,
        borderRadius: 12,
        borderColor: COLORS.gray20,
        fontFamily: FONTS.medium,
        fontSize: 14,
    },
    remarkInput: {
        borderWidth: 1,
        borderColor: COLORS.gray20,
        width: width * 0.92,
        borderRadius: 16,
        padding: 15,
        fontFamily: FONTS.regular,
        fontSize: 14,
        height: 100,
        marginBottom: 15,
    },
    cameraMain: {
        width: SIZES.width,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        paddingVertical: 40,
        borderTopRightRadius: 28,
        borderTopLeftRadius: 28,
    },
    iconBtn: {
        width: width * 0.35,
        height: width * 0.35,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1.5,
        borderRadius: 20,
        borderColor: COLORS.gray20,
        backgroundColor: 'rgba(0,0,0,0.02)',
    },
    iconText: {
        fontFamily: FONTS.bold,
        fontSize: 15,
        textAlign: 'center',
        marginTop: 10,
    },
})