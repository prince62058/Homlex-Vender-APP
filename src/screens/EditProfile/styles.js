import { StyleSheet, Dimensions } from "react-native";
const { height, width } = Dimensions.get("window")
import { COLORS, FONTS, SIZES } from "../../constants";

export default StyleSheet.create({
    maincontainer: {
        flex: 1,
    },
    innercontainer: {
        width: width,
        paddingHorizontal: 20,
        paddingTop: 30,
        paddingBottom: 40,
    },
    imagePickerSection: {
        alignItems: 'center',
        marginBottom: 40,
    },
    imageContainer: {
        width: 130,
        height: 130,
        borderRadius: 65,
        padding: 4,
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        backgroundColor: COLORS.white,
    },
    userTouch: {
        width: '100%',
        height: '100%',
        borderRadius: 65,
        overflow: 'hidden',
        backgroundColor: '#F1F5F9',
        justifyContent: 'center',
        alignItems: 'center',
    },
    userIcon: {
        width: 60,
        height: 60,
        tintColor: '#CBD5E1',
    },
    cameraBadge: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: COLORS.white,
        elevation: 5,
    },
    formContainer: {
        gap: 16,
    }
})
