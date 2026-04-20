import React from 'react'
import { View, Text, Dimensions, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native'
import { COLORS, FONTS, SIZES } from '../../constants'
import Modal from 'react-native-modal'


const ModalLoading = ({ visible }) => {
    return (
        <Modal isVisible={visible} backdropOpacity={0.3} animationIn={'zoomIn'} animationOut={'fadeOut'} >
            <View style={styles.main}>
                <ActivityIndicator size={40} color={COLORS.primary} />
                <Text style={styles.loadingText}>Loading...</Text>
            </View>
        </Modal>
    )
}
export default ModalLoading

ModalLoading.defaultProps = {
    visible: false
}

const styles = StyleSheet.create({
    main: {
        height: SIZES.height * .1,
        backgroundColor: COLORS.white,
        flexDirection: 'row',
        alignItems: 'center',
        paddingLeft: SIZES.width * .07,
        borderRadius: 3
    },
    loadingText: {
        marginLeft: SIZES.width * .05,
        fontSize: SIZES.width * .043,
        fontFamily: FONTS.regular,
        marginBottom: -4,
        color: COLORS.gray80
    }
})