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
        paddingBottom: 30,
    },
    pricedetailbox: {
        marginVertical: 15,
        width: width * 0.94,
        alignSelf: 'center',
        borderRadius: 16,
        paddingVertical: 20,
        paddingHorizontal: 15,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    pricedetailtext: {
        fontSize: 18,
        fontFamily: FONTS.bold,
        marginBottom: 15,
    },
    btnstyle: {
        marginVertical: 20,
        width: width * 0.9,
        alignSelf: 'center',
        height: 54,
        borderRadius: 16,
    },
    textbox: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 4,
    },
    textheading: {
        flex: 1,
        fontSize: 14,
        fontFamily: FONTS.medium,
    },
    textdetail: {
        flex: 1.5,
        fontSize: 14,
        fontFamily: FONTS.medium,
        textAlign: 'right',
    },
    line: {
        width: '100%',
        borderBottomWidth: 1,
    },
})
