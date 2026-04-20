import { StyleSheet, Dimensions } from 'react-native';
const { width, height } = Dimensions.get('window');
import { FONTS, COLORS } from '../../constants';

export default StyleSheet.create({
    container: {
        width: '100%',
        alignItems: 'center',
        paddingVertical: 10,
    },
    title: {
        fontSize: 20,
        fontFamily: FONTS.bold,
        width: width * 0.8,
        alignSelf: 'center',
        marginVertical: 10,
        textAlign: 'center',
    },
    maskImg: {
        height: height * 0.1,
        width: width * 0.3,
        resizeMode: 'contain',
        marginVertical: 15,
    },
    otpCheckStyle: {
        width: width * 0.82,
        height: 60,
        alignSelf: 'center',
        marginVertical: 20,
        justifyContent: 'center',
    },
    underlineStyleBase: {
        width: 60,
        height: 60,
        borderWidth: 1.5,
        borderRadius: 16,
        fontSize: 22,
        fontFamily: FONTS.bold,
        textAlign: 'center',
        elevation: 1,
        shadowColor: 'rgba(0,0,0,0.1)',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    underlineStyleHighLighted: {
        borderColor: COLORS.primary,
        borderWidth: 2,
    },
    submitBtn: {
        width: width * 0.8,
        height: 56,
        borderRadius: 18,
        marginTop: 25,
        marginBottom: 10,
    },
    sectionLabel: {
        ...FONTS.body4,
        fontWeight: '500',
        marginBottom: 12,
        width: width * 0.8,
    },
    resendRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 15,
        width: width * 0.8,
    },
    resendText: {
        fontSize: 14,
        fontFamily: FONTS.bold,
        color: COLORS.primary,
        textDecorationLine: 'underline',
    },
    timerText: {
        fontSize: 14,
        fontFamily: FONTS.medium,
        color: COLORS.gray50,
    },
});


