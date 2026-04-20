import { StyleSheet, Dimensions } from "react-native";
const { height, width } = Dimensions.get("window")
import { COLORS, FONTS, SIZES } from "../../constants";

export default StyleSheet.create({
    maincontainer: {
        flex: 1,
    },
    innercontainer: {
        alignSelf: 'center',
        width: width * 0.9,
    },
    textcondition: {
        fontSize: 12,
        fontFamily: FONTS.regular,
        color: COLORS.black,
        lineHeight: width * 0.07,
    },
    textbox: {
        marginTop: height * 0.08,
        alignItems: 'center',
        marginBottom: height * 0.05,
    },
    title: {
        fontSize: 28,
        fontFamily: FONTS.bold,
        color: COLORS.black,
        letterSpacing: 0.5,
        marginBottom: 10,
        textAlign: 'center',
    },
    description: {
        fontSize: 15,
        fontFamily: FONTS.regular,
        color: COLORS.gray,
        width: width * 0.8,
        lineHeight: 24,
        textAlign: 'center',
    },

    textstyle: {
        fontFamily: FONTS.semiBold,
        fontSize: 14,

    },
    // otp
    otpCheck: {
        width: width * 0.85,
        height: height * 0.08,
        alignSelf: 'center',
        marginTop: SIZES.height * 0.02
    },
    borderStyleHighLighted: {
        borderColor: COLORS.black,
    },

    underlineStyleBase: {
        width: width * 0.16,
        height: height * 0.08,
        borderWidth: 1.5,
        borderRadius: 16,
        color: COLORS.black,
        fontFamily: FONTS.bold,
        fontSize: 26,
        backgroundColor: COLORS.white,
    },
    underlineStyleHighLighted: {
        borderWidth: 2,
    },
    // resend
    resendbox: {
        flexDirection: 'row',
        alignSelf: 'center',
        marginTop: height * 0.05,
        gap: width * 0.02,
        alignItems: 'center',
        paddingVertical: 10,
    },
    resendtext: {
        fontSize: 15,
        fontFamily: FONTS.regular,
    },
    timing: {
        fontSize: 15,
        fontFamily: FONTS.bold,
        color: COLORS.danger,
    },
    resendtexttime: {
        color: COLORS.primary,
        textAlign: 'center',
        fontSize: 15,
        fontFamily: FONTS.bold,
        textDecorationLine: 'underline',
    },
    btnsendcode: {
        marginTop: height * 0.02,
    },

    otpError: {
        color: 'red',
        fontSize: SIZES.width * .03,
        fontFamily: FONTS.regular,
        marginLeft: SIZES.width * .06,
        marginTop: SIZES.height * .01
    },
    btnstyle: {
        marginTop: SIZES.height * .06
    }
})