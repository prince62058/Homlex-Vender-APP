import { StyleSheet, Dimensions } from 'react-native';
import { COLORS, FONTS, SIZES } from '../../constants';

const { width } = Dimensions.get('window');

export default StyleSheet.create({
    modalContainer: {
        margin: 0,
        justifyContent: 'center',
        paddingHorizontal: 24,
    },
    card: {
        borderRadius: 28,
        padding: 30,
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 12,
    },
    imageContainer: {
        width: 100,
        height: 100,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    image: {
        width: 50,
        height: 50,
    },
    textContainer: {
        width: '100%',
        alignItems: 'center',
    },
    button: {
        width: '100%',
        marginTop: 24,
        marginBottom: 10,
        height: 56,
        borderRadius: 16,
    },
    footerContainer: {
        marginTop: 18,
        paddingTop: 18,
        borderTopWidth: 1,
        width: '100%',
    },
    footerText: {
        fontSize: 11,
        fontFamily: FONTS.medium,
        textAlign: 'center',
        letterSpacing: 0.5,
        textTransform: 'uppercase',
    },
    iconCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    }
});
