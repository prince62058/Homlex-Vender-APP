import { StyleSheet, Dimensions } from "react-native";
const { height, width } = Dimensions.get("window")
// import { COLORS, FONTS } from "../../constants";
import { COLORS, FONTS, SIZES } from "../constants";

export default StyleSheet.create({
    backimg: {
        height: height * 0.03,
        width: width * 0.06,
        resizeMode: 'contain',
        marginLeft: width * 0.035,
        // marginTop: width * 0.5,
    },


    // modal
    modalMain: {
        backgroundColor: COLORS.white,
        width: SIZES.width,
        borderTopRightRadius: 15,
        borderTopLeftRadius: 15,
        alignItems: 'center',
        marginBottom: -15
    },
    locationPermissionText: {
        color: COLORS.black,
        width: SIZES.width * .9,
        marginTop: SIZES.height * .02,
        fontFamily: FONTS.medium,
        fontSize: SIZES.width * .05
    },
    location: {
        width: SIZES.width * .77,
        height: SIZES.width * .53
    },
    allowText: {
        color: COLORS.gray50,
        fontFamily: FONTS.regular,
        width: SIZES.width * .8,
        textAlign: 'center'
    },
    locationBtnTouch: {
        backgroundColor: COLORS.primary,
        width: SIZES.width * .5,
        height: SIZES.height * .055,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 6,
        marginVertical: SIZES.height * .015,
        flexDirection: 'row'

    },
    locationbtnText: {
        color: COLORS.white,
        fontFamily: FONTS.medium,
        marginBottom: -4,
    },


    logOutIcon:{
        width:SIZES.width*.07,
        height:SIZES.width*.07,
        tintColor:COLORS.primary
    },
    PressableLogOut:{
        width:SIZES.width*.1,
        height:SIZES.width*.1,
       
        alignItems:'center',
        justifyContent:'center',
        marginRight:SIZES.width*.035,
        borderRadius:4
    }
})