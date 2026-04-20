import { StyleSheet, Dimensions } from "react-native";
const { height, width } = Dimensions.get("window")
import { COLORS, FONTS, SIZES } from "../../constants";

export default StyleSheet.create({
    profileimg: {
        height: width * 0.12,
        width: width * 0.12,
        resizeMode: 'contain',
        // marginLeft: width * 0.01,
        // marginTop: width * 0.02,
        marginRight: SIZES.width * .04,
        borderRadius: 15,
      
    },
    dummyProfileTouch:{
        height: width * 0.12,
        width: width * 0.12,
        backgroundColor:COLORS.white,
        elevation:7,
        borderRadius: 15,
        marginRight: SIZES.width * .04,
    },
    backimg: {
        height: height * 0.03,
        width: width * 0.06,
        resizeMode: 'contain',
        marginLeft: width * 0.035,
        // marginTop: width * 0.5,
    },

    headerbox: {
        marginLeft: width * 0.04,
    },
    headertext: {
        fontSize: 14,
        fontFamily: FONTS.medium,
        color: 'rgba(0,0,0,0.5)', // Default color for Hello
        marginBottom: -5,
    },
    headertextname: {
        fontSize: 18,
        fontFamily: FONTS.bold,
        color: COLORS.black,
        marginTop: 2,
    }
})