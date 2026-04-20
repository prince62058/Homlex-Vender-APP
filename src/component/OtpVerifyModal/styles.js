import { StyleSheet, Dimensions } from 'react-native';
const { width, height } = Dimensions.get('window');
import { FONTS, SIZES, COLORS } from '../../constants';

const styles = StyleSheet.create({
    titletext: {
        fontSize: 20,
        fontFamily: FONTS.bold,
        width: width * 0.8,
        alignSelf: 'center',
        marginVertical: 10,
        textAlign: 'center',
    },
    maskimg: {
        height: height * 0.1,
        width: width * 0.3,
        resizeMode: 'contain',
        marginVertical: 15,
    },
    otpCheck: {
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
        elevation: 2,
        shadowColor: 'rgba(0,0,0,0.1)',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    underlineStyleHighLighted: {
        borderColor: COLORS.primary,
        borderWidth: 2,
    },
    btnstyle: {
        width: width * 0.8,
        height: 56,
        borderRadius: 18,
        marginTop: 25,
        marginBottom: 10,
    },
});

export default styles;
