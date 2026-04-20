import { StyleSheet, Dimensions } from "react-native";
const { height, width } = Dimensions.get("window")
import { COLORS, FONTS, SIZES } from "../../constants";

export default StyleSheet.create({
    maincontainer: {
        flex: 1,
    },
    innercontainer: {
        width: '100%',
        alignItems: 'center',
    },
    headerGradient: {
        width: '95%',
        // marginTop: 20,
        paddingTop: 20,
        margin: 20,
        paddingBottom: 20,
        alignSelf: 'center',
        alignItems: 'center',
        borderRadius: 20,
    },
    profileImageBox: {
        width: 120,
        height: 120,
        borderRadius: 60,
        padding: 4,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
        backgroundColor: COLORS.white,
    },
    prfileimg: {
        width: '100%',
        height: '100%',
        borderRadius: 60,
    },
    userIconMain: {
        width: '100%',
        height: '100%',
        backgroundColor: COLORS.gray50,
        borderRadius: 60,
        justifyContent: 'center',
        alignItems: 'center',
    },
    userIcon: {
        width: 60,
        height: 60,
        tintColor: COLORS.gray200,
    },
    infoContainer: {
        alignItems: 'center',
        marginTop: 15,
        width: '100%',
        paddingHorizontal: 20,


    },
    textname: {
        fontSize: 22,
        fontFamily: FONTS.bold,
        letterSpacing: 0.5,
        flex: 1,
        width: '95%',
        textAlign: 'center'

    },
    textemail: {
        fontSize: 14,
        fontFamily: FONTS.medium,
        marginTop: 2,
    },
    badgeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.successLight,
        paddingVertical: 4,
        paddingHorizontal: 12,
        borderRadius: 20,
        marginTop: 10,
    },
    badgeText: {
        fontSize: 12,
        fontFamily: FONTS.bold,
        color: COLORS.success,
        marginLeft: 4,
        textTransform: 'uppercase',
    },
    menuContainer: {
        width: width,
        paddingHorizontal: 16,
        paddingTop: 20,
        paddingBottom: 40,
    },
    logoutItem: {
        marginTop: 20,
    },
    logoutText: {
        color: COLORS.danger,
        fontFamily: FONTS.bold,
    },
    // Modal Styles
    modalTitle: {
        fontSize: 20,
        fontFamily: FONTS.bold,
        textAlign: 'center',
        marginBottom: 10,
    },
    modalMessage: {
        fontSize: 16,
        fontFamily: FONTS.medium,
        textAlign: 'center',
        marginBottom: 30,
        paddingHorizontal: 20,
        lineHeight: 22,
    },
    modalBtnContainer: {
        width: '100%',
        alignItems: 'center',
        gap: 10,
    }
})