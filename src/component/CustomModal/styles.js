import { StyleSheet, Dimensions } from 'react-native';
const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
    modal: {
        justifyContent: 'center',
        alignItems: 'center',
        margin: 0,
    },
    container: {
        width: width * 0.9,
        paddingVertical: 24,
        paddingHorizontal: 16,
        borderRadius: 24,
        alignItems: 'center',
    },
});

export default styles;
