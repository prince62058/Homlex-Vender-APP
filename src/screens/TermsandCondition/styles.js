import { StyleSheet, Dimensions } from "react-native";
const { height, width } = Dimensions.get("window")
import { COLORS, FONTS } from "../../constants";

export default StyleSheet.create({
    maincontainer: {
        backgroundColor: COLORS.white,
        flex: 1,
    },
    innercontainer: {
        alignSelf: 'center',
        width: width * 0.92,
        backgroundColor: COLORS.white,
    },
    textcondition: {
        fontSize: 12,
        fontFamily: FONTS.regular,
        color: COLORS.black,
        lineHeight: width * 0.07,
    }
})