import { StyleSheet, Dimensions } from "react-native";
const { height, width } = Dimensions.get("window")
import { COLORS, FONTS, SIZES } from "../../../constants";

export default StyleSheet.create({
    maincontainer: {
        flex: 1,
    },
    innercontainer: {
        alignSelf: 'center',
        width: width * 0.94,
        paddingBottom: 30,
        paddingTop: 10,
    },
    pricedetailbox: {
        marginVertical: 10,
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
    textbox: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 6,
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
    sectionTitle: {
        fontSize: 16,
        fontFamily: FONTS.bold,
        marginBottom: 10,
        marginTop: 5,
    },
    badgeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    badge: {
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 8,
    },
    badgeText: {
        fontSize: 12,
        fontFamily: FONTS.bold,
    },
    actionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        justifyContent: 'space-between',
    },
    detailActionBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingVertical: 14,
        borderRadius: 14,
    },
    detailActionText: {
        fontSize: 15,
        fontFamily: FONTS.bold,
    },
})
