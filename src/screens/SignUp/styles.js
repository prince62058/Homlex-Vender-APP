import { StyleSheet, Dimensions } from "react-native";
const { height, width } = Dimensions.get("window")
import { COLORS, FONTS, SIZES } from "../../constants";

export default StyleSheet.create({
    maincontainer: {
        backgroundColor: COLORS.white,
        flex: 1,
    },
    innercontainer: {
        alignSelf: 'center',
        width: width * 0.94,
        backgroundColor: COLORS.white,
        marginBottom: SIZES.height * .02
    },
    logobox: {
        alignItems: 'center',
        marginTop: height * 0.06,
        marginBottom: height * 0.02,
    },
    logo: {
        width: width * 0.4,
        height: height * 0.12,
    },
    textcondition: {
        fontSize: 12,
        fontFamily: FONTS.regular,
        color: COLORS.black,
        lineHeight: width * 0.07,
    },
    textbox: {
        marginTop: height * 0.01,
        alignItems: 'center',
        marginBottom: height * 0.03,
    },
    title: {
        fontSize: 26,
        fontFamily: FONTS.bold,
        color: COLORS.black,
        letterSpacing: 0.5,
        marginBottom: 8,
        textAlign: 'center',
    },
    description: {
        fontSize: 14,
        fontFamily: FONTS.regular,
        color: COLORS.gray,
        width: width * 0.85,
        lineHeight: 22,
        textAlign: 'center',
    },

    textstyle: {
        fontFamily: FONTS.semiBold,
        fontSize: 14,

    }
})