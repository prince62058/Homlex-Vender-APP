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
        paddingBottom: 20,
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
})