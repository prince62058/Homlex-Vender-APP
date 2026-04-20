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
        width: width * 0.88,
        backgroundColor: COLORS.white,
    },
    headerSpace: {
        marginTop: height * 0.12,
        marginBottom: height * 0.05,
        alignItems: 'flex-start',
    },
    logoContainer: {
        width: width * 0.22,
        height: width * 0.22,
        marginBottom: SIZES.height * 0.03,
        borderRadius: 20,
        backgroundColor: COLORS.white,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logo: {
        width: '80%',
        height: '80%',
    },
    title: {
        fontSize: 32,
        textAlign: 'left',
        fontFamily: FONTS.bold,
        color: COLORS.primary,
        marginBottom: SIZES.base,
        lineHeight: 40,
    },
    description: {
        fontSize: 15,
        textAlign: 'left',
        fontFamily: FONTS.regular,
        color: COLORS.textSecondary,
        width: width * 0.8,
        alignSelf: 'flex-start',
    },
    textstyle: {
        fontFamily: FONTS.bold,
        fontSize: 16,
        color: COLORS.white,
    },
    btnstyle: {
        marginTop: SIZES.height * 0.06,
    },
})